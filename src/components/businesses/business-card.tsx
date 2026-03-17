import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { RatingDisplay } from "@/components/shared/rating-display"
import { MapPin, CheckCircle } from "lucide-react"

interface BusinessCardProps {
    business: {
        id: string
        name: string
        category: string
        city: string
        images: string[]
        verified: boolean
        averageRating: number
        reviewCount: number
    }
}

export function BusinessCard({ business }: BusinessCardProps) {
    const coverImage = business.images[0] || "/placeholder-business.jpg"

    return (
        <Link href={`/businesses/${business.id}`}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={coverImage}
                        alt={business.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {business.verified && (
                        <Badge className="absolute top-2 right-2 bg-green-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                        </Badge>
                    )}
                </div>
                <CardContent className="p-4">
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg line-clamp-1">{business.name}</h3>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge variant="secondary">{business.category}</Badge>
                            <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                <span>{business.city}</span>
                            </div>
                        </div>

                        <RatingDisplay
                            rating={business.averageRating}
                            reviewCount={business.reviewCount}
                            size="sm"
                        />
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
