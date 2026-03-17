"use client"

import { useState, useCallback } from "react"
import { Upload, X, FileText, CheckCircle } from "lucide-react"
import { generatePresignedUrl } from "@/server/actions/upload"
import { uploadFile } from "@/lib/upload-utils"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FileUploadProps {
    onUploadComplete: (url: string) => void
    onUploadError?: (error: string) => void
    maxSizeMB?: number
    className?: string
    accept?: string
    value?: string
}

export function FileUpload({
    onUploadComplete,
    onUploadError,
    maxSizeMB = 10,
    className,
    accept = "image/*,application/pdf",
    value,
}: FileUploadProps) {
    const [uploading, setUploading] = useState(false)
    const [dragActive, setDragActive] = useState(false)
    const [uploadedFile, setUploadedFile] = useState<{ name: string; url: string } | null>(
        value ? { name: 'Uploaded file', url: value } : null
    )

    const handleUpload = useCallback(async (file: File) => {
        setUploading(true)

        try {
            const result = await uploadFile(
                file,
                (filename, contentType) => generatePresignedUrl(filename, contentType),
                {
                    maxSizeMB,
                    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
                }
            )

            if (result.success && result.url) {
                setUploadedFile({ name: file.name, url: result.url })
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
        setUploadedFile(null)
        onUploadComplete('')
    }, [onUploadComplete])

    return (
        <div className={cn("relative", className)}>
            {uploadedFile ? (
                <div className="border rounded-lg p-4 flex items-center justify-between bg-muted/50">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium">{uploadedFile.name}</p>
                            <p className="text-xs text-muted-foreground">Uploaded successfully</p>
                        </div>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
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
                        id="file-upload"
                        className="hidden"
                        accept={accept}
                        onChange={handleChange}
                        disabled={uploading}
                    />
                    <label
                        htmlFor="file-upload"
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
                                    <FileText className="h-6 w-6 text-primary" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium">
                                        Click to upload or drag and drop
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Images or PDF up to {maxSizeMB}MB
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
