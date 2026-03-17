import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Calendar, Users, Pencil, Trash2 } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"

export default async function BusinessEventsPage() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/auth/signin")
    }

    // Get user's businesses
    const businesses = await prisma.business.findMany({
        where: { ownerId: session.user.id },
        include: {
            events: {
                include: {
                    tickets: {
                        select: { id: true }
                    }
                },
                orderBy: { date: 'desc' }
            }
        }
    })

    const allEvents = businesses.flatMap(b => b.events.map(e => ({ ...e, business: b })))

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">My Events</h1>
                        <p className="text-muted-foreground">Manage your business events</p>
                    </div>
                    <Button asChild>
                        <Link href="/dashboard/business/events/new">
                            <Plus className="h-4 w-4 mr-2" />
                            Create Event
                        </Link>
                    </Button>
                </div>

                {allEvents.length === 0 ? (
                    <Card>
                        <CardContent className="text-center py-12">
                            <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                            <p className="text-muted-foreground mb-4">No events yet</p>
                            <Button asChild>
                                <Link href="/dashboard/business/events/new">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Create Your First Event
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {allEvents.map((event: any) => {
                            const isPast = new Date(event.date) < new Date()
                            const ticketsSold = event.tickets.length

                            return (
                                <Card key={event.id}>
                                    <CardContent className="p-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className="text-xl font-bold">{event.title}</h3>
                                                    {isPast && <Badge variant="secondary">Past</Badge>}
                                                </div>
                                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                                    {event.description}
                                                </p>

                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                                        <span>{format(new Date(event.date), "MMM dd, yyyy")}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Users className="h-4 w-4 text-muted-foreground" />
                                                        <span>{ticketsSold} tickets sold</span>
                                                    </div>
                                                    <div className="text-sm">
                                                        <span className="font-semibold">${event.price}</span> per ticket
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex gap-2 ml-4">
                                                <Button variant="outline" size="icon" asChild>
                                                    <Link href={`/events/${event.id}`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="outline" size="icon" className="text-destructive">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}
