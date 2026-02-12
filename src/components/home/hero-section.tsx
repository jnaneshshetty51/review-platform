"use client"

import { useState } from "react"
import { Search, MapPin, ChevronDown, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function HeroSection() {
    const [city, setCity] = useState("Bangalore")

    return (
        <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center">
            {/* Cinematic Video Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4" type="video/mp4" />
                    {/* Fallback image if video fails to load or on mobile data saver */}
                    <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" alt="City nightlife" className="w-full h-full object-cover" />
                </video>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <div className="animate-in fade-in zoom-in duration-1000 slide-in-from-bottom-10">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium mb-6 border border-white/20">
                        <Rocket className="h-4 w-4 text-yellow-400" />
                        <span>Over 100+ Verified Places Added This Week</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
                        Discover Verified <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                            Places & Events
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                        Explore the best cafes, restaurants, and events in your city.
                        Read genuine reviews, book tickets, and earn rewards.
                    </p>

                    {/* Smart Search Bar */}
                    <div className="bg-white p-2 rounded-2xl shadow-2xl max-w-3xl mx-auto flex flex-col md:flex-row gap-2">
                        <div className="relative flex-shrink-0 md:w-48">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="w-full justify-between h-12 text-base font-normal px-4 hover:bg-gray-50 rounded-xl">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <MapPin className="h-4 w-4 text-primary" />
                                            <span className="text-foreground font-medium">{city}</span>
                                        </div>
                                        <ChevronDown className="h-4 w-4 opacity-50" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-48" align="start">
                                    <DropdownMenuItem onClick={() => setCity("Bangalore")}>Bangalore</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setCity("Manipal")}>Manipal</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setCity("Udupi")}>Udupi</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setCity("Mumbai")}>Mumbai (Coming Soon)</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <div className="hidden md:block absolute right-0 top-3 bottom-3 w-[1px] bg-gray-200" />
                        </div>

                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                className="h-12 w-full pl-12 border-0 shadow-none focus-visible:ring-0 text-base"
                                placeholder="Search for cafes, events, or categories..."
                            />
                        </div>

                        <Button size="lg" className="h-12 px-8 rounded-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                            Search
                        </Button>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 delay-300 duration-1000">
                        <Link href="/discover">
                            <Button variant="outline" size="lg" className="rounded-full border-white/30 bg-white/10 text-white hover:bg-white hover:text-black backdrop-blur-sm transition-all h-12 px-8">
                                Explore Places
                            </Button>
                        </Link>
                        <Link href="/for-business">
                            <Button size="lg" className="rounded-full bg-white text-black hover:bg-gray-100 h-12 px-8 font-bold">
                                List Your Business
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
                <ChevronDown className="h-8 w-8" />
            </div>

            {/* Overlay Gradient at bottom for smooth transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
        </section>
    )
}
