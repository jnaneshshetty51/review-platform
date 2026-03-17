import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getUserTickets } from "@/server/actions/ticket"
import { TicketCard } from "@/components/events/ticket-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Ticket } from "lucide-react"

export default async function UserTicketsPage() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/auth/signin")
    }

    const result = await getUserTickets()
    const tickets = result.tickets || []

    const now = new Date()
    const upcomingTickets = tickets.filter((t: any) => new Date(t.event.date) >= now)
    const pastTickets = tickets.filter((t: any) => new Date(t.event.date) < now)

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">My Tickets</h1>
                    <p className="text-muted-foreground">View and manage your event tickets</p>
                </div>

                <Tabs defaultValue="upcoming" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="upcoming">
                            Upcoming ({upcomingTickets.length})
                        </TabsTrigger>
                        <TabsTrigger value="past">
                            Past ({pastTickets.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="upcoming" className="mt-6">
                        {upcomingTickets.length === 0 ? (
                            <div className="text-center py-12">
                                <Ticket className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                                <p className="text-muted-foreground">No upcoming tickets</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {upcomingTickets.map((ticket: any) => (
                                    <TicketCard key={ticket.id} ticket={ticket} />
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="past" className="mt-6">
                        {pastTickets.length === 0 ? (
                            <div className="text-center py-12">
                                <Ticket className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                                <p className="text-muted-foreground">No past tickets</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {pastTickets.map((ticket: any) => (
                                    <TicketCard key={ticket.id} ticket={ticket} />
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
