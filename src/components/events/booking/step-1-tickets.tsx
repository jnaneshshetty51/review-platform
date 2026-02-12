"use client"

import { useState } from "react"
import { Minus, Plus, Ticket } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookingStepProps } from "./types"

const TICKET_TYPES = [
    { id: "Standard", name: "General Admission", price: 25, description: "Entry to the event area." },
    { id: "VIP", name: "VIP Access", price: 60, description: "Front row access + 1 free drink." },
    { id: "Early Bird", name: "Early Bird", price: 15, description: "Limited availability." },
]

export function TicketSelectionStep({ data, updateData, onNext }: BookingStepProps) {
    const [quantities, setQuantities] = useState<Record<string, number>>(
        data.tickets?.reduce((acc, t) => ({ ...acc, [t.type]: t.quantity }), {}) || {}
    )

    const updateQuantity = (type: string, delta: number) => {
        setQuantities(prev => {
            const current = prev[type] || 0
            const next = Math.max(0, current + delta)
            return { ...prev, [type]: next }
        })
    }

    const selectedTickets = Object.entries(quantities)
        .filter(([_, q]) => q > 0)
        .map(([type, quantity]) => {
            const ticketType = TICKET_TYPES.find(t => t.id === type)!
            return { type: type as any, quantity, price: ticketType.price }
        })

    const total = selectedTickets.reduce((acc, t) => acc + (t.price * t.quantity), 0)

    const handleNext = () => {
        updateData({ tickets: selectedTickets })
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Select Tickets</h2>
                <p className="text-muted-foreground">Choose your experience.</p>
            </div>

            <div className="space-y-4">
                {TICKET_TYPES.map((ticket) => (
                    <Card key={ticket.id} className="overflow-hidden">
                        <CardContent className="p-4 flex justify-between items-center">
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold">{ticket.name}</h3>
                                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">${ticket.price}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">{ticket.description}</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <Button
                                    size="icon"
                                    variant="outline"
                                    className="h-8 w-8 rounded-full"
                                    onClick={() => updateQuantity(ticket.id, -1)}
                                    disabled={!quantities[ticket.id]}
                                >
                                    <Minus className="h-3 w-3" />
                                </Button>
                                <span className="w-4 text-center font-bold">{quantities[ticket.id] || 0}</span>
                                <Button
                                    size="icon"
                                    variant="outline"
                                    className="h-8 w-8 rounded-full"
                                    onClick={() => updateQuantity(ticket.id, 1)}
                                >
                                    <Plus className="h-3 w-3" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="pt-4 border-t flex justify-between items-center">
                <div>
                    <div className="text-sm text-muted-foreground">Total</div>
                    <div className="text-2xl font-bold">${total}</div>
                </div>
                <Button onClick={handleNext} disabled={total === 0} size="lg" className="font-bold shadow-lg">
                    Checkout <Ticket className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
