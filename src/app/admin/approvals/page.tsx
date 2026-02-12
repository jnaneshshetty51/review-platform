"use client"

import { useState } from "react"
import { Check, X, MoreHorizontal, FileText, ExternalLink } from "lucide-react"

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
import { useToast } from "@/components/ui/use-toast"

const PENDING_BUSINESSES = [
    {
        id: 1,
        name: "The Coffee Club",
        category: "Cafe",
        email: "contact@coffeeclub.com",
        plan: "Premium",
        submitted: "2 hours ago",
        status: "Pending",
        document: "Business_License.pdf"
    },
    {
        id: 2,
        name: "Urban Eats",
        category: "Restaurant",
        email: "manager@urbaneats.com",
        plan: "Marketing",
        submitted: "5 hours ago",
        status: "Pending",
        document: "Tax_Reg.pdf"
    },
    {
        id: 3,
        name: "Sunset Hotel",
        category: "Hotel",
        email: "info@sunsethotel.com",
        plan: "Free",
        submitted: "1 day ago",
        status: "Pending",
        document: "Reg_Cert.pdf"
    }
]

export default function ApprovalsPage() {
    const { toast } = useToast()
    const [businesses, setBusinesses] = useState(PENDING_BUSINESSES)

    const handleApprove = (id: number, name: string) => {
        setBusinesses(businesses.filter(b => b.id !== id))
        toast({
            title: "Business Approved",
            description: `${name} is now verified and live on the platform.`,
        })
    }

    const handleReject = (id: number, name: string) => {
        setBusinesses(businesses.filter(b => b.id !== id))
        toast({
            title: "Business Rejected",
            description: `${name} has been notified.`,
            variant: "destructive"
        })
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Business Approvals</h1>
                <p className="text-muted-foreground">Verify and approve new business applications.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Pending Applications</CardTitle>
                    <CardDescription>
                        These businesses have submitted their details and verification documents.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Business Name</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Document</TableHead>
                                <TableHead>Submitted</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {businesses.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                        No pending approvals.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                businesses.map((business) => (
                                    <TableRow key={business.id}>
                                        <TableCell className="font-medium">
                                            <div className="flex flex-col">
                                                <span>{business.name}</span>
                                                <span className="text-xs text-muted-foreground">{business.category}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{business.plan}</Badge>
                                        </TableCell>
                                        <TableCell>{business.email}</TableCell>
                                        <TableCell>
                                            <Button variant="ghost" size="sm" className="h-auto p-0 text-blue-500 flex items-center gap-1">
                                                <FileText className="h-3 w-3" />
                                                {business.document}
                                            </Button>
                                        </TableCell>
                                        <TableCell>{business.submitted}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-8 w-8 p-0 text-green-600 border-green-200 hover:bg-green-50 hover:text-green-700"
                                                    onClick={() => handleApprove(business.id, business.name)}
                                                >
                                                    <Check className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-8 w-8 p-0 text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                                                    onClick={() => handleReject(business.id, business.name)}
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
