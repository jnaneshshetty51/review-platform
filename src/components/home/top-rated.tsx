"use client"

import { useState } from "react"
import { Star, MapPin, Coffee, Utensils, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const TOP_CAFES = [
    { id: 1, name: "Third Wave Coffee", rating: 4.9, reviews: 320, image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop", location: "Koramangala" },
    { id: 2, name: "Araku Coffee", rating: 4.8, reviews: 210, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400&auto=format&fit=crop", location: "Indiranagar" },
    { id: 3, name: "Blue Tokai", rating: 4.7, reviews: 180, image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=400&auto=format&fit=crop", location: "Whitefield" },
]

const MOST_REVIEWED = [
    { id: 4, name: "Truffles", rating: 4.6, reviews: 1540, image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=400&auto=format&fit=crop", location: "St. Marks Road" },
    { id: 5, name: "Toit", rating: 4.8, reviews: 1200, image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=400&auto=format&fit=crop", location: "Indiranagar" },
    { id: 6, name: "Meghana Foods", rating: 4.5, reviews: 980, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=400&auto=format&fit=crop", location: "Koramangala" },
]

const TRENDING = [
    { id: 7, name: "Roxie", rating: 4.7, reviews: 150, image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?q=80&w=400&auto=format&fit=crop", location: "Sarjapur Road" },
    { id: 8, name: "Ironhill", rating: 4.6, reviews: 220, image: "https://images.unsplash.com/photo-1538488881038-e252a119ace7?q=80&w=400&auto=format&fit=crop", location: "Marathahalli" },
    { id: 9, name: "Byg Brewski", rating: 4.8, reviews: 310, image: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=400&auto=format&fit=crop", location: "Hennur" },
]

export default function TopRated() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">Popular This Week</h2>

                <Tabs defaultValue="cafes" className="w-full">
                    <TabsList className="mb-8 w-full justify-start bg-transparent p-0 border-b rounded-none h-auto">
                        <TabsTrigger value="cafes" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-6 py-3 text-lg">
                            <Coffee className="h-4 w-4 mr-2" /> Top Cafes
                        </TabsTrigger>
                        <TabsTrigger value="reviewed" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-6 py-3 text-lg">
                            <Utensils className="h-4 w-4 mr-2" /> Most Reviewed
                        </TabsTrigger>
                        <TabsTrigger value="trending" className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none rounded-none px-6 py-3 text-lg">
                            <Zap className="h-4 w-4 mr-2" /> Trending Now
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="cafes" className="mt-0">
                        <PlaceGrid places={TOP_CAFES} />
                    </TabsContent>
                    <TabsContent value="reviewed" className="mt-0">
                        <PlaceGrid places={MOST_REVIEWED} />
                    </TabsContent>
                    <TabsContent value="trending" className="mt-0">
                        <PlaceGrid places={TRENDING} />
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    )
}

function PlaceGrid({ places }: { places: any[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {places.map((place) => (
                <Card key={place.id} className="overflow-hidden hover:shadow-lg transition-shadow border-0 bg-muted/30">
                    <div className="relative h-48">
                        <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-bold flex items-center">
                            <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 mr-1" />
                            {place.rating} ({place.reviews})
                        </div>
                    </div>
                    <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{place.name}</h3>
                        <div className="flex items-center text-muted-foreground text-sm">
                            <MapPin className="h-3 w-3 mr-1" />
                            {place.location}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
