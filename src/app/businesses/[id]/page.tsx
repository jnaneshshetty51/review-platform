import { getBusiness } from "@/server/actions/business"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RatingDisplay } from "@/components/shared/rating-display"
import { ReviewCard } from "@/components/businesses/review-card"
import { MapPin, CheckCircle, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"

export default async function BusinessDetailPage({ params }: { params: { id: string } }) {
    const result = await getBusiness(params.id)

    if (!result.success || !result.business) {
        notFound()
    }

    const { business } = result

    return (
        <div className="min-h-screen bg-muted/30">
            {/* Hero Section */}
            <div className="relative h-96 overflow-hidden">
                <img
                    src={business.images[1] || business.images[0] || "/placeholder-business.jpg"}
                    alt={business.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="container mx-auto px-4 -mt-32 relative z-10">
                {/* Business Header */}
                <div className="bg-card rounded-lg p-6 shadow-lg mb-8">
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <div className="h-24 w-24 rounded-lg overflow-hidden border-4 border-background shadow-lg">
                                <img
                                    src={business.images[0] || "/placeholder-business.jpg"}
                                    alt={business.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <h1 className="text-3xl font-bold">{business.name}</h1>
                                        {business.verified && (
                                            <Badge className="bg-green-600">
                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                Verified
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-muted-foreground mb-3">
                                        <Badge variant="secondary">{business.category}</Badge>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="h-4 w-4" />
                                            <span>{business.city}</span>
                                        </div>
                                    </div>
                                    <RatingDisplay
                                        rating={business.averageRating}
                                        reviewCount={business.reviewCount}
                                        size="md"
                                    />
                                </div>
                                <Button asChild>
                                    <Link href={`/reviews/new?businessId=${business.id}`}>
                                        Write a Review
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* About */}
                        <section className="bg-card rounded-lg p-6">
                            <h2 className="text-2xl font-bold mb-4">About</h2>
                            <p className="text-muted-foreground">{business.description}</p>
                            <div className="mt-4 space-y-2">
                                <div className="flex items-center gap-2 text-sm">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <span>{business.address}</span>
                                </div>
                            </div>
                        </section>

                        {/* Reviews */}
                        <section className="bg-card rounded-lg p-6">
                            <h2 className="text-2xl font-bold mb-4">
                                Reviews ({business.reviews.length})
                            </h2>
                            {business.reviews.length === 0 ? (
                                <p className="text-muted-foreground text-center py-8">
                                    No reviews yet. Be the first to review!
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {business.reviews.map((review) => (
                                        <ReviewCard key={review.id} review={review} />
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Upcoming Events */}
                        {business.events.length > 0 && (
                            <section className="bg-card rounded-lg p-6">
                                <h2 className="text-xl font-bold mb-4">Upcoming Events</h2>
                                <div className="space-y-4">
                                    {business.events.map((event) => (
                                        <div key={event.id} className="border-b last:border-0 pb-4 last:pb-0">
                                            <h3 className="font-semibold">{event.title}</h3>
                                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                                {event.description}
                                            </p>
                                            <div className="flex items-center gap-4 mt-2 text-sm">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    <span>{format(new Date(event.date), "MMM dd, yyyy")}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <DollarSign className="h-3 w-3" />
                                                    <span>${event.price}</span>
                                                </div>
                                            </div>
                                            <Button size="sm" className="w-full mt-3" asChild>
                                                <Link href={`/events/${event.id}`}>
                                                    View Event
                                                </Link>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
