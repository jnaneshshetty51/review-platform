import Link from "next/link"
import { Calendar, MapPin, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const EVENTS = [
    {
        id: 1,
        title: "Summer Jazz Festival 2024",
        date: "Sat, Oct 12 • 6:00 PM",
        venue: "Bangalore Palace Grounds",
        price: "$45",
        image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=800&auto=format&fit=crop",
        category: "Music"
    },
    {
        id: 2,
        title: "Tech Startup Summit",
        date: "Fri, Oct 18 • 9:00 AM",
        venue: "Sheraton Grand",
        price: "$199",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
        category: "Business"
    },
    {
        id: 3,
        title: "Food & Wine Tasting",
        date: "Sun, Oct 20 • 12:00 PM",
        venue: "Ub City",
        price: "$75",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
        category: "Food"
    }
]

export default function UpcomingEvents() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-1 w-10 bg-purple-500 rounded-full" />
                            <span className="text-purple-500 font-bold uppercase tracking-wider text-sm">Happening Soon</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Upcoming Events</h2>
                    </div>
                    <Link href="/events" className="hidden md:block">
                        <Button variant="outline" className="rounded-full">View All Events</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {EVENTS.map((event) => (
                        <div key={event.id} className="group cursor-pointer rounded-2xl overflow-hidden border bg-card hover:shadow-xl transition-all duration-300">
                            <div className="relative aspect-[16/9] overflow-hidden">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 left-3">
                                    <Badge className="bg-white/90 text-foreground backdrop-blur-md shadow-sm pointer-events-none">
                                        {event.category}
                                    </Badge>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center text-sm font-medium text-purple-600 mb-2">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    {event.date}
                                </div>
                                <h3 className="text-xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors">{event.title}</h3>
                                <div className="flex items-center text-muted-foreground text-sm mb-6">
                                    <MapPin className="h-4 w-4 mr-2" />
                                    {event.venue}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t">
                                    <span className="text-lg font-bold">{event.price}</span>
                                    <Button size="sm" className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground">
                                        Book Now
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/events">
                        <Button variant="outline" className="w-full rounded-full">View All Events</Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
