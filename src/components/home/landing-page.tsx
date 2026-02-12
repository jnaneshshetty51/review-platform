import Link from "next/link"
import Image from "next/image"
import { Search, MapPin, Star, PlayCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const categories = [
    { name: "Restaurants", icon: "🍽️", href: "/category/restaurants" },
    { name: "Cafes", icon: "☕", href: "/category/cafes" },
    { name: "Hotels", icon: "🏨", href: "/category/hotels" },
    { name: "Clinics", icon: "🏥", href: "/category/clinics" },
    { name: "Salons", icon: "💇", href: "/category/salons" },
    { name: "Gyms", icon: "🏋️", href: "/category/gyms" },
]

const featuredBusinesses = [
    {
        id: 1,
        name: "The Gourmet Kitchen",
        category: "Restaurant",
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        video: true,
    },
    {
        id: 2,
        name: "Urban Spa & Wellness",
        category: "Salon",
        rating: 4.9,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80",
        video: true,
    },
    {
        id: 3,
        name: "City Fit Gym",
        category: "Gym",
        rating: 4.7,
        reviews: 215,
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
        video: false,
    },
]

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background overflow-hidden">
                <div className="container px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Discover Real Experiences
                        <br className="hidden md:inline" />
                        <span className="text-primary"> Through Video</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                        Find the best local businesses with authentic video walkthroughs, verified reviews, and exclusive rewards.
                    </p>

                    <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-4 p-2 bg-background/50 backdrop-blur-sm rounded-lg border shadow-lg">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="What are you looking for?"
                                className="pl-10 h-12 bg-background border-0 focus-visible:ring-0 shadow-none text-base"
                            />
                        </div>
                        <div className="w-px bg-border hidden md:block" />
                        <div className="relative flex-1">
                            <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Location"
                                className="pl-10 h-12 bg-background border-0 focus-visible:ring-0 shadow-none text-base"
                            />
                        </div>
                        <Button size="lg" className="h-12 px-8 text-base">
                            Search
                        </Button>
                    </div>
                </div>

                {/* Background Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
            </section>

            {/* Categories Section */}
            <section className="py-16 bg-muted/30">
                <div className="container px-4 md:px-6">
                    <h2 className="text-3xl font-bold mb-10 text-center">Explore Categories</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="flex flex-col items-center justify-center p-6 bg-background hover:bg-primary/5 rounded-xl border transition-all hover:scale-105 active:scale-95"
                            >
                                <span className="text-4xl mb-3">{category.icon}</span>
                                <span className="font-medium">{category.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Businesses Section */}
            <section className="py-20">
                <div className="container px-4 md:px-6">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="text-3xl font-bold mb-2">Editor&apos;s Picks</h2>
                            <p className="text-muted-foreground">Top rated businesses with video tours</p>
                        </div>
                        <Button variant="outline" asChild>
                            <Link href="/discover">View All</Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredBusinesses.map((business) => (
                            <Card key={business.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="relative aspect-video bg-muted">
                                    <Image
                                        src={business.image}
                                        alt={business.name}
                                        fill
                                        className="object-cover"
                                    />
                                    {business.video && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group hover:bg-black/30 transition-colors">
                                            <PlayCircle className="w-12 h-12 text-white opacity-90 drop-shadow-lg" />
                                        </div>
                                    )}
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                        {business.rating} ({business.reviews})
                                    </div>
                                </div>
                                <CardHeader className="p-4 pb-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-lg">{business.name}</CardTitle>
                                            <p className="text-sm text-muted-foreground">{business.category}</p>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardFooter className="p-4 pt-2">
                                    <div className="w-full flex items-center justify-between text-sm">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-6 h-6 rounded-full bg-muted border-2 border-background" />
                                            ))}
                                            <span className="pl-3 text-muted-foreground text-xs self-center">+12 friends visited</span>
                                        </div>
                                    </div>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary text-primary-foreground">
                <div className="container px-4 md:px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Own a Business?</h2>
                    <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                        Join thousands of businesses growing with authentic video reviews. Get verified today and start attracting real customers.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" className="text-lg px-8">
                            Get Listed for Free
                        </Button>
                        <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                            Learn More
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
