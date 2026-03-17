"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { calculateAverageRating } from "@/lib/rating-utils"
import { USE_MOCK_DATA } from "@/lib/mock-config"
import { mockBusinesses, mockReviews, mockEvents, mockTickets, mockUsers, getMockReviewsForBusiness, getMockBusinessById, calculateAverageRating as mockCalculateRating } from "@/lib/mock-data"

// ============================================
// BUSINESS OWNER DASHBOARD
// ============================================

export async function getBusinessOwnerStats(userId: string) {
    try {
        const businesses = await prisma.business.findMany({
            where: { ownerId: userId },
            include: {
                reviews: {
                    where: { verified: true },
                    select: { rating: true }
                },
                events: {
                    include: {
                        tickets: true
                    }
                }
            }
        })

        const totalReviews = businesses.reduce((sum, b) => sum + b.reviews.length, 0)
        const allRatings = businesses.flatMap(b => b.reviews)
        const averageRating = calculateAverageRating(allRatings)
        const totalEvents = businesses.reduce((sum, b) => sum + b.events.length, 0)
        const totalTicketsSold = businesses.reduce((sum, b) =>
            sum + b.events.reduce((eventSum, e) => eventSum + e.tickets.length, 0), 0
        )
        const totalRevenue = businesses.reduce((sum, b) =>
            sum + b.events.reduce((eventSum, e) => eventSum + (e.price * e.tickets.length), 0), 0
        )

        return {
            success: true,
            stats: {
                totalBusinesses: businesses.length,
                totalReviews,
                averageRating,
                totalEvents,
                totalTicketsSold,
                totalRevenue
            }
        }
    } catch (error) {
        console.error("Failed to fetch business owner stats:", error)
        return { error: "Failed to fetch statistics" }
    }
}

