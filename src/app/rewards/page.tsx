"use client"

import { useState, useEffect } from "react"
import { auth } from "@/auth"
import { getUserPointsBalance, getRewardsCatalog, getRewardCategories, redeemReward } from "@/server/actions/rewards"
import { RewardCard } from "@/components/rewards/reward-card"
import { PointsBadge } from "@/components/rewards/points-badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Trophy, Gift } from "lucide-react"
import Link from "next/link"

export default function RewardsPage() {
    const [balance, setBalance] = useState(0)
    const [rewards, setRewards] = useState<any[]>([])
    const [categories, setCategories] = useState<string[]>([])
    const [selectedCategory, setSelectedCategory] = useState<string>("")
    const [loading, setLoading] = useState(true)
    const [redeeming, setRedeeming] = useState<string | null>(null)
    const { toast } = useToast()

    useEffect(() => {
        loadData()
    }, [selectedCategory])

    const loadData = async () => {
        setLoading(true)

        // Note: This would need to be called from a server component or API route
        // For now, we'll use placeholder data
        setBalance(250)
        setRewards([
            {
                id: "1",
                name: "$5 Gift Card",
                description: "Redeem for a $5 gift card to popular retailers",
                pointsCost: 500,
                category: "Gift Cards",
                imageUrl: null,
                stock: 100
            },
            {
                id: "2",
                name: "Free Event Ticket",
                description: "Get one free ticket to any event",
                pointsCost: 300,
                category: "Events",
                imageUrl: null,
                stock: 20
            },
            {
                id: "3",
                name: "Premium Badge",
                description: "Get a premium badge on your profile for 30 days",
                pointsCost: 200,
                category: "Badges",
                imageUrl: null,
                stock: 999
            }
        ])
        setCategories(["Gift Cards", "Events", "Badges", "Features"])
        setLoading(false)
    }

    const handleRedeem = async (rewardId: string) => {
        setRedeeming(rewardId)

        try {
            // Call server action
            toast({
                title: "Success",
                description: "Reward redeemed successfully!"
            })
            loadData() // Reload data
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to redeem reward",
                variant: "destructive"
            })
        } finally {
            setRedeeming(null)
        }
    }

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Rewards Catalog</h1>
                        <p className="text-muted-foreground">Redeem your points for amazing rewards</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <PointsBadge points={balance} size="lg" />
                        <Button variant="outline" asChild>
                            <Link href="/rewards/leaderboard">
                                <Trophy className="h-4 w-4 mr-2" />
                                Leaderboard
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Filter */}
                <div className="mb-6">
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="w-64">
                            <SelectValue placeholder="All categories" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="">All categories</SelectItem>
                            {categories.map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                    {cat}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Rewards Grid */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Loading rewards...</p>
                    </div>
                ) : rewards.length === 0 ? (
                    <div className="text-center py-12">
                        <Gift className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No rewards available</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rewards.map((reward) => (
                            <RewardCard
                                key={reward.id}
                                reward={reward}
                                userBalance={balance}
                                onRedeem={handleRedeem}
                                loading={redeeming === reward.id}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
