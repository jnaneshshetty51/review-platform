"use client"

import { useState } from "react"
import { Search, Map as MapIcon, List, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { FilterSidebar } from "@/components/features/filter-sidebar"
import { BusinessMap } from "@/components/features/business-map"
import { BusinessCard } from "@/components/shared/business-card"

// Mock data
const businesses = [
    {
        id: "1",
        name: "The Artisan Coffee House",
        category: "Cafe",
        rating: 4.8,
        reviewCount: 124,
        address: "123 Main St, Downtown",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
        hasVideo: true,
        isVerified: true,
        offer: "10% Off First Visit",
    },
    {
        id: "2",
        name: "Urban Boutique Hotel",
        category: "Hotel",
        rating: 4.5,
        reviewCount: 89,
        address: "456 Park Ave, City Center",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
        hasVideo: true,
        isVerified: true,
    },
    {
        id: "3",
        name: "Green Leaf Grocery",
        category: "Shopping",
        rating: 4.2,
        reviewCount: 56,
        address: "789 Market Rd, Westside",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
        hasVideo: false,
        offer: "Buy 1 Get 1 Free",
    },
    {
        id: "4",
        name: "Skyline Rooftop Bar",
        category: "Nightlife",
        rating: 4.9,
        reviewCount: 210,
        address: "101 Tower Blvd, Uptown",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",
        hasVideo: true,
        isVerified: true,
        offer: "Happy Hour 5-7PM",
    },
    {
        id: "5",
        name: "Tech Fix Services",
        category: "Services",
        rating: 3.8,
        reviewCount: 34,
        address: "202 Tech Park, Suburbs",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop",
        hasVideo: false,
    },
    {
        id: "6",
        name: "Bella Pasta",
        category: "Restaurant",
        rating: 4.6,
        reviewCount: 150,
        address: "303 Italy Ln, Little Italy",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
        hasVideo: true,
        isVerified: true,
        offer: "Free Dessert",
    },
]

export default function DiscoverPage() {
    const [view, setView] = useState<"list" | "map">("list")

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Search Header */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                        placeholder="Search restaurants, hotels, services..."
                        className="pl-10 h-12 text-lg shadow-sm"
                    />
                </div>
                <div className="relative md:w-1/3">
                    <MapIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                        placeholder="Location"
                        className="pl-10 h-12 shadow-sm"
                    />
                </div>
                <Button size="lg" className="h-12 px-8 font-semibold shadow-md btn-gradient">
                    Search
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Filters (Desktop) */}
                <div className="hidden lg:block space-y-6">
                    <div className="sticky top-24">
                        <FilterSidebar />
                    </div>
                </div>

                {/* Mobile Filter Toggle */}
                <div className="lg:hidden flex justify-between items-center mb-4">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" className="flex items-center gap-2">
                                <Filter className="h-4 w-4" /> Filters
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <div className="pt-6">
                                <FilterSidebar />
                            </div>
                        </SheetContent>
                    </Sheet>

                    <Tabs defaultValue="list" onValueChange={(v) => setView(v as "list" | "map")}>
                        <TabsList>
                            <TabsTrigger value="list"><List className="h-4 w-4" /></TabsTrigger>
                            <TabsTrigger value="map"><MapIcon className="h-4 w-4" /></TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                            Discover Local Gems
                        </h1>
                        <div className="hidden lg:block">
                            <Tabs defaultValue="list" onValueChange={(v) => setView(v as "list" | "map")}>
                                <TabsList>
                                    <TabsTrigger value="list" className="flex items-center gap-2"><List className="h-4 w-4" /> List</TabsTrigger>
                                    <TabsTrigger value="map" className="flex items-center gap-2"><MapIcon className="h-4 w-4" /> Map</TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                    </div>

                    <Tabs value={view} className="w-full">
                        <TabsContent value="list" className="mt-0">
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {businesses.map((business) => (
                                    <BusinessCard key={business.id} {...business} />
                                ))}
                            </div>
                        </TabsContent>
                        <TabsContent value="map" className="mt-0 h-[600px]">
                            <BusinessMap />
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    )
}
