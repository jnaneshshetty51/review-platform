// Client-side upload utilities

export interface UploadOptions {
    maxSizeMB?: number
    allowedTypes?: string[]
}

export function validateFile(file: File, options: UploadOptions = {}): { valid: boolean; error?: string } {
    const { maxSizeMB = 10, allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'] } = options

    // Check file size
    const maxSizeBytes = maxSizeMB * 1024 * 1024
    if (file.size > maxSizeBytes) {
        return { valid: false, error: `File size must be less than ${maxSizeMB}MB` }
    }

    // Check file type
    if (!allowedTypes.includes(file.type)) {
        return { valid: false, error: `File type must be one of: ${allowedTypes.join(', ')}` }
    }

    return { valid: true }
}

export async function uploadToMinio(file: File, presignedUrl: string): Promise<{ success: boolean; error?: string }> {
    try {
        const response = await fetch(presignedUrl, {
            method: 'PUT',
            body: file,
            headers: {
                'Content-Type': file.type,
            },
        })

        if (!response.ok) {
            throw new Error(`Upload failed with status: ${response.status}`)
        }

        return { success: true }
    } catch (error) {
        console.error('Upload error:', error)
        return { success: false, error: error instanceof Error ? error.message : 'Upload failed' }
    }
}

export function generateUniqueFilename(file: File): string {
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(2, 8)
    const extension = file.name.split('.').pop()
    const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9]/g, '_')
    return `${baseName}_${timestamp}_${randomStr}.${extension}`
}

// Complete upload flow
export async function uploadFile(
    file: File,
    getPresignedUrl: (filename: string, contentType: string) => Promise<any>,
    options: UploadOptions = {}
): Promise<{ success: boolean; url?: string; error?: string }> {
    // Validate file
    const validation = validateFile(file, options)
    if (!validation.valid) {
        return { success: false, error: validation.error }
    }

    try {
        // Get presigned URL from server
        const result = await getPresignedUrl(file.name, file.type)

        if (result.error) {
            return { success: false, error: result.error }
        }

        // Upload to MinIO
        const uploadResult = await uploadToMinio(file, result.presignedUrl)

        if (!uploadResult.success) {
            return { success: false, error: uploadResult.error }
        }

        return { success: true, url: result.publicUrl }
    } catch (error) {
        console.error('Upload flow error:', error)
        return { success: false, error: 'Upload failed' }
    }
}
