"use client"

import { useState, useEffect } from "react"
import { getAllEvents, deleteEvent } from "@/server/actions/admin"
import { AdminTable } from "@/components/admin/admin-table"
import { useToast } from "@/hooks/use-toast"
import { format } from "date-fns"

type Event = {
    id: string
    title: string
    description: string
    date: Date
    price: number
    createdAt: Date
    business: { id: string; name: string }
    tickets: { id: string }[]
}

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([])
    const [loading, setLoading] = useState(true)
    const { toast } = useToast()

    const loadEvents = async () => {
        setLoading(true)
        const result = await getAllEvents()

        if (result.success && result.events) {
            setEvents(result.events as Event[])
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to load events",
                variant: "destructive"
            })
        }
        setLoading(false)
    }

    useEffect(() => {
        loadEvents()
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this event?")) return

        const result = await deleteEvent(id)

        if (result.success) {
            toast({
                title: "Success",
                description: "Event deleted successfully"
            })
            loadEvents()
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to delete event",
                variant: "destructive"
            })
        }
    }

    const columns = [
        {
            header: "Event",
            accessor: (event: Event) => (
                <div>
                    <div className="font-medium">{event.title}</div>
                    <div className="text-sm text-muted-foreground truncate max-w-xs">
                        {event.description}
                    </div>
                </div>
            )
        },
        {
            header: "Business",
            accessor: (event: Event) => event.business.name
        },
        {
            header: "Date",
            accessor: (event: Event) => format(new Date(event.date), "MMM dd, yyyy")
        },
        {
            header: "Price",
            accessor: (event: Event) => `$${event.price.toFixed(2)}`
        },
        {
            header: "Tickets Sold",
            accessor: (event: Event) => event.tickets.length
        },
        {
            header: "Revenue",
            accessor: (event: Event) => `$${(event.price * event.tickets.length).toFixed(2)}`
        }
    ]

    const actions = [
        {
            label: "Delete",
            onClick: (event: Event) => handleDelete(event.id),
            variant: "destructive" as const
        }
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Events</h1>
                <p className="text-muted-foreground">Manage platform events</p>
            </div>

            {loading ? (
                <div className="text-center py-12">Loading...</div>
            ) : (
                <AdminTable
                    data={events}
                    columns={columns}
                    actions={actions}
                    emptyMessage="No events found"
                />
            )}
        </div>
    )
}
