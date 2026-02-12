"use client"

import { useState } from "react"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Calendar, Clock, MapPin, Share2, Ticket, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookingWizard } from "@/components/events/booking/booking-wizard"
import { Card } from "@/components/ui/card"

// Mock Data
const getEvent = (id: string) => {
    return {
        id,
        title: "Summer Music Festival 2026",
        category: "Music",
        date: "Sat, Aug 15",
        time: "4:00 PM - 11:00 PM",
        location: "Central Park Grand Lawn",
        price: "$25",
        description: "Join us for the biggest music event of the summer! Featuring top artists from around the globe, local food vendors, and art installations. This is an all-ages event.",
        image: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=1200&auto=format&fit=crop",
        organizer: {
            name: "City Events Co.",
            avatar: "https://i.pravatar.cc/150?u=cityevents"
        },
        attendees: 1250,
    }
}

export default function EventDetailsPage({ params }: { params: { id: string } }) {
    const [isBookingOpen, setIsBookingOpen] = useState(false)
    const event = getEvent(params.id)

    if (!event) return notFound()

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <div className="relative h-[60vh] w-full bg-black">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover opacity-80"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-10">
                    <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90">{event.category}</Badge>
                    <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight text-white">{event.title}</h1>
                    <div className="flex flex-wrap gap-6 text-white/90 font-medium">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" /> {event.date}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="h-5 w-5 text-primary" /> {event.time}
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-primary" /> {event.location}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-4">About Event</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {event.description}
                            </p>
                        </div>

                        <div className="flex items-center justify-between p-6 bg-muted/30 rounded-xl border">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={event.organizer.avatar} />
                                    <AvatarFallback>OR</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-sm text-muted-foreground">Organized by</p>
                                    <p className="font-bold">{event.organizer.name}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-2 text-muted-foreground mb-1 justify-end">
                                    <Users className="h-4 w-4" /> {event.attendees} attending
                                </div>
                                <div className="flex -space-x-2 justify-end">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-gray-200" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Sticky Booking */}
                    <div>
                        <Card className="sticky top-24 space-y-6 p-6 border shadow-xl bg-card">
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-sm text-muted-foreground">Price</p>
                                    <p className="text-3xl font-bold">{event.price}</p>
                                </div>
                                <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">
                                    Selling Fast
                                </Badge>
                            </div>

                            <Button
                                size="lg"
                                className="w-full font-bold text-lg h-14 shadow-lg btn-gradient animate-pulse hover:animate-none"
                                onClick={() => setIsBookingOpen(true)}
                            >
                                <Ticket className="mr-2 h-5 w-5" /> Book Now
                            </Button>

                            <p className="text-center text-xs text-muted-foreground">
                                Secure payment powered by ReviewFirst.
                            </p>

                            <hr className="my-4" />

                            <Button variant="ghost" className="w-full">
                                <Share2 className="mr-2 h-4 w-4" /> Share Event
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>

            <BookingWizard
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
            />
        </div>
    )
}
