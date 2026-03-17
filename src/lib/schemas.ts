import { z } from "zod"

export const RegisterSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Please enter a valid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
})

export const BusinessSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    description: z.string().min(10, { message: "Description must be at least 10 characters" }),
    category: z.string().min(2, { message: "Category is required" }),
    address: z.string().min(5, { message: "Address is required" }),
    city: z.string().min(2, { message: "City is required" }),
    images: z.array(z.string().url()).optional(),
    videoUrl: z.string().url().optional().or(z.literal("")),
})

// UI-compatible schema that accepts businessName and maps to name
export const BusinessUISchema = z.object({
    businessName: z.string().min(2, { message: "Business name is required" }),
    description: z.string().min(10, { message: "Description must be at least 10 characters" }),
    category: z.string().min(2, { message: "Category is required" }),
    address: z.string().min(5, { message: "Address is required" }),
    city: z.string().min(2, { message: "City is required" }).optional(),
    phone: z.string().min(10, { message: "Valid phone number required" }).optional(),
    website: z.string().url().optional().or(z.literal("")),
    videoUrl: z.string().url().optional().or(z.literal("")),
    images: z.array(z.string().url()).optional(),
})

export const ReviewSchema = z.object({
    rating: z.coerce.number().min(1).max(5),
    comment: z.string().min(5, { message: "Comment must be at least 5 characters" }).optional().or(z.literal("")),
    businessId: z.string(),
    billUrl: z.string().url().optional().or(z.literal("")),
})

// UI-compatible schema with additional fields
export const ReviewUISchema = z.object({
    rating: z.number().min(1, "Please select at least 1 star").max(5),
    tags: z.array(z.string()).min(1, "Select at least one tag").optional(),
    title: z.string().min(3, "Title must be at least 3 characters").optional(),
    content: z.string().min(10, "Review must be at least 10 characters"),
    billUrl: z.string().url().optional().or(z.literal("")),
    businessId: z.string(),
})

export const EventSchema = z.object({
    title: z.string().min(2, { message: "Title must be at least 2 characters" }),
    description: z.string().min(10, { message: "Description must be at least 10 characters" }),
    date: z.coerce.date(),
    price: z.coerce.number().min(0),
    businessId: z.string(),
})

export const TicketSchema = z.object({
    eventId: z.string(),
    quantity: z.coerce.number().min(1).default(1),
})
