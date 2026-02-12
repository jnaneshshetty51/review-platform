"use client"

import { QRCodeSVG } from "qrcode.react"
import Link from "next/link"
import { CheckCircle2, Download, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

export function BookingConfirmationStep() {
    const ticketId = `TKT-${Math.random().toString(36).substr(2, 8).toUpperCase()}`

    return (
        <div className="text-center space-y-8 animate-in zoom-in duration-500 py-4">
            <div className="flex justify-center">
                <div className="rounded-full bg-green-100 p-4">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
            </div>

            <div className="space-y-2">
                <h2 className="text-3xl font-bold">Booking Confirmed!</h2>
                <p className="text-muted-foreground">See you at the event.</p>
            </div>

            <div className="bg-white p-6 rounded-xl border shadow-sm mx-auto max-w-xs relative overflow-hidden group">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4">
                    <QRCodeSVG value={ticketId} size={160} className="mx-auto" />
                </div>
                <div className="font-mono text-xl font-bold tracking-widest text-center">{ticketId}</div>
                <p className="text-xs text-muted-foreground mt-2">Show this QR code at the entrance</p>

                {/* Decorative "Hole Punch" circles */}
                <div className="absolute top-1/2 -left-3 h-6 w-6 bg-background rounded-full" />
                <div className="absolute top-1/2 -right-3 h-6 w-6 bg-background rounded-full" />
            </div>

            <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" /> Download Ticket
                </Button>
                <Link href="/dashboard" passHref>
                    <Button className="w-full">
                        <Home className="h-4 w-4 mr-2" /> Go to Dashboard
                    </Button>
                </Link>
            </div>
        </div>
    )
}
