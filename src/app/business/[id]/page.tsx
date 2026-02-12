import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Play, MapPin, Phone, Globe, Clock, Star, Share2, Heart, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock data generator (replace with database call)
const getBusiness = (id: string) => {
    // Simulate delay or DB fetch
    return {
        id,
        name: "The Artisan Coffee House",
        category: "Cafe",
        rating: 4.8,
        reviewCount: 124,
        address: "123 Main St, Downtown, Metropolis",
        phone: "+1 (555) 123-4567",
        website: "https://artisancoffee.com",
        hours: "Mon-Sun: 7am - 8pm",
        description: "Experience the finest artisanal coffee in the heart of the city. Our beans are ethically sourced and roasted daily to perfection. Enjoy our cozy atmosphere with free Wi-Fi and delicious pastries.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
        videoThumbnail: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop",
        features: ["Free Wi-Fi", "Outdoor Seating", "Pet Friendly", "Vegan Options"],
        reviews: [
            {
                id: "r1",
                user: "Sarah Jenkins",
                avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
                rating: 5,
                date: "2 days ago",
                comment: "Absolutely love the vibe here! The latte art is Instagram-worthy and the croissants are to die for.",
                verified: true,
            },
            {
                id: "r2",
                user: "Mike Ross",
                avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
                rating: 4,
                date: "1 week ago",
                comment: "Great coffee, but it can get a bit crowded on weekends. Worth the wait though!",
                verified: true,
            },
        ]
    }
}

export default function BusinessProfilePage({ params }: { params: { id: string } }) {
    const business = getBusiness(params.id)

    if (!business) {
        notFound()
    }

    return (
        <div className="pb-20">
            {/* Hero Video/Image Section */}
            <div className="relative h-[50vh] w-full bg-black overflow-hidden group">
                <Image
                    src={business.videoThumbnail}
                    alt={business.name}
                    fill
                    className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <Button size="icon" className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 border-2 border-white/50 text-white shadow-2xl animate-pulse group-hover:animate-none transition-all hover:scale-110">
                        <Play className="h-8 w-8 ml-1 fill-current" />
                    </Button>
                </div>

                <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-8">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                        <div>
                            <Badge className="mb-2 bg-primary/90 hover:bg-primary">{business.category}</Badge>
                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 shadow-sm">{business.name}</h1>
                            <div className="flex items-center text-white/90 gap-4 text-sm md:text-base">
                                <span className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {business.address}</span>
                                <span className="flex items-center text-yellow-400 font-bold"><Star className="h-4 w-4 mr-1 fill-current" /> {business.rating} ({business.reviewCount} reviews)</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="secondary" size="lg" className="shadow-lg">
                                <Heart className="h-4 w-4 mr-2" /> Save
                            </Button>
                            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-lg font-bold">
                                <Share2 className="h-4 w-4 mr-2" /> Share
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <Tabs defaultValue="overview" className="w-full">
                            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent gap-8">
                                <TabsTrigger value="overview" className="text-lg rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3">Overview</TabsTrigger>
                                <TabsTrigger value="reviews" className="text-lg rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3">Reviews</TabsTrigger>
                                <TabsTrigger value="events" className="text-lg rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3">Events</TabsTrigger>
                                <TabsTrigger value="menu" className="text-lg rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-3">Menu</TabsTrigger>
                            </TabsList>

                            <TabsContent value="overview" className="mt-6 space-y-6">
                                <div>
                                    <h2 className="text-2xl font-bold mb-4">About</h2>
                                    <p className="text-muted-foreground leading-relaxed text-lg">{business.description}</p>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-bold mb-4">Features</h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {business.features.map(feature => (
                                            <div key={feature} className="flex items-center text-muted-foreground">
                                                <CheckCircle className="h-5 w-5 mr-2 text-primary" /> {feature}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="aspect-square relative rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                                        <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=400" alt="Gallery 1" fill className="object-cover" />
                                    </div>
                                    <div className="aspect-square relative rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                                        <Image src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400" alt="Gallery 2" fill className="object-cover" />
                                    </div>
                                    <div className="aspect-square relative rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                                        <Image src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400" alt="Gallery 3" fill className="object-cover" />
                                    </div>
                                    <div className="aspect-square bg-muted flex items-center justify-center rounded-xl text-muted-foreground font-medium hover:bg-muted/80 cursor-pointer transition-colors">
                                        +12 Photos
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="reviews" className="mt-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-bold">Reviews ({business.reviewCount})</h2>
                                    <Link href={`/business/${business.id}/review`}>
                                        <Button className="font-bold shadow-md btn-gradient">Write a Review</Button>
                                    </Link>
                                </div>
                                <div className="space-y-6">
                                    {business.reviews.map(review => (
                                        <Card key={review.id} className="border-none shadow-none bg-muted/30">
                                            <CardContent className="p-6">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={review.avatar} />
                                                            <AvatarFallback>{review.user[0]}</AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <p className="font-semibold">{review.user}</p>
                                                            <p className="text-xs text-muted-foreground">{review.date}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex">
                                                        {Array.from({ length: 5 }).map((_, i) => (
                                                            <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="mt-4 text-muted-foreground">{review.comment}</p>
                                                {review.verified && (
                                                    <div className="mt-4 flex items-center text-xs text-green-600 font-medium">
                                                        <CheckCircle className="h-3 w-3 mr-1" /> Verified Visit
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </TabsContent>

                            <TabsContent value="events">
                                <div className="text-center py-10 text-muted-foreground">
                                    No upcoming events scheduled.
                                </div>
                            </TabsContent>
                            <TabsContent value="menu">
                                <div className="text-center py-10 text-muted-foreground">
                                    Menu functionality coming soon.
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <Card className="sticky top-24 border-none shadow-xl bg-card/50 backdrop-blur-xl">
                            <CardHeader>
                                <CardTitle>Business Info</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-start gap-3 text-sm">
                                    <MapPin className="h-5 w-5 text-primary shrink-0" />
                                    <span>{business.address}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Phone className="h-5 w-5 text-primary shrink-0" />
                                    <span>{business.phone}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Globe className="h-5 w-5 text-primary shrink-0" />
                                    <Link href={business.website} className="text-primary hover:underline">{business.website}</Link>
                                </div>
                                <div className="flex items-start gap-3 text-sm">
                                    <Clock className="h-5 w-5 text-primary shrink-0" />
                                    <div>
                                        <p className="font-medium text-green-600">Open Now</p>
                                        <p className="text-muted-foreground">{business.hours}</p>
                                    </div>
                                </div>

                                <div className="pt-4 space-y-3">
                                    <Button className="w-full h-12 text-lg font-bold shadow-lg btn-gradient animate-shimmer bg-[linear-gradient(110deg,#4f46e5,45%,#6366f1,55%,#4f46e5)] bg-[length:200%_100%]">
                                        Book a Table
                                    </Button>
                                    <Button variant="outline" className="w-full h-12">
                                        Order Online
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
