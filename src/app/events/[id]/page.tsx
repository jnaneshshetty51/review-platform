import { getEventById } from "@/server/actions/event"
import { TicketPurchaseForm } from "@/components/events/ticket-purchase-form"
import { EventCard } from "@/components/events/event-card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building2, Users } from "lucide-react"
import { format } from "date-fns"
import { notFound } from "next/navigation"
import Link from "next/link"

export default async function EventDetailPage({ params }: { params: { id: string } }) {
    const result = await getEventById(params.id)

    if (!result.success || !result.event) {
        notFound()
    }

    const event = result.event
    const ticketsSold = event.tickets.length

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Event Image */}
                        <div className="relative h-96 rounded-lg overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
                            {event.imageUrl ? (
                                <img
                                    src={event.imageUrl}
                                    alt={event.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Calendar className="h-32 w-32 text-primary/40" />
                                </div>
                            )}
                        </div>

                        {/* Event Details */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                {event.business.verified && (
                                    <Badge variant="default">Verified Business</Badge>
                                )}
                            </div>
                            <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
                            <p className="text-lg text-muted-foreground mb-6">{event.description}</p>

                            <div className="space-y-3 bg-card p-6 rounded-lg border">
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Date & Time</p>
                                        <p className="text-sm text-muted-foreground">
                                            {format(new Date(event.date), "EEEE, MMMM dd, yyyy 'at' h:mm a")}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Building2 className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Hosted by</p>
                                        <Link
                                            href={`/businesses/${event.business.id}`}
                                            className="text-sm text-primary hover:underline"
                                        >
                                            {event.business.name}
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <MapPin className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Location</p>
                                        <p className="text-sm text-muted-foreground">{event.business.city}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Users className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Attendance</p>
                                        <p className="text-sm text-muted-foreground">
                                            {ticketsSold} ticket{ticketsSold !== 1 ? 's' : ''} sold
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Other Events from Business */}
                        {event.business.events && event.business.events.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold mb-4">More from {event.business.name}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {event.business.events.map((relatedEvent: any) => (
                                        <EventCard key={relatedEvent.id} event={{
                                            ...relatedEvent,
                                            business: event.business,
                                            tickets: []
                                        }} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            <TicketPurchaseForm
                                eventId={event.id}
                                eventTitle={event.title}
                                price={event.price}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
