import { getAdminStats } from "@/server/actions/admin"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, MessageSquare, Calendar, Ticket, Users, CheckCircle, Clock } from "lucide-react"

export default async function AdminDashboard() {
    const result = await getAdminStats()

    if (!result.success || !result.stats) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-destructive">Failed to load statistics</p>
            </div>
        )
    }

    const { stats } = result

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Overview of your platform</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.users}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Businesses</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.businesses.total}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.businesses.verified} verified
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.reviews.total}</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats.reviews.verified} verified
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.events}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Pending Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-orange-200 bg-orange-50/50 dark:bg-orange-950/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-orange-600" />
                            Pending Businesses
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-orange-600">
                            {stats.businesses.pending}
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                            Awaiting verification
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-blue-200 bg-blue-50/50 dark:bg-blue-950/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-blue-600" />
                            Pending Reviews
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-blue-600">
                            {stats.reviews.pending}
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                            Awaiting moderation
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Ticket Sales */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Ticket className="h-5 w-5" />
                        Ticket Sales
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">{stats.tickets}</div>
                    <p className="text-sm text-muted-foreground mt-2">
                        Total tickets sold
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
