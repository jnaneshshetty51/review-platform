"use server"

import { TicketSchema } from "@/lib/schemas"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { USE_MOCK_DATA } from "@/lib/mock-config"
import { mockTickets, getMockEventById, getMockBusinessById } from "@/lib/mock-data"

export async function purchaseTicket(data: any) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    const validatedFields = TicketSchema.safeParse(data)

    if (!validatedFields.success) {
        return { error: "Invalid fields", zError: validatedFields.error.flatten() }
    }

    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        return { success: true }
    }

    // REAL API MODE
    try {
        const { eventId, quantity } = validatedFields.data

        // Create multiple tickets based on quantity
        const tickets = Array.from({ length: quantity }, () => ({
            eventId: eventId,
            userId: session.user.id!,
        }))

        await prisma.ticket.createMany({
            data: tickets
        })

        // Award reward points for ticket purchase
        await prisma.reward.create({
            data: {
                userId: session.user.id!,
                points: quantity * 10, // 10 points per ticket
                source: `Ticket purchase for event ${eventId}`
            }
        })

    } catch (error) {
        console.error("Failed to purchase ticket:", error)
        return { error: "Failed to purchase ticket" }
    }

    revalidatePath('/dashboard')
    return { success: true }
}

export async function getUserTickets() {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const userTickets = mockTickets
            .filter(t => t.userId === session.user.id)
            .map(ticket => {
                const event = getMockEventById(ticket.eventId)
                const business = event ? getMockBusinessById(event.businessId) : null
                return {
                    ...ticket,
                    event: event ? {
                        ...event,
                        business
                    } : null
                }
            })
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

        return { tickets: userTickets }
    }

    // REAL API MODE
    try {
        const tickets = await prisma.ticket.findMany({
            where: { userId: session.user.id },
            include: {
                event: {
                    include: {
                        business: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        })
        return { tickets }
    } catch (error) {
        return { error: "Failed to fetch tickets" }
    }
}
