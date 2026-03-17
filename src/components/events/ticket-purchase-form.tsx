"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { purchaseTicket } from "@/server/actions/ticket"
import { useToast } from "@/hooks/use-toast"
import { Minus, Plus, Ticket, Trophy } from "lucide-react"
import { useRouter } from "next/navigation"

interface TicketPurchaseFormProps {
    eventId: string
    eventTitle: string
    price: number
}

export function TicketPurchaseForm({ eventId, eventTitle, price }: TicketPurchaseFormProps) {
    const [quantity, setQuantity] = useState(1)
    const [loading, setLoading] = useState(false)
    const { toast } = useToast()
    const router = useRouter()

    const total = price * quantity
    const pointsEarned = quantity * 10

    const handlePurchase = async () => {
        setLoading(true)

        try {
            const result = await purchaseTicket({ eventId, quantity })

            if (result.error) {
                toast({
                    title: "Error",
                    description: result.error,
                    variant: "destructive"
                })
            } else {
                toast({
                    title: "Success!",
                    description: `You've purchased ${quantity} ticket${quantity !== 1 ? 's' : ''} and earned ${pointsEarned} points!`
                })
                router.push("/dashboard/tickets")
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to purchase tickets",
                variant: "destructive"
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Ticket className="h-5 w-5" />
                    Purchase Tickets
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>Quantity</Label>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            disabled={loading || quantity <= 1}
                        >
                            <Minus className="h-4 w-4" />
                        </Button>
                        <Input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                            className="text-center"
                            min={1}
                            disabled={loading}
                        />
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setQuantity(quantity + 1)}
                            disabled={loading}
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span>Price per ticket:</span>
                        <span className="font-semibold">${price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Quantity:</span>
                        <span className="font-semibold">{quantity}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-primary">${total}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm bg-yellow-50 dark:bg-yellow-950/20 p-2 rounded">
                        <span className="flex items-center gap-1">
                            <Trophy className="h-4 w-4 text-yellow-600" />
                            Points earned:
                        </span>
                        <span className="font-bold text-yellow-700 dark:text-yellow-500">
                            +{pointsEarned}
                        </span>
                    </div>
                </div>

                <Button
                    onClick={handlePurchase}
                    className="w-full"
                    size="lg"
                    disabled={loading}
                >
                    {loading ? "Processing..." : `Purchase ${quantity} Ticket${quantity !== 1 ? 's' : ''}`}
                </Button>
            </CardContent>
        </Card>
    )
}
