import { getLeaderboard } from "@/server/actions/rewards"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award } from "lucide-react"

export default async function LeaderboardPage() {
    const result = await getLeaderboard(100)
    const leaderboard = result.success ? result.leaderboard : []

    const getRankIcon = (rank: number) => {
        if (rank === 1) return <Trophy className="h-6 w-6 text-yellow-500" />
        if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />
        if (rank === 3) return <Award className="h-6 w-6 text-orange-600" />
        return null
    }

    const getRankBadge = (rank: number) => {
        if (rank === 1) return <Badge className="bg-yellow-500">1st</Badge>
        if (rank === 2) return <Badge className="bg-gray-400">2nd</Badge>
        if (rank === 3) return <Badge className="bg-orange-600">3rd</Badge>
        return <Badge variant="outline">#{rank}</Badge>
    }

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">Points Leaderboard</h1>
                    <p className="text-muted-foreground">Top contributors to our community</p>
                </div>

                {/* Top 3 Podium */}
                {leaderboard.length >= 3 && (
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        {/* 2nd Place */}
                        <Card className="mt-8">
                            <CardContent className="p-6 text-center">
                                <Medal className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                <div className="h-12 w-12 rounded-full bg-muted mx-auto mb-2 flex items-center justify-center">
                                    {leaderboard[1].image ? (
                                        <img
                                            src={leaderboard[1].image}
                                            alt={leaderboard[1].name}
                                            className="h-12 w-12 rounded-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-lg font-bold">
                                            {leaderboard[1].name.charAt(0)}
                                        </span>
                                    )}
                                </div>
                                <p className="font-semibold">{leaderboard[1].name}</p>
                                <p className="text-2xl font-bold text-gray-400">{leaderboard[1].totalPoints}</p>
                                <p className="text-xs text-muted-foreground">points</p>
                            </CardContent>
                        </Card>

                        {/* 1st Place */}
                        <Card className="border-yellow-500 border-2">
                            <CardContent className="p-6 text-center">
                                <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-2" />
                                <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-2 flex items-center justify-center border-2 border-yellow-500">
                                    {leaderboard[0].image ? (
                                        <img
                                            src={leaderboard[0].image}
                                            alt={leaderboard[0].name}
                                            className="h-16 w-16 rounded-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-2xl font-bold">
                                            {leaderboard[0].name.charAt(0)}
                                        </span>
                                    )}
                                </div>
                                <p className="font-bold text-lg">{leaderboard[0].name}</p>
                                <p className="text-3xl font-bold text-yellow-500">{leaderboard[0].totalPoints}</p>
                                <p className="text-xs text-muted-foreground">points</p>
                            </CardContent>
                        </Card>

                        {/* 3rd Place */}
                        <Card className="mt-8">
                            <CardContent className="p-6 text-center">
                                <Award className="h-12 w-12 text-orange-600 mx-auto mb-2" />
                                <div className="h-12 w-12 rounded-full bg-muted mx-auto mb-2 flex items-center justify-center">
                                    {leaderboard[2].image ? (
                                        <img
                                            src={leaderboard[2].image}
                                            alt={leaderboard[2].name}
                                            className="h-12 w-12 rounded-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-lg font-bold">
                                            {leaderboard[2].name.charAt(0)}
                                        </span>
                                    )}
                                </div>
                                <p className="font-semibold">{leaderboard[2].name}</p>
                                <p className="text-2xl font-bold text-orange-600">{leaderboard[2].totalPoints}</p>
                                <p className="text-xs text-muted-foreground">points</p>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Full Leaderboard */}
                <Card>
                    <CardContent className="p-0">
                        <div className="divide-y">
                            {leaderboard.map((user: any) => (
                                <div key={user.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
                                    <div className="w-12 flex items-center justify-center">
                                        {getRankIcon(user.rank) || getRankBadge(user.rank)}
                                    </div>
                                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                        {user.image ? (
                                            <img
                                                src={user.image}
                                                alt={user.name}
                                                className="h-10 w-10 rounded-full object-cover"
                                            />
                                        ) : (
                                            <span className="font-semibold">
                                                {user.name.charAt(0)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{user.name}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-bold text-primary">{user.totalPoints}</p>
                                        <p className="text-xs text-muted-foreground">points</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {leaderboard.length === 0 && (
                    <div className="text-center py-12">
                        <Trophy className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No users on the leaderboard yet</p>
                    </div>
                )}
            </div>
        </div>
    )
}
