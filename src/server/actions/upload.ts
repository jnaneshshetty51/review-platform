"use server"

import { minioClient, BUCKET_NAME, ensureBucketExists, getPublicUrl } from "@/lib/minio"
import { auth } from "@/auth"

export async function generatePresignedUrl(filename: string, contentType: string) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        // Ensure bucket exists
        await ensureBucketExists()

        // Generate unique filename with timestamp
        const timestamp = Date.now()
        const uniqueFilename = `${timestamp}-${filename.replace(/[^a-zA-Z0-9.-]/g, '_')}`

        // Generate presigned URL for PUT (upload)
        const presignedUrl = await minioClient.presignedPutObject(
            BUCKET_NAME,
            uniqueFilename,
            24 * 60 * 60 // 24 hours expiry
        )

        // Generate public URL for accessing the file
        const publicUrl = getPublicUrl(uniqueFilename)

        return {
            success: true,
            presignedUrl,
            publicUrl,
            filename: uniqueFilename,
        }
    } catch (error) {
        console.error("Failed to generate presigned URL:", error)
        return { error: "Failed to generate upload URL" }
    }
}

export async function deleteFile(filename: string) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        await minioClient.removeObject(BUCKET_NAME, filename)
        return { success: true }
    } catch (error) {
        console.error("Failed to delete file:", error)
        return { error: "Failed to delete file" }
    }
}
