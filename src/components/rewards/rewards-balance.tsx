import { Trophy, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface RewardsBalanceProps {
    points: number
    tier: "Bronze" | "Silver" | "Gold"
    nextTierPoints: number
}

export function RewardsBalance({ points, tier, nextTierPoints }: RewardsBalanceProps) {
    const progress = (points / nextTierPoints) * 100

    return (
        <Card className="bg-gradient-to-br from-primary to-violet-600 text-white border-none shadow-xl relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <Trophy className="h-64 w-64 rotate-12" />
            </div>

            <CardContent className="p-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-white/80 font-medium">
                            <Trophy className="h-5 w-5 text-yellow-300" />
                            <span className="uppercase tracking-wider text-sm">{tier} Member</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tight">
                            {points.toLocaleString()} <span className="text-2xl md:text-3xl font-normal opacity-80">PTS</span>
                        </h1>
                        <p className="text-white/80">
                            You're {nextTierPoints - points} points away from <span className="font-bold text-yellow-300">Gold Tier</span>
                        </p>
                    </div>

                    <div className="w-full md:w-1/3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <div className="flex justify-between text-sm mb-2">
                            <span>Next Reward</span>
                            <span className="font-bold">Progress</span>
                        </div>
                        <Progress value={progress} className="h-3 bg-white/20" />
                        <div className="flex items-center gap-2 mt-3 text-xs text-white/70">
                            <TrendingUp className="h-3 w-3" />
                            <span>Top 10% of reviewers this month</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
