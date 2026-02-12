"use client"

import Link from "next/link"
import { Plus, MoreHorizontal, Calendar, Tag } from "lucide-react"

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

const OFFERS = [
    {
        id: 1,
        title: "20% Off All Drinks",
        discount: "20%",
        pointsCost: 500,
        validUntil: "2024-12-31",
        status: "Active",
        redemptions: 45
    },
    {
        id: 2,
        title: "Free Pastry with Coffee",
        discount: "100% (Item)",
        pointsCost: 300,
        validUntil: "2024-11-30",
        status: "Active",
        redemptions: 12
    },
    {
        id: 3,
        title: "Half Price Lunch",
        discount: "50%",
        pointsCost: 1000,
        validUntil: "2024-10-01",
        status: "Expired",
        redemptions: 89
    }
]

export default function OffersPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Offers & Rewards</h1>
                    <p className="text-muted-foreground">Manage the deals your customers can redeem with points.</p>
                </div>
                <Link href="/business/dashboard/offers/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Create Offer
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Active Offers</CardTitle>
                    <CardDescription>
                        Deals currently visible on your profile and the Rewards Center.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Offer Title</TableHead>
                                <TableHead>Discount</TableHead>
                                <TableHead>Points Cost</TableHead>
                                <TableHead>Validity</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Redemptions</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {OFFERS.map((offer) => (
                                <TableRow key={offer.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <Tag className="h-4 w-4 text-primary" />
                                            {offer.title}
                                        </div>
                                    </TableCell>
                                    <TableCell>{offer.discount}</TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="font-mono">
                                            {offer.pointsCost} pts
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center text-muted-foreground text-sm">
                                            <Calendar className="mr-2 h-3 w-3" />
                                            {offer.validUntil}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={offer.status === "Active" ? "default" : "secondary"}>
                                            {offer.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{offer.redemptions}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit Offer</DropdownMenuItem>
                                                <DropdownMenuItem>View Analytics</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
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
