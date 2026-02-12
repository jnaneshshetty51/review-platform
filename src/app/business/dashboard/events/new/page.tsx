"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Loader2, Save, Image as ImageIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"

const EventSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),
    description: z.string().min(20, "Description must be at least 20 characters"),
    date: z.string().min(1, "Date is required"),
    time: z.string().min(1, "Time is required"),
    location: z.string().min(3, "Location is required"),
    price: z.coerce.number().min(0),
    capacity: z.coerce.number().min(1),
})

type EventData = z.infer<typeof EventSchema>

export default function CreateEventPage() {
    const router = useRouter()
    const { toast } = useToast()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<EventData>({
        resolver: zodResolver(EventSchema),
        defaultValues: {
            price: 0,
            capacity: 50,
        }
    })

    const onSubmit = async (data: EventData) => {
        setIsSubmitting(true)
        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)

        toast({
            title: "Event Published!",
            description: `${data.title} is now live and accepting bookings.`,
        })

        router.push("/business/dashboard/events")
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Create Event</h1>
                <p className="text-muted-foreground">Host an event and sell tickets directly.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Event Details</CardTitle>
                                <CardDescription>Basic information about your event.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Event Title</Label>
                                    <Input id="title" {...register("title")} placeholder="e.g. Summer Jazz Night" />
                                    {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        {...register("description")}
                                        placeholder="What can guests expect?"
                                        className="h-32"
                                    />
                                    {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Date & Location</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="date">Date</Label>
                                        <Input type="date" id="date" {...register("date")} />
                                        {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="time">Time</Label>
                                        <Input type="time" id="time" {...register("time")} />
                                        {errors.time && <p className="text-sm text-destructive">{errors.time.message}</p>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input id="location" {...register("location")} placeholder="e.g. Main Hall or 123 Event St" />
                                    {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Tickets</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="price">Ticket Price ($)</Label>
                                    <Input type="number" id="price" {...register("price")} min="0" step="0.01" />
                                    <p className="text-xs text-muted-foreground">Set to 0 for free events.</p>
                                    {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="capacity">Total Capacity</Label>
                                    <Input type="number" id="capacity" {...register("capacity")} min="1" />
                                    {errors.capacity && <p className="text-sm text-destructive">{errors.capacity.message}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Banner Image</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="aspect-video bg-muted rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors border-2 border-dashed border-muted-foreground/20">
                                    <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
                                    <span className="text-xs text-muted-foreground">Upload 1920x1080</span>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex flex-col gap-3">
                            <Button type="submit" disabled={isSubmitting} size="lg" className="w-full font-bold shadow-lg">
                                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                Publish Event
                            </Button>
                            <Button variant="outline" type="button" asChild className="w-full">
                                <Link href="/business/dashboard/events">Cancel</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
