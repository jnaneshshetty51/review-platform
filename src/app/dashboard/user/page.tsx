import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getUserStats, getUserReviews, getUserTickets, getUserRewards } from "@/server/actions/dashboard"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Ticket, Trophy, Plus, Star } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"

export default async function UserDashboard() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/auth/signin")
    }

    const [statsResult, reviewsResult, ticketsResult, rewardsResult] = await Promise.all([
        getUserStats(session.user.id),
        getUserReviews(session.user.id),
        getUserTickets(session.user.id),
        getUserRewards(session.user.id)
    ])

    if (!statsResult.success || !statsResult.stats) {
        return (
            <div className="container mx-auto px-4 py-8">
                <p className="text-destructive">Failed to load dashboard</p>
            </div>
        )
    }

    const { stats } = statsResult
    const reviews = reviewsResult.success ? reviewsResult.reviews : []
    const tickets = ticketsResult.success ? ticketsResult.tickets : []
    const rewards = rewardsResult.success ? rewardsResult.rewards : []

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-bold">My Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Track your reviews, tickets, and rewards</p>
                </div>
                <Button asChild>
                    <Link href="/businesses">
                        <Plus className="h-4 w-4 mr-2" />
                        Write a Review
                    </Link>
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <StatCard
                    title="Total Reviews"
                    value={stats.totalReviews}
                    icon={MessageSquare}
                />
                <StatCard
                    title="Reward Points"
                    value={stats.totalPoints}
                    icon={Trophy}
                    className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20"
                />
                <StatCard
                    title="Total Tickets"
                    value={stats.totalTickets}
                    icon={Ticket}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* My Reviews */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" />
                            My Reviews
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {reviews && reviews.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                <p>No reviews yet</p>
                                <Button asChild className="mt-4" size="sm">
                                    <Link href="/businesses">Browse Businesses</Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {reviews?.slice(0, 5).map((review: any) => (
                                    <div key={review.id} className="border-b last:border-0 pb-4 last:pb-0">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <Link
                                                    href={`/businesses/${review.business.id}`}
                                                    className="font-semibold hover:underline"
                                                >
                                                    {review.business.name}
                                                </Link>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="flex items-center">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`h-3 w-3 ${i < review.rating
                                                                        ? "fill-yellow-400 text-yellow-400"
                                                                        : "text-gray-300"
                                                                    }`}
                                                            />
                                                        ))}
                                                    </div>
                                                    <Badge variant="secondary">{review.verified ? "Verified" : "Pending"}</Badge>
                                                </div>
                                                {review.comment && (
                                                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                                        {review.comment}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* My Tickets */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Ticket className="h-5 w-5" />
                            My Tickets
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {tickets && tickets.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                <p>No tickets yet</p>
                                <Button asChild className="mt-4" size="sm">
                                    <Link href="/businesses">Browse Events</Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {tickets?.slice(0, 5).map((ticket: any) => (
                                    <div key={ticket.id} className="border-b last:border-0 pb-4 last:pb-0">
                                        <div className="font-semibold">{ticket.event.title}</div>
                                        <div className="text-sm text-muted-foreground mt-1">
                                            {ticket.event.business.name}
                                        </div>
                                        <div className="flex items-center gap-2 mt-2">
                                            <Badge variant="outline">
                                                {format(new Date(ticket.event.date), "MMM dd, yyyy")}
                                            </Badge>
                                            <Badge variant={ticket.status === "VALID" ? "default" : "secondary"}>
                                                {ticket.status}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Reward Points History */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Trophy className="h-5 w-5" />
                        Reward Points History
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {rewards && rewards.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            <p>No reward points yet. Write reviews and purchase tickets to earn points!</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {rewards?.map((reward: any) => (
                                <div key={reward.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                                    <div>
                                        <p className="font-medium">{reward.source}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {format(new Date(reward.createdAt), "MMM dd, yyyy")}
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
        </div>
    )
}
