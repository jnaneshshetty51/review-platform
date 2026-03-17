"use server"

import { BusinessUISchema } from "@/lib/schemas"
import { mapBusinessUIToDatabase } from "@/lib/mappers"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { calculateAverageRating } from "@/lib/rating-utils"
import { USE_MOCK_DATA } from "@/lib/mock-config"
import { mockBusinesses, getMockBusinessById, getMockReviewsForBusiness, getMockEventsForBusiness, calculateAverageRating as mockCalculateRating } from "@/lib/mock-data"

export async function createBusiness(data: any) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    const validatedFields = BusinessUISchema.safeParse(data)

    if (!validatedFields.success) {
        return { error: "Invalid fields", zError: validatedFields.error.flatten() }
    }

    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        return { success: true, businessId: `biz-mock-${Date.now()}` }
    }

    // REAL API MODE
    try {
        const dbData = mapBusinessUIToDatabase(validatedFields.data)

        const business = await prisma.business.create({
            data: {
                ...dbData,
                ownerId: session.user.id,
            }
        })

        revalidatePath("/business/dashboard")
        return { success: true, businessId: business.id }
    } catch (error) {
        console.error("Failed to create business:", error)
        return { error: "Failed to create business" }
    }
}

export async function getBusiness(id: string) {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const business = getMockBusinessById(id)
        if (!business) {
            return { error: "Business not found" }
        }

        const reviews = getMockReviewsForBusiness(id).filter(r => r.verified)
        const events = getMockEventsForBusiness(id).filter(e => e.date >= new Date())
        const averageRating = mockCalculateRating(reviews)

        return {
            success: true,
            business: {
                ...business,
                reviews,
                events,
                averageRating,
                reviewCount: reviews.length
            }
        }
    }

    // REAL API MODE
    try {
        const business = await prisma.business.findUnique({
            where: { id },
            include: {
                reviews: {
                    where: { verified: true },
                    include: {
                        user: {
                            select: { id: true, name: true, image: true }
                        }
                    },
                    orderBy: { createdAt: 'desc' }
                },
                events: {
                    where: { date: { gte: new Date() } },
                    orderBy: { date: 'asc' }
                }
            }
        })

        if (!business) {
            return { error: "Business not found" }
        }

        // Calculate average rating
        const averageRating = calculateAverageRating(business.reviews)

        return {
            success: true,
            business: {
                ...business,
                averageRating,
                reviewCount: business.reviews.length
            }
        }
    } catch (error) {
        console.error("Failed to fetch business:", error)
        return { error: "Failed to fetch business" }
    }
}

export async function searchBusinesses(filters?: {
    search?: string
    category?: string
    city?: string
    minRating?: number
    verifiedOnly?: boolean
    page?: number
    limit?: number
}) {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        let filteredBusinesses = [...mockBusinesses]

        // Verified filter
        if (filters?.verifiedOnly !== false) {
            filteredBusinesses = filteredBusinesses.filter(b => b.verified)
        }

        // Search filter
        if (filters?.search) {
            const searchLower = filters.search.toLowerCase()
            filteredBusinesses = filteredBusinesses.filter(b =>
                b.name.toLowerCase().includes(searchLower) ||
                b.description.toLowerCase().includes(searchLower)
            )
        }

        // Category filter
        if (filters?.category) {
            filteredBusinesses = filteredBusinesses.filter(b => b.category === filters.category)
        }

        // City filter
        if (filters?.city) {
            filteredBusinesses = filteredBusinesses.filter(b => b.city === filters.city)
        }

        // Add ratings
        const businessesWithRatings = filteredBusinesses.map(business => {
            const reviews = getMockReviewsForBusiness(business.id).filter(r => r.verified)
            return {
                ...business,
                reviews: reviews.map(r => ({ rating: r.rating })),
                averageRating: mockCalculateRating(reviews),
                reviewCount: reviews.length
            }
        })

        // Rating filter
        let finalBusinesses = businessesWithRatings
        if (filters?.minRating) {
            finalBusinesses = businessesWithRatings.filter(b => b.averageRating >= filters.minRating!)
        }

        // Pagination
        const page = filters?.page || 1
        const limit = filters?.limit || 12
        const skip = (page - 1) * limit
        const paginatedBusinesses = finalBusinesses.slice(skip, skip + limit)

        return {
            success: true,
            businesses: paginatedBusinesses,
            pagination: {
                page,
                limit,
                total: finalBusinesses.length,
                totalPages: Math.ceil(finalBusinesses.length / limit)
            }
        }
    }

    // REAL API MODE
    try {
        const page = filters?.page || 1
        const limit = filters?.limit || 12
        const skip = (page - 1) * limit

        const where: any = {}

        // Only show verified businesses in search
        if (filters?.verifiedOnly !== false) {
            where.verified = true
        }

        // Text search
        if (filters?.search) {
            where.OR = [
                { name: { contains: filters.search, mode: 'insensitive' } },
                { description: { contains: filters.search, mode: 'insensitive' } }
            ]
        }

        // Category filter
        if (filters?.category) {
            where.category = filters.category
        }

        // City filter
        if (filters?.city) {
            where.city = filters.city
        }

        const businesses = await prisma.business.findMany({
            where,
            include: {
                reviews: {
                    where: { verified: true },
                    select: { rating: true }
                }
            },
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' }
        })

        // Calculate ratings and filter by minimum rating if specified
        const businessesWithRatings = businesses.map(business => ({
            ...business,
            averageRating: calculateAverageRating(business.reviews),
            reviewCount: business.reviews.length
        }))

        // Filter by minimum rating (done after fetching because rating is calculated)
        let filteredBusinesses = businessesWithRatings
        if (filters?.minRating) {
            filteredBusinesses = businessesWithRatings.filter(
                b => b.averageRating >= filters.minRating!
            )
        }

        // Get total count for pagination
        const total = await prisma.business.count({ where })

        return {
            success: true,
            businesses: filteredBusinesses,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        }
    } catch (error) {
        console.error("Failed to search businesses:", error)
        return { error: "Failed to search businesses" }
    }
}

export async function getBusinessCategories() {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const categories = [...new Set(mockBusinesses.filter(b => b.verified).map(b => b.category))].sort()
        return { success: true, categories }
    }

    // REAL API MODE
    try {
        const businesses = await prisma.business.findMany({
            where: { verified: true },
            select: { category: true },
            distinct: ['category']
        })

        const categories = businesses.map(b => b.category).sort()
        return { success: true, categories }
    } catch (error) {
        console.error("Failed to fetch categories:", error)
        return { error: "Failed to fetch categories" }
    }
}

export async function getBusinessCities() {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const cities = [...new Set(mockBusinesses.filter(b => b.verified).map(b => b.city))].sort()
        return { success: true, cities }
    }

    // REAL API MODE
    try {
        const businesses = await prisma.business.findMany({
            where: { verified: true },
            select: { city: true },
            distinct: ['city']
        })

        const cities = businesses.map(b => b.city).sort()
        return { success: true, cities }
    } catch (error) {
        console.error("Failed to fetch cities:", error)
        return { error: "Failed to fetch cities" }
    }
}
