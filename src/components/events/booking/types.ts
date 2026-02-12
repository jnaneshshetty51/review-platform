import { z } from "zod"

export const TicketSchema = z.object({
    type: z.enum(["Standard", "VIP", "Early Bird"]),
    quantity: z.number().min(1).max(10),
    price: z.number(),
})

export const BookingSchema = z.object({
    // Step 1: Tickets
    tickets: z.array(TicketSchema).min(1, "Select at least one ticket"),

    // Step 2: Payment (Mock)
    cardName: z.string().min(3, "Name on card is required"),
    cardNumber: z.string().min(16, "Valid card number required"),
    expiry: z.string().min(5, "MM/YY"),
    cvc: z.string().min(3, "CVC"),

    // Step 3: Confirmation (Output only)
})

export type BookingData = z.infer<typeof BookingSchema>

export interface BookingStepProps {
    data: Partial<BookingData>
    updateData: (data: Partial<BookingData>) => void
    onNext: () => void
    onBack: () => void
    totalPrice?: number
}
