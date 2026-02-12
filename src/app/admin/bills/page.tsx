"use client"

import { useState } from "react"
import { Check, X, ZoomIn, Receipt } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { useToast } from "@/components/ui/use-toast"
import { Badge } from "@/components/ui/badge"

const BILL_UPLOADS = [
    {
        id: 1,
        user: "User 492",
        business: "The Coffee Club",
        amount: "$45.00",
        date: "Oct 12, 2024",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=200",
        status: "Pending"
    },
    {
        id: 2,
        user: "User 103",
        business: "Urban Eats",
        amount: "$128.50",
        date: "Oct 11, 2024",
        image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=200",
        status: "Pending"
    },
    {
        id: 3,
        user: "User 882",
        business: "Sunset Hotel",
        amount: "$320.00",
        date: "Oct 10, 2024",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=200",
        status: "Pending"
    }
]

export default function BillVerificationPage() {
    const { toast } = useToast()
    const [bills, setBills] = useState(BILL_UPLOADS)

    const handleVerify = (id: number, amount: string) => {
        setBills(bills.filter(b => b.id !== id))
        toast({
            title: "Points Awarded",
            description: `Verified bill for ${amount}. Points added to user wallet.`,
        })
    }

    const handleReject = (id: number) => {
        setBills(bills.filter(b => b.id !== id))
        toast({
            title: "Bill Rejected",
            description: "User has been notified to re-upload clear image.",
            variant: "destructive"
        })
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Bill Verification</h1>
                <p className="text-muted-foreground">Validate receipt uploads to award reward points.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bills.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-muted-foreground bg-muted/30 rounded-lg">
                        <Receipt className="h-12 w-12 mx-auto mb-4 opacity-20" />
                        <p>No pending bills to verify.</p>
                    </div>
                ) : (
                    bills.map((bill) => (
                        <Card key={bill.id} className="overflow-hidden">
                            <div className="aspect-[4/3] relative bg-muted group">
                                <img
                                    src={bill.image}
                                    alt="Bill Receipt"
                                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="secondary" size="sm">
                                                <ZoomIn className="mr-2 h-4 w-4" /> View Full
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-2xl">
                                            <img src={bill.image} alt="Full Bill" className="w-full h-full object-contain" />
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg">{bill.amount}</CardTitle>
                                        <CardDescription>{bill.business}</CardDescription>
                                    </div>
                                    <Badge variant="outline">{bill.status}</Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="pb-2 text-sm text-muted-foreground">
                                <p>Uploaded by {bill.user}</p>
                                <p>on {bill.date}</p>
                            </CardContent>
                            <CardFooter className="flex gap-2 pt-2">
                                <Button
                                    variant="outline"
                                    className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                                    onClick={() => handleReject(bill.id)}
                                >
                                    <X className="mr-2 h-4 w-4" /> Reject
                                </Button>
                                <Button
                                    className="flex-1 bg-green-600 hover:bg-green-700"
                                    onClick={() => handleVerify(bill.id, bill.amount)}
                                >
                                    <Check className="mr-2 h-4 w-4" /> Verify
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
