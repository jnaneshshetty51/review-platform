"use client"

import { useState } from "react"
import { Search, Calendar as CalendarIcon, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { EventCard } from "@/components/shared/event-card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const events = [
    {
        id: "e1",
        title: "Summer Jazz Festival",
        date: "AUG 15",
        time: "4:00 PM",
        location: "City Park Amphitheatre",
        image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=800&auto=format&fit=crop",
        category: "Music",
        price: "25",
    },
    {
        id: "e2",
        title: "Artisan Food Market",
        date: "AUG 18",
        time: "10:00 AM",
        location: "Downtown Square",
        image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=800&auto=format&fit=crop",
        category: "Food",
        price: "0",
    },
    {
        id: "e3",
        title: "Tech Startup Mixer",
        date: "AUG 20",
        time: "6:30 PM",
        location: "Innovation Hub",
        image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
        category: "Networking",
        price: "15",
    },
    {
        id: "e4",
        title: "Yoga in the Park",
        date: "AUG 22",
        time: "8:00 AM",
        location: "Greenbelt Park",
        image: "https://images.unsplash.com/photo-1599447421405-0c325dfa4de1?q=80&w=800&auto=format&fit=crop",
        category: "Wellness",
        price: "10",
    },
    {
        id: "e5",
        title: "Live Stand-up Comedy",
        date: "AUG 25",
        time: "9:00 PM",
        location: "The Laugh Factory",
        image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=800&auto=format&fit=crop",
        category: "Entertainment",
        price: "30",
    },
    {
        id: "e6",
        title: "Modern Art Exhibition",
        date: "SEP 01",
        time: "10:00 AM",
        location: "City Gallery",
        image: "https://images.unsplash.com/photo-1518998053901-5348d3969105?q=80&w=800&auto=format&fit=crop",
        category: "Art",
        price: "12",
    },
]

export default function EventsPage() {
    const [filter, setFilter] = useState("All")

    const categories = ["All", "Music", "Food", "Art", "Wellness", "Networking", "Entertainment"]

    const filteredEvents = filter === "All"
        ? events
        : events.filter(e => e.category === filter)

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">
                        Upcoming Events
                    </h1>
                    <p className="text-muted-foreground">Discover what's happening in your city</p>
                </div>

                <div className="flex w-full md:w-auto gap-2">
                    <div className="relative flex-grow md:w-64">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input placeholder="Search events..." className="pl-10" />
                    </div>
                    <Button variant="outline"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
                </div>
            </div>

            <div className="mb-8 overflow-x-auto pb-2">
                <Tabs defaultValue="All" onValueChange={setFilter}>
                    <TabsList>
                        {categories.map(cat => (
                            <TabsTrigger key={cat} value={cat}>{cat}</TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredEvents.map(event => (
                    <EventCard key={event.id} {...event} />
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    No events found in this category.
                </div>
            )}
        </div>
    )
}
