"use client"

import { useState, useEffect } from "react"
import { getAllEvents } from "@/server/actions/event"
import { EventCard } from "@/components/events/event-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Search } from "lucide-react"

export default function EventsPage() {
    const [events, setEvents] = useState<any[]>([])
    const [search, setSearch] = useState("")
    const [priceFilter, setPriceFilter] = useState<string>("all")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadEvents()
    }, [search, priceFilter])

    const loadEvents = async () => {
        setLoading(true)

        const filters: any = {}
        if (search) filters.search = search

        if (priceFilter === "free") {
            filters.maxPrice = 0
        } else if (priceFilter === "under25") {
            filters.maxPrice = 25
        } else if (priceFilter === "under50") {
            filters.maxPrice = 50
        }
        // "all" value means no price filter

        const result = await getAllEvents(filters)
        if (result.success) {
            setEvents(result.events || [])
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">Upcoming Events</h1>
                    <p className="text-muted-foreground">Discover and book tickets for amazing events</p>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search events..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Select value={priceFilter} onValueChange={setPriceFilter}>
                        <SelectTrigger className="w-full md:w-64">
                            <SelectValue placeholder="All prices" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All prices</SelectItem>
                            <SelectItem value="free">Free</SelectItem>
                            <SelectItem value="under25">Under $25</SelectItem>
                            <SelectItem value="under50">Under $50</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Events Grid */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Loading events...</p>
                    </div>
                ) : events.length === 0 ? (
                    <div className="text-center py-12">
                        <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No events found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
