import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getBusinessOwnerStats, getOwnerBusinesses } from "@/server/actions/dashboard"
import { StatCard } from "@/components/dashboard/stat-card"
import { BusinessCard } from "@/components/businesses/business-card"
import { Button } from "@/components/ui/button"
import { Building2, Star, Calendar, Ticket, DollarSign, Plus } from "lucide-react"
import Link from "next/link"

export default async function BusinessDashboard() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/auth/signin")
    }

    const [statsResult, businessesResult] = await Promise.all([
        getBusinessOwnerStats(session.user.id),
        getOwnerBusinesses(session.user.id)
    ])

    if (!statsResult.success || !statsResult.stats) {
        return (
            <div className="container mx-auto px-4 py-8">
                <p className="text-destructive">Failed to load dashboard</p>
            </div>
        )
    }

    const { stats } = statsResult
    const businesses = businessesResult.success ? businessesResult.businesses : []

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-bold">Business Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Manage your businesses and track performance</p>
                </div>
                <Button asChild>
                    <Link href="/onboarding">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Business
                    </Link>
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                <StatCard
                    title="Total Businesses"
                    value={stats.totalBusinesses}
                    icon={Building2}
                />
                <StatCard
                    title="Total Reviews"
                    value={stats.totalReviews}
                    description={`Average rating: ${stats.averageRating.toFixed(1)}★`}
                    icon={Star}
                />
                <StatCard
                    title="Total Events"
                    value={stats.totalEvents}
                    icon={Calendar}
                />
                <StatCard
                    title="Tickets Sold"
                    value={stats.totalTicketsSold}
                    icon={Ticket}
                />
                <StatCard
                    title="Total Revenue"
                    value={`$${stats.totalRevenue.toFixed(2)}`}
                    icon={DollarSign}
                    className="md:col-span-2"
                />
            </div>

            {/* My Businesses */}
            <div>
                <h2 className="text-2xl font-bold mb-4">My Businesses</h2>
                {businesses && businesses.length === 0 ? (
                    <div className="text-center py-12 bg-card rounded-lg border">
                        <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground mb-4">You haven't added any businesses yet</p>
                        <Button asChild>
                            <Link href="/onboarding">
                                <Plus className="h-4 w-4 mr-2" />
                                Add Your First Business
                            </Link>
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {businesses?.map((business: any) => (
                            <BusinessCard key={business.id} business={business} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
