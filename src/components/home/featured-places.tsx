import Image from "next/image"
import Link from "next/link"
import { Star, MapPin, BadgeCheck, Gift } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const FEATURED_PLACES = [
    {
        id: 1,
        name: "The Artisan Coffee House",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
        rating: 4.8,
        reviews: 124,
        address: "Koramangala, Bangalore",
        category: "Cafe",
        verified: true,
        hasReward: true,
        rewardText: "Free Pastry"
    },
    {
        id: 2,
        name: "Skyline Rooftop Bar",
        image: "https://images.unsplash.com/photo-1570554520913-ce2847ef5555?q=80&w=800&auto=format&fit=crop",
        rating: 4.9,
        reviews: 89,
        address: "Indiranagar, Bangalore",
        category: "Nightlife",
        verified: true,
        hasReward: true,
        rewardText: "Free Drink"
    },
    {
        id: 3,
        name: "Zenith Fitness Club",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
        rating: 4.7,
        reviews: 215,
        address: "Whitefield, Bangalore",
        category: "Fitness",
        verified: true,
        hasReward: false
    },
    {
        id: 4,
        name: "Bella Pasta",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
        rating: 4.6,
        reviews: 156,
        address: "MG Road, Bangalore",
        category: "Dining",
        verified: true,
        hasReward: true,
        rewardText: "20% Off"
    }
]

export default function FeaturedPlaces() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-1 w-10 bg-primary rounded-full" />
                            <span className="text-primary font-bold uppercase tracking-wider text-sm">Recommended</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Verified Places</h2>
                    </div>
                    <Link href="/discover" className="hidden md:block">
                        <Button variant="outline" className="rounded-full">Explore All Places</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {FEATURED_PLACES.map((place) => (
                        <Link href={`/business/${place.id}`} key={place.id} className="group cursor-pointer">
                            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-muted">
                                <Image
                                    src={place.image}
                                    alt={place.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-3 left-3 flex gap-2">
                                    {place.verified && (
                                        <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-md shadow-sm gap-1">
                                            <BadgeCheck className="h-3 w-3 fill-blue-500 text-white" /> Verified
                                        </Badge>
                                    )}
                                </div>
                                {place.hasReward && (
                                    <div className="absolute bottom-3 left-3">
                                        <Badge className="bg-green-500 hover:bg-green-600 text-white shadow-lg gap-1 border-0">
                                            <Gift className="h-3 w-3" /> {place.rewardText}
                                        </Badge>
                                    </div>
                                )}
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md rounded-full px-2 py-1 text-xs font-bold flex items-center shadow-lg">
                                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 mr-1" />
                                    {place.rating}
                                </div>
                            </div>

                            <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">{place.name}</h3>
                            <div className="flex items-center text-muted-foreground text-sm gap-2">
                                <span>{place.category}</span>
                                <span>•</span>
                                <div className="flex items-center">
                                    <MapPin className="h-3 w-3 mr-1" />
                                    {place.address}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/discover">
                        <Button variant="outline" className="w-full rounded-full">Explore All Places</Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
