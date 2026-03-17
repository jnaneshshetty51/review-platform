"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { TicketSchema } from "@/lib/schemas"
import { purchaseTicket } from "@/server/actions/ticket"
import { z } from "zod"
import { Ticket } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"

type TicketFormData = z.infer<typeof TicketSchema>

interface TicketPurchaseDialogProps {
    eventId: string
    eventTitle: string
    price: number
}

export function TicketPurchaseDialog({ eventId, eventTitle, price }: TicketPurchaseDialogProps) {
    const [open, setOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { toast } = useToast()

    const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<TicketFormData>({
        resolver: zodResolver(TicketSchema),
        defaultValues: {
            eventId: eventId,
            quantity: 1,
        }
    })

    const quantity = watch("quantity")
    const totalPrice = (quantity || 1) * price

    const onSubmit = async (data: TicketFormData) => {
        setIsSubmitting(true)

        try {
            const result = await purchaseTicket(data)

            if (result.error) {
                toast({
                    title: "Error",
                    description: result.error,
                    variant: "destructive",
                })
                setIsSubmitting(false)
                return
            }

            toast({
                title: "Success!",
                description: `Purchased ${data.quantity} ticket(s) and earned ${data.quantity * 10} points!`,
            })

            reset()
            setIsSubmitting(false)
            setOpen(false)
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to purchase ticket",
                variant: "destructive",
            })
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-full">
                    <Ticket className="mr-2 h-4 w-4" />
                    Buy Tickets
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{eventTitle}</DialogTitle>
                    <DialogDescription>
                        Purchase tickets for this event
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="quantity">Number of Tickets</Label>
                        <Input
                            id="quantity"
                            type="number"
                            min="1"
                            {...register("quantity")}
                        />
                        {errors.quantity && <p className="text-sm text-destructive">{errors.quantity.message}</p>}
                    </div>

                    <div className="bg-muted p-4 rounded-lg space-y-2">
                        <div className="flex justify-between">
                            <span>Price per ticket:</span>
                            <span className="font-semibold">${price.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Quantity:</span>
                            <span className="font-semibold">{quantity || 1}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-2">
                            <span>Total:</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="text-sm text-muted-foreground text-center pt-2">
                            🎁 Earn {(quantity || 1) * 10} reward points!
                        </div>
                    </div>

                    <input type="hidden" {...register("eventId")} />

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Processing..." : `Purchase for $${totalPrice.toFixed(2)}`}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}
