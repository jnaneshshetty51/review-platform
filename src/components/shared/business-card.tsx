import Link from "next/link"
import Image from "next/image"
import { Star, MapPin, Play } from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface BusinessCardProps {
    id: string
    name: string
    category: string
    rating: number
    reviewCount: number
    address: string
    image: string
    hasVideo: boolean
}

export function BusinessCard({
    id,
    name,
    category,
    rating,
    reviewCount,
    address,
    image,
    hasVideo,
}: BusinessCardProps) {
    return (
        <Link href={`/business/${id}`}>
            <Card className="h-full overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50">
                <div className="relative aspect-video bg-muted overflow-hidden">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                    <Badge className="absolute top-3 left-3 bg-background/90 text-foreground backdrop-blur-sm shadow-sm hover:bg-background/100">
                        {category}
                    </Badge>

                    {hasVideo && (
                        <div className="absolute center-absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-primary/90 text-primary-foreground rounded-full p-3 shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                                <Play className="h-6 w-6 fill-current" />
                            </div>
                        </div>
                    )}
                </div>

                <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                                {name}
                            </h3>
                            <div className="flex items-center text-sm text-muted-foreground">
                                <MapPin className="h-3 w-3 mr-1" />
                                {address}
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="flex items-center bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded text-xs font-bold">
                                {rating} <Star className="h-3 w-3 ml-1 fill-current" />
                            </div>
                            <span className="text-xs text-muted-foreground mt-1">{reviewCount} reviews</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
