"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { EventSchema } from "@/lib/schemas"
import { createEvent } from "@/server/actions/event"
import { z } from "zod"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

type EventFormData = z.infer<typeof EventSchema>

interface EventFormProps {
    businessId: string
    onSuccess?: () => void
}

export function EventForm({ businessId, onSuccess }: EventFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { toast } = useToast()

    const { register, handleSubmit, formState: { errors }, reset } = useForm<EventFormData>({
        resolver: zodResolver(EventSchema),
        defaultValues: {
            businessId: businessId,
        }
    })

    const onSubmit = async (data: EventFormData) => {
        setIsSubmitting(true)

        try {
            const result = await createEvent(data)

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
                description: "Event created successfully",
            })

            reset()
            setIsSubmitting(false)
            onSuccess?.()
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to create event",
                variant: "destructive",
            })
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="title">Event Title</Label>
                <Input
                    id="title"
                    {...register("title")}
                    placeholder="e.g. Live Music Night"
                />
                {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    {...register("description")}
                    placeholder="Describe your event..."
                    className="min-h-[100px]"
                />
                {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="date">Date & Time</Label>
                    <Input
                        id="date"
                        type="datetime-local"
                        {...register("date")}
                    />
                    {errors.date && <p className="text-sm text-destructive">{errors.date.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="price">Ticket Price</Label>
                    <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        {...register("price")}
                        placeholder="0.00"
                    />
                    {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
                </div>
            </div>

            <input type="hidden" {...register("businessId")} />

            <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Creating..." : "Create Event"}
            </Button>
        </form>
    )
}
