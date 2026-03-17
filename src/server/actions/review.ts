"use server"

import { ReviewUISchema } from "@/lib/schemas"
import { mapReviewUIToDatabase } from "@/lib/mappers"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { USE_MOCK_DATA } from "@/lib/mock-config"
import { getMockReviewsForBusiness, mockUsers } from "@/lib/mock-data"

export async function createReview(data: any) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    const validatedFields = ReviewUISchema.safeParse(data)

    if (!validatedFields.success) {
        return { error: "Invalid fields", zError: validatedFields.error.flatten() }
    }

    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        return { success: true, reviewId: `rev-mock-${Date.now()}` }
    }

    // REAL API MODE
    try {
        const dbData = mapReviewUIToDatabase(validatedFields.data)

        const review = await prisma.review.create({
            data: {
                ...dbData,
                userId: session.user.id,
            }
        })

        revalidatePath(`/business/${validatedFields.data.businessId}`)
        return { success: true, reviewId: review.id }
    } catch (error) {
        console.error("Failed to create review:", error)
        return { error: "Failed to create review" }
    }
}

export async function getReviews(businessId: string) {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const reviews = getMockReviewsForBusiness(businessId)
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        return { reviews }
    }

    // REAL API MODE
    try {
        const reviews = await prisma.review.findMany({
            where: { businessId },
            include: { user: true },
            orderBy: { createdAt: 'desc' }
        })
        return { reviews }
    } catch (error) {
        return { error: "Failed to fetch reviews" }
    }
}
