"use server"

import { EventSchema } from "@/lib/schemas"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { USE_MOCK_DATA } from "@/lib/mock-config"
import { mockEvents, mockBusinesses, mockTickets, getMockEventById, getMockEventsForBusiness, getMockBusinessById } from "@/lib/mock-data"

export async function createEvent(data: any) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    const validatedFields = EventSchema.safeParse(data)

    if (!validatedFields.success) {
        return { error: "Invalid fields", zError: validatedFields.error.flatten() }
    }

    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        return { success: true, eventId: `evt-mock-${Date.now()}` }
    }

    // REAL API MODE
    try {
        // Verify the user owns the business
        const business = await prisma.business.findUnique({
            where: { id: validatedFields.data.businessId }
        })

        if (!business || business.ownerId !== session.user.id) {
            return { error: "Not authorized to create events for this business" }
        }

        const event = await prisma.event.create({
            data: validatedFields.data
        })

        revalidatePath(`/business/${validatedFields.data.businessId}`)
        revalidatePath('/events')
        return { success: true, eventId: event.id }
    } catch (error) {
        console.error("Failed to create event:", error)
        return { error: "Failed to create event" }
    }
}

export async function getAllEvents(filters?: {
    search?: string
    category?: string
    minPrice?: number
    maxPrice?: number
    startDate?: Date
    endDate?: Date
}) {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        let filteredEvents = [...mockEvents]

        // Filter by search
        if (filters?.search) {
            const searchLower = filters.search.toLowerCase()
            filteredEvents = filteredEvents.filter(e =>
                e.title.toLowerCase().includes(searchLower) ||
                e.description.toLowerCase().includes(searchLower)
            )
        }

        // Filter by price
        if (filters?.minPrice !== undefined) {
            filteredEvents = filteredEvents.filter(e => e.price >= filters.minPrice!)
        }
        if (filters?.maxPrice !== undefined) {
            filteredEvents = filteredEvents.filter(e => e.price <= filters.maxPrice!)
        }

        // Filter by date
        const now = new Date()
        filteredEvents = filteredEvents.filter(e => e.date >= now)

        if (filters?.startDate) {
            filteredEvents = filteredEvents.filter(e => e.date >= filters.startDate!)
        }
        if (filters?.endDate) {
            filteredEvents = filteredEvents.filter(e => e.date <= filters.endDate!)
        }

        // Add business details and ticket count
        const eventsWithDetails = filteredEvents.map(event => {
            const business = getMockBusinessById(event.businessId)
            const tickets = mockTickets.filter(t => t.eventId === event.id)
            return {
                ...event,
                business: business ? {
                    id: business.id,
                    name: business.name,
                    city: business.city,
                    verified: business.verified
                } : null,
                tickets: tickets.map(t => ({ id: t.id }))
            }
        })

        return { success: true, events: eventsWithDetails }
    }

    // REAL API MODE
    try {
        const where: any = {
            date: { gte: new Date() } // Only future events
        }

        if (filters?.search) {
            where.OR = [
                { title: { contains: filters.search, mode: 'insensitive' } },
                { description: { contains: filters.search, mode: 'insensitive' } }
            ]
        }

        if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
            where.price = {}
            if (filters.minPrice !== undefined) {
                where.price.gte = filters.minPrice
            }
            if (filters.maxPrice !== undefined) {
                where.price.lte = filters.maxPrice
            }
        }

        if (filters?.startDate) {
            where.date = { ...where.date, gte: filters.startDate }
        }

        if (filters?.endDate) {
            where.date = { ...where.date, lte: filters.endDate }
        }

        const events = await prisma.event.findMany({
            where,
            include: {
                business: {
                    select: {
                        id: true,
                        name: true,
                        city: true,
                        verified: true
                    }
                },
                tickets: {
                    select: { id: true }
                }
            },
            orderBy: { date: 'asc' }
        })

        return { success: true, events }
    } catch (error) {
        console.error("Failed to fetch events:", error)
        return { error: "Failed to fetch events" }
    }
}

export async function getEventById(id: string) {
    // MOCK DATA MODE
    if (USE_MOCK_DATA) {
        const event = getMockEventById(id)
        if (!event) {
            return { error: "Event not found" }
        }

        const business = getMockBusinessById(event.businessId)
        const relatedEvents = getMockEventsForBusiness(event.businessId)
            .filter(e => e.id !== id && e.date >= new Date())
            .slice(0, 3)
        const tickets = mockTickets.filter(t => t.eventId === event.id)

        return {
            success: true,
            event: {
                ...event,
                business: business ? {
                    ...business,
                    events: relatedEvents
                } : null,
                tickets: tickets.map(t => ({ id: t.id }))
            }
        }
    }

    // REAL API MODE
    try {
        const event = await prisma.event.findUnique({
            where: { id },
            include: {
                business: {
                    include: {
                        events: {
                            where: {
                                id: { not: id },
                                date: { gte: new Date() }
                            },
                            take: 3,
                            orderBy: { date: 'asc' }
                        }
                    }
                },
                tickets: {
                    select: { id: true }
                }
            }
        })

        if (!event) {
            return { error: "Event not found" }
        }

        return { success: true, event }
    } catch (error) {
        console.error("Failed to fetch event:", error)
        return { error: "Failed to fetch event" }
    }
}

export async function getBusinessEvents(businessId: string) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        // Verify ownership
        const business = await prisma.business.findUnique({
            where: { id: businessId }
        })

        if (!business || business.ownerId !== session.user.id) {
            return { error: "Not authorized" }
        }

        const events = await prisma.event.findMany({
            where: { businessId },
            include: {
                tickets: {
                    select: { id: true }
                }
            },
            orderBy: { date: 'desc' }
        })

        return { success: true, events }
    } catch (error) {
        console.error("Failed to fetch business events:", error)
        return { error: "Failed to fetch business events" }
    }
}

export async function updateEvent(id: string, data: any) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        // Verify ownership
        const event = await prisma.event.findUnique({
            where: { id },
            include: { business: true }
        })

        if (!event || event.business.ownerId !== session.user.id) {
            return { error: "Not authorized" }
        }

        const updatedEvent = await prisma.event.update({
            where: { id },
            data
        })

        revalidatePath(`/events/${id}`)
        revalidatePath('/events')
        return { success: true, event: updatedEvent }
    } catch (error) {
        console.error("Failed to update event:", error)
        return { error: "Failed to update event" }
    }
}

export async function deleteEvent(id: string) {
    const session = await auth()
    if (!session?.user?.id) {
        return { error: "Not authenticated" }
    }

    try {
        // Verify ownership
        const event = await prisma.event.findUnique({
            where: { id },
            include: { business: true }
        })

        if (!event || event.business.ownerId !== session.user.id) {
            return { error: "Not authorized" }
        }

        await prisma.event.delete({
            where: { id }
        })

        revalidatePath('/events')
        revalidatePath(`/business/${event.businessId}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to delete event:", error)
        return { error: "Failed to delete event" }
    }
}

export async function listEvents(businessId: string) {
    try {
        const events = await prisma.event.findMany({
            where: { businessId },
            orderBy: { date: 'asc' }
        })
        return { events }
    } catch (error) {
        return { error: "Failed to fetch events" }
    }
}
