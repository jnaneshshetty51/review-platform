import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, DollarSign, Building2 } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"

interface EventCardProps {
    event: {
        id: string
        title: string
        description: string
        date: Date
        price: number
        imageUrl: string | null
        business: {
            id: string
            name: string
            city: string
            verified: boolean
        }
        tickets: { id: string }[]
    }
}

export function EventCard({ event }: EventCardProps) {
    const ticketsSold = event.tickets.length

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 bg-gradient-to-br from-primary/10 to-primary/5">
                {event.imageUrl ? (
                    <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Calendar className="h-16 w-16 text-primary/40" />
                    </div>
                )}
                {event.business.verified && (
                    <Badge className="absolute top-2 right-2" variant="default">
                        Verified
                    </Badge>
                )}
            </div>
            <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 line-clamp-1">{event.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {event.description}
                </p>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{format(new Date(event.date), "MMM dd, yyyy 'at' h:mm a")}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span>{event.business.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{event.business.city}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <DollarSign className="h-5 w-5 text-primary" />
                        <span className="text-2xl font-bold text-primary">{event.price}</span>
                    </div>
                    <Button asChild>
                        <Link href={`/events/${event.id}`}>View Details</Link>
                    </Button>
                </div>

                {ticketsSold > 0 && (
                    <p className="text-xs text-muted-foreground mt-2">
                        {ticketsSold} ticket{ticketsSold !== 1 ? 's' : ''} sold
                    </p>
                )}
            </CardContent>
        </Card>
    )
}
