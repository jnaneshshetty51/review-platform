"use client"

import { useState, useCallback } from "react"
import { Upload, X, Image as ImageIcon } from "lucide-react"
import { generatePresignedUrl } from "@/server/actions/upload"
import { uploadFile } from "@/lib/upload-utils"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
    onUploadComplete: (url: string) => void
    onUploadError?: (error: string) => void
    maxSizeMB?: number
    className?: string
    multiple?: boolean
    value?: string | string[]
}

export function ImageUpload({
    onUploadComplete,
    onUploadError,
    maxSizeMB = 10,
    className,
    multiple = false,
    value,
}: ImageUploadProps) {
    const [uploading, setUploading] = useState(false)
    const [dragActive, setDragActive] = useState(false)
    const [preview, setPreview] = useState<string | null>(
        typeof value === 'string' ? value : null
    )

    const handleUpload = useCallback(async (file: File) => {
        setUploading(true)

        try {
            const result = await uploadFile(
                file,
                (filename, contentType) => generatePresignedUrl(filename, contentType),
                {
                    maxSizeMB,
                    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
                }
            )

            if (result.success && result.url) {
                setPreview(result.url)
                onUploadComplete(result.url)
            } else {
                onUploadError?.(result.error || 'Upload failed')
            }
        } catch (error) {
            onUploadError?.(error instanceof Error ? error.message : 'Upload failed')
        } finally {
            setUploading(false)
        }
    }, [maxSizeMB, onUploadComplete, onUploadError])

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleUpload(e.dataTransfer.files[0])
        }
    }, [handleUpload])

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        if (e.target.files && e.target.files[0]) {
            handleUpload(e.target.files[0])
        }
    }, [handleUpload])

    const handleRemove = useCallback(() => {
        setPreview(null)
        onUploadComplete('')
    }, [onUploadComplete])

    return (
        <div className={cn("relative", className)}>
            {preview ? (
                <div className="relative group">
                    <img
                        src={preview}
                        alt="Upload preview"
                        className="w-full h-48 object-cover rounded-lg border"
                    />
                    <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={handleRemove}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            ) : (
                <div
                    className={cn(
                        "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                        dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25",
                        uploading && "opacity-50 pointer-events-none"
                    )}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        id="image-upload"
                        className="hidden"
                        accept="image/*"
                        onChange={handleChange}
                        disabled={uploading}
                        multiple={multiple}
                    />
                    <label
                        htmlFor="image-upload"
                        className="cursor-pointer flex flex-col items-center gap-2"
                    >
                        {uploading ? (
                            <>
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
                                <p className="text-sm text-muted-foreground">Uploading...</p>
                            </>
                        ) : (
                            <>
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <ImageIcon className="h-6 w-6 text-primary" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium">
                                        Click to upload or drag and drop
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        PNG, JPG, WEBP up to {maxSizeMB}MB
                                    </p>
                                </div>
                            </>
                        )}
                    </label>
                </div>
            )}
        </div>
    )
}
