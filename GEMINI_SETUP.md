# Gemini Integration Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.local.example .env.local
```

3. Add your API key in `.env.local`:
```env
GEMINI_API_KEY=your_key_here
```

4. Run the app:
```bash
npm run dev
```

5. API endpoint:
- `POST /api/analyze`
- Body:
```json
{
  "text": "Grilled salmon with rice",
  "image": "base64_encoded_image_string",
  "mimeType": "image/jpeg"
}
```
