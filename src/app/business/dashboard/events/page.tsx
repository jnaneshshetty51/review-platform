"use client"

import Link from "next/link"
import { Plus, MoreHorizontal, Calendar, MapPin, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const EVENTS = [
    {
        id: 1,
        title: "Latte Art Workshop",
        date: "Sat, Oct 12 • 2:00 PM",
        location: "Main Lounge",
        price: "$45",
        sold: "12/20",
        status: "Upcoming"
    },
    {
        id: 2,
        title: "Live Jazz Night",
        date: "Fri, Oct 18 • 8:00 PM",
        location: "Rooftop",
        price: "$15",
        sold: "45/50",
        status: "Upcoming"
    },
    {
        id: 3,
        title: "Coffee Tasting 101",
        date: "Sat, Sep 28 • 10:00 AM",
        location: "Cupping Room",
        price: "$30",
        sold: "15/15",
        status: "Completed"
    }
]

export default function EventsManagerPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Manage Events</h1>
                    <p className="text-muted-foreground">Create and track your ticketed events.</p>
                </div>
                <Link href="/business/dashboard/events/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Create Event
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Events</CardTitle>
                    <CardDescription>
                        Upcoming and past events hosted by you.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Event</TableHead>
                                <TableHead>Date & Time</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Tickets Sold</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {EVENTS.map((event) => (
                                <TableRow key={event.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex flex-col">
                                            <span className="font-bold">{event.title}</span>
                                            <span className="text-xs text-muted-foreground flex items-center mt-1">
                                                <MapPin className="h-3 w-3 mr-1" /> {event.location}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center text-sm">
                                            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                                            {event.date}
                                        </div>
                                    </TableCell>
                                    <TableCell>{event.price}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Users className="h-4 w-4 text-muted-foreground" />
                                            {event.sold}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={event.status === "Upcoming" ? "default" : "secondary"}>
                                            {event.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit Event</DropdownMenuItem>
                                                <DropdownMenuItem>View Guest List</DropdownMenuItem>
                                                <DropdownMenuItem>Cancel Event</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
