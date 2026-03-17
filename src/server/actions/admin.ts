"use server"

import { requireAdmin } from "@/lib/admin-auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

// ============================================
// BUSINESS MANAGEMENT
// ============================================

export async function getPendingBusinesses() {
    await requireAdmin()

    try {
        const businesses = await prisma.business.findMany({
            where: { verified: false },
            include: {
                reviews: {
                    select: { id: true }
                },
                events: {
                    select: { id: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, businesses }
    } catch (error) {
        console.error("Failed to fetch pending businesses:", error)
        return { error: "Failed to fetch pending businesses" }
    }
}

export async function getAllBusinesses(filters?: { verified?: boolean; search?: string }) {
    await requireAdmin()

    try {
        const where: any = {}

        if (filters?.verified !== undefined) {
            where.verified = filters.verified
        }

        if (filters?.search) {
            where.OR = [
                { name: { contains: filters.search, mode: 'insensitive' } },
                { city: { contains: filters.search, mode: 'insensitive' } },
                { category: { contains: filters.search, mode: 'insensitive' } }
            ]
        }

        const businesses = await prisma.business.findMany({
            where,
            include: {
                reviews: {
                    select: { id: true, rating: true }
                },
                events: {
                    select: { id: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, businesses }
    } catch (error) {
        console.error("Failed to fetch businesses:", error)
        return { error: "Failed to fetch businesses" }
    }
}

export async function verifyBusiness(id: string, approved: boolean) {
    await requireAdmin()

    try {
        const business = await prisma.business.update({
            where: { id },
            data: { verified: approved }
        })

        // Award points if approved
        if (approved) {
            const { awardPoints } = await import("./rewards")
            await awardPoints(business.ownerId, 50, "Business verified")
        }

        revalidatePath('/admin/businesses')
        revalidatePath(`/business/${id}`)

        return { success: true, business }
    } catch (error) {
        console.error("Failed to verify business:", error)
        return { error: "Failed to verify business" }
    }
}

export async function deleteBusiness(id: string) {
    await requireAdmin()

    try {
        await prisma.business.delete({
            where: { id }
        })

        revalidatePath('/admin/businesses')

        return { success: true }
    } catch (error) {
        console.error("Failed to delete business:", error)
        return { error: "Failed to delete business" }
    }
}

// ============================================
// REVIEW MANAGEMENT
// ============================================

export async function getPendingReviews() {
    await requireAdmin()

    try {
        const reviews = await prisma.review.findMany({
            where: { verified: false },
            include: {
                user: {
                    select: { id: true, name: true, email: true }
                },
                business: {
                    select: { id: true, name: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, reviews }
    } catch (error) {
        console.error("Failed to fetch pending reviews:", error)
        return { error: "Failed to fetch pending reviews" }
    }
}

export async function getAllReviews(filters?: { verified?: boolean; businessId?: string }) {
    await requireAdmin()

    try {
        const where: any = {}

        if (filters?.verified !== undefined) {
            where.verified = filters.verified
        }

        if (filters?.businessId) {
            where.businessId = filters.businessId
        }

        const reviews = await prisma.review.findMany({
            where,
            include: {
                user: {
                    select: { id: true, name: true, email: true }
                },
                business: {
                    select: { id: true, name: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, reviews }
    } catch (error) {
        console.error("Failed to fetch reviews:", error)
        return { error: "Failed to fetch reviews" }
    }
}

export async function verifyReview(id: string, approved: boolean) {
    await requireAdmin()

    try {
        const review = await prisma.review.update({
            where: { id },
            data: { verified: approved },
            include: { user: true }
        })

        // Award points if approved
        if (approved) {
            const { awardPoints } = await import("./rewards")

            // Check if this is user's first review
            const userReviewCount = await prisma.review.count({
                where: {
                    userId: review.userId,
                    verified: true
                }
            })

            // Award base points
            await awardPoints(review.userId, 10, "Review verified")

            // Award first review bonus
            if (userReviewCount === 1) {
                await awardPoints(review.userId, 20, "First review bonus")
            }
        }

        revalidatePath('/admin/reviews')
        revalidatePath(`/business/${review.businessId}`)

        return { success: true, review }
    } catch (error) {
        console.error("Failed to verify review:", error)
        return { error: "Failed to verify review" }
    }
}

export async function deleteReview(id: string) {
    await requireAdmin()

    try {
        const review = await prisma.review.delete({
            where: { id }
        })

        revalidatePath('/admin/reviews')
        revalidatePath(`/business/${review.businessId}`)

        return { success: true }
    } catch (error) {
        console.error("Failed to delete review:", error)
        return { error: "Failed to delete review" }
    }
}

// ============================================
// EVENT MANAGEMENT
// ============================================

export async function getAllEvents(filters?: { businessId?: string }) {
    await requireAdmin()

    try {
        const where: any = {}

        if (filters?.businessId) {
            where.businessId = filters.businessId
        }

        const events = await prisma.event.findMany({
            where,
            include: {
                business: {
                    select: { id: true, name: true }
                },
                tickets: {
                    select: { id: true }
                }
            },
            orderBy: { date: 'desc' }
        })

        return { success: true, events }
    } catch (error) {
        console.error("Failed to fetch events:", error)
        return { error: "Failed to fetch events" }
    }
}

export async function updateEvent(id: string, data: {
    title?: string
    description?: string
    date?: Date
    price?: number
}) {
    await requireAdmin()

    try {
        const event = await prisma.event.update({
            where: { id },
            data
        })

        revalidatePath('/admin/events')

        return { success: true, event }
    } catch (error) {
        console.error("Failed to update event:", error)
        return { error: "Failed to update event" }
    }
}

export async function deleteEvent(id: string) {
    await requireAdmin()

    try {
        await prisma.event.delete({
            where: { id }
        })

        revalidatePath('/admin/events')

        return { success: true }
    } catch (error) {
        console.error("Failed to delete event:", error)
        return { error: "Failed to delete event" }
    }
}

// ============================================
// DASHBOARD STATS
// ============================================

export async function getAdminStats() {
    await requireAdmin()

    try {
        const [
            totalBusinesses,
            pendingBusinesses,
            verifiedBusinesses,
            totalReviews,
            pendingReviews,
            verifiedReviews,
            totalEvents,
            totalTickets,
            totalUsers
        ] = await Promise.all([
            prisma.business.count(),
            prisma.business.count({ where: { verified: false } }),
            prisma.business.count({ where: { verified: true } }),
            prisma.review.count(),
            prisma.review.count({ where: { verified: false } }),
            prisma.review.count({ where: { verified: true } }),
            prisma.event.count(),
            prisma.ticket.count(),
            prisma.user.count()
        ])

        return {
            success: true,
            stats: {
                businesses: {
                    total: totalBusinesses,
                    pending: pendingBusinesses,
                    verified: verifiedBusinesses
                },
                reviews: {
                    total: totalReviews,
                    pending: pendingReviews,
                    verified: verifiedReviews
                },
                events: totalEvents,
                tickets: totalTickets,
                users: totalUsers
            }
        }
    } catch (error) {
        console.error("Failed to fetch admin stats:", error)
        return { error: "Failed to fetch admin stats" }
    }
}
