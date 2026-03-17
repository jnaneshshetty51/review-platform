"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Building2, Download } from "lucide-react"
import { format } from "date-fns"
import QRCode from "react-qr-code"

interface TicketCardProps {
    ticket: {
        id: string
        createdAt: Date
        event: {
            id: string
            title: string
            date: Date
            price: number
            business: {
                name: string
                city: string
            }
        }
    }
}

export function TicketCard({ ticket }: TicketCardProps) {
    const isPastEvent = new Date(ticket.event.date) < new Date()

    const handleDownload = () => {
        // In a real app, this would generate a PDF or image
        const svg = document.getElementById(`qr-${ticket.id}`)
        if (svg) {
            const svgData = new XMLSerializer().serializeToString(svg)
            const canvas = document.createElement("canvas")
            const ctx = canvas.getContext("2d")
            const img = new Image()
            img.onload = () => {
                canvas.width = img.width
                canvas.height = img.height
                ctx?.drawImage(img, 0, 0)
                const pngFile = canvas.toDataURL("image/png")
                const downloadLink = document.createElement("a")
                downloadLink.download = `ticket-${ticket.id}.png`
                downloadLink.href = pngFile
                downloadLink.click()
            }
            img.src = "data:image/svg+xml;base64," + btoa(svgData)
        }
    }

    return (
        <Card className={isPastEvent ? "opacity-60" : ""}>
            <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                    {/* QR Code */}
                    <div className="flex-shrink-0">
                        <div className="bg-white p-4 rounded-lg">
                            <QRCode
                                id={`qr-${ticket.id}`}
                                value={ticket.id}
                                size={150}
                            />
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            className="w-full mt-2"
                            onClick={handleDownload}
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                        </Button>
                    </div>

                    {/* Ticket Details */}
                    <div className="flex-1 space-y-3">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-xl font-bold">{ticket.event.title}</h3>
                                {isPastEvent && <Badge variant="secondary">Past Event</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">Ticket ID: {ticket.id}</p>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span>{format(new Date(ticket.event.date), "MMM dd, yyyy 'at' h:mm a")}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Building2 className="h-4 w-4 text-muted-foreground" />
                                <span>{ticket.event.business.name}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{ticket.event.business.city}</span>
                            </div>
                        </div>

                        <div className="pt-3 border-t">
                            <p className="text-xs text-muted-foreground">
                                Purchased on {format(new Date(ticket.createdAt), "MMM dd, yyyy")}
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
