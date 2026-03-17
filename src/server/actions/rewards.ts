"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

// ============================================
// POINTS MANAGEMENT
// ============================================

export async function awardPoints(userId: string, points: number, source: string) {
    try {
        await prisma.reward.create({
            data: {
                userId,
                points,
                source
            }
        })

        return { success: true }
    } catch (error) {
        console.error("Failed to award points:", error)
        return { error: "Failed to award points" }
    }
}

export async function getUserPointsBalance(userId: string) {
    try {
        const rewards = await prisma.reward.findMany({
            where: { userId }
        })

        const redemptions = await prisma.redemption.findMany({
            where: { userId }
        })

        const totalEarned = rewards.reduce((sum, r) => sum + r.points, 0)
        const totalSpent = redemptions.reduce((sum, r) => sum + r.pointsSpent, 0)
        const balance = totalEarned - totalSpent

        return { success: true, balance, totalEarned, totalSpent }
    } catch (error) {
        console.error("Failed to get points balance:", error)
        return { error: "Failed to get points balance" }
    }
}

export async function getPointsHistory(userId: string) {
    try {
        const rewards = await prisma.reward.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, history: rewards }
    } catch (error) {
        console.error("Failed to get points history:", error)
        return { error: "Failed to get points history" }
    }
}

export async function getLeaderboard(limit: number = 100) {
    try {
        // Get all users with their total points
        const users = await prisma.user.findMany({
            include: {
                rewards: {
                    select: { points: true }
                }
            }
        })

        // Calculate total points for each user
        const leaderboard = users
            .map(user => ({
                id: user.id,
                name: user.name || "Anonymous",
                image: user.image,
                totalPoints: user.rewards.reduce((sum, r) => sum + r.points, 0)
            }))
            .filter(user => user.totalPoints > 0)
            .sort((a, b) => b.totalPoints - a.totalPoints)
            .slice(0, limit)
            .map((user, index) => ({
                ...user,
                rank: index + 1
            }))

        return { success: true, leaderboard }
    } catch (error) {
        console.error("Failed to get leaderboard:", error)
        return { error: "Failed to get leaderboard" }
    }
}

// ============================================
// REWARDS CATALOG
// ============================================

export async function getRewardsCatalog(category?: string) {
    try {
        const where: any = { active: true }
        if (category) {
            where.category = category
        }

        const rewards = await prisma.rewardCatalog.findMany({
            where,
            orderBy: { pointsCost: 'asc' }
        })

        return { success: true, rewards }
    } catch (error) {
        console.error("Failed to get rewards catalog:", error)
        return { error: "Failed to get rewards catalog" }
    }
}

export async function getRewardCategories() {
    try {
        const rewards = await prisma.rewardCatalog.findMany({
            where: { active: true },
            select: { category: true },
            distinct: ['category']
        })

        const categories = rewards.map(r => r.category)

        return { success: true, categories }
    } catch (error) {
        console.error("Failed to get reward categories:", error)
        return { error: "Failed to get reward categories" }
    }
}

// ============================================
// REDEMPTION
// ============================================

export async function redeemReward(rewardId: string) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        // Get reward details
        const reward = await prisma.rewardCatalog.findUnique({
            where: { id: rewardId }
        })

        if (!reward) {
            return { error: "Reward not found" }
        }

        if (!reward.active) {
            return { error: "Reward is no longer available" }
        }

        if (reward.stock <= 0) {
            return { error: "Reward is out of stock" }
        }

        // Check user's balance
        const balanceResult = await getUserPointsBalance(session.user.id)
        if (!balanceResult.success || !balanceResult.balance) {
            return { error: "Failed to check balance" }
        }

        if (balanceResult.balance < reward.pointsCost) {
            return { error: "Insufficient points" }
        }

        // Create redemption and update stock
        await prisma.$transaction([
            prisma.redemption.create({
                data: {
                    userId: session.user.id,
                    rewardId: reward.id,
                    pointsSpent: reward.pointsCost,
                    status: "PENDING"
                }
            }),
            prisma.rewardCatalog.update({
                where: { id: reward.id },
                data: { stock: { decrement: 1 } }
            })
        ])

        return { success: true, message: "Reward redeemed successfully!" }
    } catch (error) {
        console.error("Failed to redeem reward:", error)
        return { error: "Failed to redeem reward" }
    }
}

export async function getUserRedemptions(userId: string) {
    try {
        const redemptions = await prisma.redemption.findMany({
            where: { userId },
            include: {
                reward: true
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, redemptions }
    } catch (error) {
        console.error("Failed to get redemptions:", error)
        return { error: "Failed to get redemptions" }
    }
}

// ============================================
// ADMIN: SEED REWARDS CATALOG
// ============================================

export async function seedRewardsCatalog() {
    const session = await auth()
    if (!session?.user?.id || session.user.role !== "ADMIN") {
        return { error: "Unauthorized" }
    }

    try {
        const rewards = [
            {
                name: "$5 Gift Card",
                description: "Redeem for a $5 gift card to popular retailers",
                pointsCost: 500,
                category: "Gift Cards",
                stock: 100
            },
            {
                name: "$10 Gift Card",
                description: "Redeem for a $10 gift card to popular retailers",
                pointsCost: 1000,
                category: "Gift Cards",
                stock: 50
            },
            {
                name: "Free Event Ticket",
                description: "Get one free ticket to any event",
                pointsCost: 300,
                category: "Events",
                stock: 20
            },
            {
                name: "Premium Badge",
                description: "Get a premium badge on your profile for 30 days",
                pointsCost: 200,
                category: "Badges",
                stock: 999
            },
            {
                name: "Featured Review",
                description: "Get your next review featured on the homepage",
                pointsCost: 150,
                category: "Features",
                stock: 999
            }
        ]

        await prisma.rewardCatalog.createMany({
            data: rewards,
            skipDuplicates: true
        })

        return { success: true, message: "Rewards catalog seeded successfully" }
    } catch (error) {
        console.error("Failed to seed rewards catalog:", error)
        return { error: "Failed to seed rewards catalog" }
    }
}
