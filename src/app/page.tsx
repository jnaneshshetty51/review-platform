import { getFeaturedBusinesses, getRecentReviews, getUpcomingEvents, getPlatformStats } from "@/server/actions/dashboard"
import { BusinessCard } from "@/components/businesses/business-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RatingDisplay } from "@/components/shared/rating-display"
import { Search, Building2, MessageSquare, Calendar, Ticket, ArrowRight, Star, Coffee, Utensils, Dumbbell, ShoppingBag, Briefcase, Award, CheckCircle, Gift, TrendingUp } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { getCategoriesWithCount, getTopReviewers, mockTestimonials, getMockUserById } from "@/lib/mock-data"

export default async function HomePage() {
  const [featuredResult, reviewsResult, eventsResult, statsResult] = await Promise.all([
    getFeaturedBusinesses(),
    getRecentReviews(),
    getUpcomingEvents(),
    getPlatformStats()
  ])

  const featured = featuredResult.success ? featuredResult.businesses : []
  const reviews = reviewsResult.success ? reviewsResult.reviews : []
  const events = eventsResult.success ? eventsResult.events : []
  const stats = statsResult.success ? statsResult.stats : null

  // Get additional data for new sections
  const categories = getCategoriesWithCount()
  const topReviewers = getTopReviewers(3)
  const testimonials = mockTestimonials.map(t => ({
    ...t,
    user: getMockUserById(t.userId)
  }))

  // Category icon mapping
  const categoryIcons: Record<string, any> = {
    "Cafe": Coffee,
    "Restaurant": Utensils,
    "Fitness": Dumbbell,
    "Retail": ShoppingBag,
    "Coworking Space": Briefcase,
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover & Review
            <span className="block text-primary mt-2">Local Businesses</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Find verified businesses, read authentic reviews, and earn rewards for sharing your experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/businesses">
                <Search className="h-5 w-5 mr-2" />
                Browse Businesses
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/onboarding">
                Add Your Business
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      {stats && (
        <section className="py-12 bg-card border-y">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">{stats.businesses}+</div>
                <div className="text-sm text-muted-foreground">Verified Businesses</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">{stats.reviews}+</div>
                <div className="text-sm text-muted-foreground">Authentic Reviews</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">{stats.events}+</div>
                <div className="text-sm text-muted-foreground">Events Hosted</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">{stats.tickets}+</div>
                <div className="text-sm text-muted-foreground">Tickets Sold</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Browse by Category */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Browse by Category</h2>
            <p className="text-muted-foreground">Explore businesses in your favorite categories</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map(({ category, count }) => {
              const Icon = categoryIcons[category] || Building2
              return (
                <Link key={category} href={`/businesses?category=${encodeURIComponent(category)}`}>
                  <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-1">{category}</h3>
                      <p className="text-sm text-muted-foreground">{count} businesses</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Featured Businesses</h2>
              <p className="text-muted-foreground mt-1">Top-rated verified businesses</p>
            </div>
            <Button variant="ghost" asChild>
              <Link href="/businesses">
                View All
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>

          {featured.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Building2 className="h-12 w-12 mx-auto mb-4" />
              <p>No featured businesses yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((business: any) => (
                <BusinessCard key={business.id} business={business} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">How It Works</h2>
            <p className="text-muted-foreground">Get started in three simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Discover</h3>
                <p className="text-muted-foreground">
                  Browse verified local businesses and find the perfect match for your needs
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Review</h3>
                <p className="text-muted-foreground">
                  Share your experiences and help others make informed decisions
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Earn Rewards</h3>
                <p className="text-muted-foreground">
                  Get points for reviews and redeem them for exciting rewards
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Reviews */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Recent Reviews</h2>
              <p className="text-muted-foreground mt-1">What our community is saying</p>
            </div>
          </div>

          {reviews.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4" />
              <p>No reviews yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.slice(0, 6).map((review: any) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {review.user.image ? (
                          <img
                            src={review.user.image}
                            alt={review.user.name || "User"}
                            className="h-12 w-12 rounded-full object-cover"
                          />
                        ) : (
                          <span className="text-lg font-semibold text-primary">
                            {review.user.name?.charAt(0).toUpperCase() || "U"}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <RatingDisplay rating={review.rating} showCount={false} size="sm" />
                        </div>
                        <Link
                          href={`/businesses/${review.business.id}`}
                          className="font-semibold hover:underline"
                        >
                          {review.business.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">
                          by {review.user.name || "Anonymous"}
                        </p>
                        {review.comment && (
                          <p className="text-sm mt-2 line-clamp-2">{review.comment}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Top Reviewers */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Top Reviewers</h2>
            <p className="text-muted-foreground">Our most active community members</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {topReviewers.map((reviewer, index) => (
              <Card key={reviewer.user?.id} className="text-center">
                <CardContent className="p-6">
                  <div className="relative inline-block mb-4">
                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                      {reviewer.user?.image ? (
                        <img
                          src={reviewer.user.image}
                          alt={reviewer.user.name || "User"}
                          className="h-20 w-20 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-bold text-primary">
                          {reviewer.user?.name?.charAt(0).toUpperCase() || "U"}
                        </span>
                      )}
                    </div>
                    {index === 0 && (
                      <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{reviewer.user?.name}</h3>
                  <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{reviewer.reviewCount} reviews</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-4 w-4" />
                      <span>{reviewer.points} pts</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {events.length > 0 && (
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">Upcoming Events</h2>
                <p className="text-muted-foreground mt-1">Don't miss out on these experiences</p>
              </div>
              <Button variant="ghost" asChild>
                <Link href="/events">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event: any) => (
                <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-bold text-lg line-clamp-1">{event.title}</h3>
                        <p className="text-sm text-muted-foreground">{event.business.name}</p>
                      </div>
                      <p className="text-sm line-clamp-2">{event.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">
                          {format(new Date(event.date), "MMM dd, yyyy")}
                        </Badge>
                        <span className="font-semibold">${event.price}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {event.tickets.length} tickets sold
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">What Our Users Say</h2>
            <p className="text-muted-foreground">Real experiences from our community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-gradient-to-br from-primary/5 to-background">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm mb-4 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      {testimonial.user?.image ? (
                        <img
                          src={testimonial.user.image}
                          alt={testimonial.user.name || "User"}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-sm font-semibold text-primary">
                          {testimonial.user?.name?.charAt(0).toUpperCase() || "U"}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.user?.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join our community and start discovering amazing local businesses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/businesses">
                Browse Businesses
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link href="/onboarding">
                Add Your Business
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
