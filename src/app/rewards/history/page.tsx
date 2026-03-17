import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getPointsHistory, getUserRedemptions } from "@/server/actions/rewards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Gift } from "lucide-react"
import { format } from "date-fns"

export default async function PointsHistoryPage() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/auth/signin")
    }

    const [historyResult, redemptionsResult] = await Promise.all([
        getPointsHistory(session.user.id),
        getUserRedemptions(session.user.id)
    ])

    const history = historyResult.success ? historyResult.history : []
    const redemptions = redemptionsResult.success ? redemptionsResult.redemptions : []

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">Points History</h1>
                    <p className="text-muted-foreground">Track your points earned and redeemed</p>
                </div>

                <Tabs defaultValue="earned" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="earned">Points Earned</TabsTrigger>
                        <TabsTrigger value="redeemed">Redemptions</TabsTrigger>
                    </TabsList>

                    <TabsContent value="earned" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="h-5 w-5" />
                                    Points Earned
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {history.length === 0 ? (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <p>No points earned yet</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {history.map((reward: any) => (
                                            <div key={reward.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                                                <div>
                                                    <p className="font-medium">{reward.source}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {format(new Date(reward.createdAt), "MMM dd, yyyy 'at' h:mm a")}
                                                    </p>
                                                </div>
                                                <div className="text-lg font-bold text-green-600">
                                                    +{reward.points}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="redeemed" className="mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Gift className="h-5 w-5" />
                                    Redemptions
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {redemptions.length === 0 ? (
                                    <div className="text-center py-8 text-muted-foreground">
                                        <p>No redemptions yet</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {redemptions.map((redemption: any) => (
                                            <div key={redemption.id} className="border-b last:border-0 pb-4 last:pb-0">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <p className="font-semibold">{redemption.reward.name}</p>
                                                        <p className="text-sm text-muted-foreground mt-1">
                                                            {redemption.reward.description}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground mt-2">
                                                            {format(new Date(redemption.createdAt), "MMM dd, yyyy 'at' h:mm a")}
                                                        </p>
                                                    </div>
                                                    <div className="text-right ml-4">
                                                        <div className="text-lg font-bold text-red-600">
                                                            -{redemption.pointsSpent}
                                                        </div>
                                                        <Badge
                                                            variant={redemption.status === "COMPLETED" ? "default" : "secondary"}
                                                            className="mt-1"
                                                        >
                                                            {redemption.status}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