export async function getOwnerBusinesses(userId: string) {
    try {
        const businesses = await prisma.business.findMany({
            where: { ownerId: userId },
            include: {
                reviews: {
                    where: { verified: true },
                    select: { rating: true }
                },
                events: {
                    select: { id: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        const businessesWithRatings = businesses.map(business => ({
            ...business,
            averageRating: calculateAverageRating(business.reviews),
            reviewCount: business.reviews.length,
            eventCount: business.events.length
        }))

        return { success: true, businesses: businessesWithRatings }
    } catch (error) {
        console.error("Failed to fetch owner businesses:", error)
        return { error: "Failed to fetch businesses" }
    }
}

export async function getBusinessAnalytics(businessId: string) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        const business = await prisma.business.findUnique({
            where: { id: businessId },
            include: {
                reviews: {
                    where: { verified: true },
                    include: {
                        user: {
                            select: { name: true, image: true }
                        }
                    },
                    orderBy: { createdAt: 'desc' },
                    take: 10
                },
                events: {
                    include: {
                        tickets: true
                    },
                    orderBy: { date: 'desc' }
                }
            }
        })

        if (!business) {
            return { error: "Business not found" }
        }

        // Check ownership
        if (business.ownerId !== session.user.id) {
            return { error: "Unauthorized" }
        }

        const averageRating = calculateAverageRating(business.reviews)
        const totalRevenue = business.events.reduce((sum, e) =>
            sum + (e.price * e.tickets.length), 0
        )

        return {
            success: true,
            business: {
                ...business,
                averageRating,
                reviewCount: business.reviews.length,
                totalRevenue
            }
        }
    } catch (error) {
        console.error("Failed to fetch business analytics:", error)
        return { error: "Failed to fetch analytics" }
    }
}

// ============================================
// USER DASHBOARD
// ============================================

export async function getUserStats(userId: string) {
    try {
        const [reviews, tickets, rewards] = await Promise.all([
            prisma.review.count({ where: { userId } }),
            prisma.ticket.count({ where: { userId } }),
            prisma.reward.findMany({ where: { userId } })
        ])

        const totalPoints = rewards.reduce((sum, r) => sum + r.points, 0)

        return {
            success: true,
            stats: {
                totalReviews: reviews,
                totalTickets: tickets,
                totalPoints
            }
        }
    } catch (error) {
        console.error("Failed to fetch user stats:", error)
        return { error: "Failed to fetch statistics" }
    }
}

export async function getUserReviews(userId: string) {
    try {
        const reviews = await prisma.review.findMany({
            where: { userId },
            include: {
                business: {
                    select: { id: true, name: true, category: true, images: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, reviews }
    } catch (error) {
        console.error("Failed to fetch user reviews:", error)
        return { error: "Failed to fetch reviews" }
    }
}

export async function getUserTickets(userId: string) {
    try {
        const tickets = await prisma.ticket.findMany({
            where: { userId },
            include: {
                event: {
                    include: {
                        business: {
                            select: { name: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, tickets }
    } catch (error) {
        console.error("Failed to fetch user tickets:", error)
        return { error: "Failed to fetch tickets" }
    }
}

export async function getUserRewards(userId: string) {
    try {
        const rewards = await prisma.reward.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, rewards }
    } catch (error) {
        console.error("Failed to fetch user rewards:", error)
        return { error: "Failed to fetch rewards" }
    }
}

// ============================================
// HOMEPAGE
// ============================================

export async function getFeaturedBusinesses() {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const businessesWithRatings = mockBusinesses
            .filter(b => b.verified)
            .map(business => {
                const reviews = getMockReviewsForBusiness(business.id).filter(r => r.verified)
                return {
                    ...business,
                    reviews: reviews.map(r => ({ rating: r.rating })),
                    averageRating: mockCalculateRating(reviews),
                    reviewCount: reviews.length
                }
            })
            .filter(b => b.reviewCount > 0)
            .sort((a, b) => {
                if (b.averageRating !== a.averageRating) {
                    return b.averageRating - a.averageRating
                }
                return b.reviewCount - a.reviewCount
            })
            .slice(0, 6)

        return { success: true, businesses: businessesWithRatings }
    }

    // REAL API MODE
    try {
        const businesses = await prisma.business.findMany({
            where: { verified: true },
            include: {
                reviews: {
                    where: { verified: true },
                    select: { rating: true }
                }
            },
            take: 50 // Get more to filter by rating
        })

        // Calculate ratings and sort
        const businessesWithRatings = businesses.map(business => ({
            ...business,
            averageRating: calculateAverageRating(business.reviews),
            reviewCount: business.reviews.length
        }))

        // Sort by rating and review count, take top 6
        const featured = businessesWithRatings
            .filter(b => b.reviewCount > 0)
            .sort((a, b) => {
                if (b.averageRating !== a.averageRating) {
                    return b.averageRating - a.averageRating
                }
                return b.reviewCount - a.reviewCount
            })
            .slice(0, 6)

        return { success: true, businesses: featured }
    } catch (error) {
        console.error("Failed to fetch featured businesses:", error)
        return { error: "Failed to fetch featured businesses" }
    }
}

export async function getRecentReviews() {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const recentReviews = mockReviews
            .filter(r => r.verified)
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
            .slice(0, 10)
            .map(review => {
                const user = mockUsers.find(u => u.id === review.userId)
                const business = getMockBusinessById(review.businessId)
                return {
                    ...review,
                    user: user ? { name: user.name, image: user.image } : null,
                    business: business ? {
                        id: business.id,
                        name: business.name,
                        category: business.category
                    } : null
                }
            })

        return { success: true, reviews: recentReviews }
    }

    // REAL API MODE
    try {
        const reviews = await prisma.review.findMany({
            where: { verified: true },
            include: {
                user: {
                    select: { name: true, image: true }
                },
                business: {
                    select: { id: true, name: true, category: true }
                }
            },
            orderBy: { createdAt: 'desc' },
            take: 10
        })

        return { success: true, reviews }
    } catch (error) {
        console.error("Failed to fetch recent reviews:", error)
        return { error: "Failed to fetch recent reviews" }
    }
}

export async function getUpcomingEvents() {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const now = new Date()
        const upcomingEvents = mockEvents
            .filter(e => e.date >= now)
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(0, 6)
            .map(event => {
                const business = getMockBusinessById(event.businessId)
                const tickets = mockTickets.filter(t => t.eventId === event.id)
                return {
                    ...event,
                    business: business ? {
                        name: business.name,
                        verified: business.verified
                    } : null,
                    tickets: tickets.map(t => ({ id: t.id }))
                }
            })

        return { success: true, events: upcomingEvents }
    }

    // REAL API MODE
    try {
        const events = await prisma.event.findMany({
            where: {
                date: { gte: new Date() }
            },
            include: {
                business: {
                    select: { name: true, verified: true }
                },
                tickets: {
                    select: { id: true }
                }
            },
            orderBy: { date: 'asc' },
            take: 6
        })

        return { success: true, events }
    } catch (error) {
        console.error("Failed to fetch upcoming events:", error)
        return { error: "Failed to fetch upcoming events" }
    }
}

export async function getPlatformStats() {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        return {
            success: true,
            stats: {
                businesses: mockBusinesses.filter(b => b.verified).length,
                reviews: mockReviews.filter(r => r.verified).length,
                events: mockEvents.length,
                tickets: mockTickets.length
            }
        }
    }

    // REAL API MODE
    try {
        const [businesses, reviews, events, tickets] = await Promise.all([
            prisma.business.count({ where: { verified: true } }),
            prisma.review.count({ where: { verified: true } }),
            prisma.event.count(),
            prisma.ticket.count()
        ])

        return {
            success: true,
            stats: {
                businesses,
                reviews,
                events,
                tickets
            }
        }
    } catch (error) {
        console.error("Failed to fetch platform stats:", error)
        return { error: "Failed to fetch platform statistics" }
    }
}
