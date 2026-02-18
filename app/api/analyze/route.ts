import { GoogleGenerativeAI, type Part } from "@google/generative-ai"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { geminiAnalysisSchema, type GeminiAnalysis } from "@/lib/gemini-types"

export const runtime = "nodejs"

const requestSchema = z
  .object({
    text: z.string().trim().max(500).optional(),
    image: z.string().trim().max(15_000_000).optional(),
    mimeType: z
      .string()
      .trim()
      .regex(/^image\/(jpeg|jpg|png|webp)$/i)
      .optional(),
  })
  .superRefine((value, ctx) => {
    if (!value.text && !value.image) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "At least one of text or image is required.",
      })
    }
  })

const RESPONSE_TIMEOUT_MS = 25_000
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 20
// Placeholder in-memory limiter. Replace with Redis/Upstash for distributed deployments.
const rateLimitStore = new Map<string, { count: number; expiresAt: number }>()

const PROMPT = `You are a nutrition analysis engine.
Return STRICT JSON only with this exact schema:
{
  "food_name": "",
  "description": "",
  "estimated_calories": "",
  "macros": {
    "protein": "",
    "carbohydrates": "",
    "fat": "",
    "fiber": "",
    "sugar": ""
  },
  "micronutrients": [],
  "ingredients": [],
  "health_benefits": [],
  "disadvantages": [],
  "diet_compatibility": {
    "vegan": false,
    "vegetarian": false,
    "keto": false,
    "paleo": false,
    "gluten_free": false,
    "dairy_free": false
  },
  "confidence_score": ""
}
Rules:
- Output valid JSON only.
- No markdown, no code fences, no commentary.
- If uncertain, provide realistic estimates.
- Ensure all keys exist, even when values are approximations.`

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Upstream model timeout"))
    }, timeoutMs)

    promise
      .then((value) => {
        clearTimeout(timer)
        resolve(value)
      })
      .catch((error: unknown) => {
        clearTimeout(timer)
        reject(error)
      })
  })
}

function normalizeBase64(value: string): string {
  const marker = "base64,"
  const markerIndex = value.indexOf(marker)
  if (markerIndex >= 0) {
    return value.slice(markerIndex + marker.length).trim()
  }
  return value.trim()
}

function buildRateLimitKey(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for")
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown"
  }
  return req.headers.get("x-real-ip") || "unknown"
}

function isRateLimited(key: string): boolean {
  const now = Date.now()
  const current = rateLimitStore.get(key)

  if (!current || current.expiresAt < now) {
    rateLimitStore.set(key, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true
  }

  current.count += 1
  rateLimitStore.set(key, current)
  return false
}

function parseModelJson(rawText: string): GeminiAnalysis {
  const directParse = z.string().transform((text) => JSON.parse(text)).safeParse(rawText)
  if (directParse.success) {
    const validated = geminiAnalysisSchema.safeParse(directParse.data)
    if (validated.success) {
      return validated.data
    }
  }

  // JSON repair attempt for malformed wrappers/formatting from model output.
  const extracted = rawText.match(/\{[\s\S]*\}/)?.[0]
  if (!extracted) {
    throw new Error("Model did not return JSON")
  }

  const repaired = extracted
    .replace(/,\s*([}\]])/g, "$1")
    .replace(/\u0000/g, "")
    .trim()

  const repairedParsed = JSON.parse(repaired)
  return geminiAnalysisSchema.parse(repairedParsed)
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: "Server configuration error: missing GEMINI_API_KEY." },
      { status: 500 },
    )
  }

  const rateLimitKey = buildRateLimitKey(req)
  if (isRateLimited(rateLimitKey)) {
    return NextResponse.json(
      { success: false, error: "Too many requests. Please try again later." },
      { status: 429 },
    )
  }

  try {
    const body = await req.json()
    const parsedRequest = requestSchema.safeParse(body)

    if (!parsedRequest.success) {
      return NextResponse.json(
        { success: false, error: parsedRequest.error.issues[0]?.message || "Invalid input." },
        { status: 400 },
      )
    }

    const text = parsedRequest.data.text?.trim()
    const image = parsedRequest.data.image ? normalizeBase64(parsedRequest.data.image) : undefined
    const mimeType = parsedRequest.data.mimeType || "image/jpeg"

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const userParts: Part[] = [{ text: PROMPT }]
    if (text) {
      userParts.push({ text: `User food description: ${text}` })
    }
    if (image) {
      userParts.push({
        inlineData: {
          data: image,
          mimeType,
        },
      })
    }

    const generation = model.generateContent({
      contents: [{ role: "user", parts: userParts }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    })

    const result = await withTimeout(generation, RESPONSE_TIMEOUT_MS)
    const rawText = result.response.text()

    if (process.env.NODE_ENV === "development") {
      console.debug("[Gemini raw output]", rawText)
    }

    const parsedJson = parseModelJson(rawText)
    return NextResponse.json({ success: true, data: parsedJson }, { status: 200 })
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error during analysis."
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
