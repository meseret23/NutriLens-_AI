"use client"

import { useCallback, useRef, useState } from "react"
import { Upload, ImageIcon, X } from "lucide-react"

interface ImageUploadProps {
  imageFile: File | null
  imagePreview: string | null
  onImageChange: (file: File | null, preview: string | null) => void
}

export function ImageUpload({ imageFile, imagePreview, onImageChange }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return
      const reader = new FileReader()
      reader.onload = (e) => {
        onImageChange(file, e.target?.result as string)
      }
      reader.readAsDataURL(file)
    },
    [onImageChange],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files?.[0]
      if (file) handleFile(file)
    },
    [handleFile],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation()
    onImageChange(null, null)
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-foreground">
        Food Image
      </label>
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleClick()
        }}
        className={`relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all ${
          isDragging
            ? "border-primary bg-primary/5 glow-blue"
            : imagePreview
              ? "border-primary/30 bg-secondary/30"
              : "border-muted-foreground/20 bg-secondary/20 hover:border-primary/40 hover:bg-secondary/30"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="sr-only"
          aria-label="Upload food image"
        />

        {imagePreview ? (
          <div className="relative w-full p-3">
            <img
              src={imagePreview}
              alt="Food preview"
              className="mx-auto max-h-40 rounded-lg object-contain"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-background/80 text-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground"
              aria-label="Remove image"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 p-6">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
              {isDragging ? (
                <Upload className="size-6 text-primary" />
              ) : (
                <ImageIcon className="size-6 text-primary" />
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Drag & drop food image
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                or click to upload
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
