"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Calendar, Loader2, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import Link from "next/link"

const OfferSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    discountCode: z.string().optional(),
    pointsCost: z.coerce.number().min(100, "Minimum 100 points"),
    validUntil: z.string().min(1, "Date is required"),
})

type OfferData = z.infer<typeof OfferSchema>

export default function CreateOfferPage() {
    const router = useRouter()
    const { toast } = useToast()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<OfferData>({
        resolver: zodResolver(OfferSchema),
        defaultValues: {
            pointsCost: 500,
        }
    })

    const onSubmit = async (data: OfferData) => {
        setIsSubmitting(true)
        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)

        toast({
            title: "Offer Created!",
            description: `${data.title} is now active for ${data.pointsCost} points.`,
        })

        router.push("/business/dashboard/offers")
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold">Create New Offer</h1>
                <p className="text-muted-foreground">Set up a reward for your loyal customers.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Card>
                    <CardHeader>
                        <CardTitle>Offer Details</CardTitle>
                        <CardDescription>Define what the customer gets and how much it costs.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Offer Title</Label>
                            <Input id="title" {...register("title")} placeholder="e.g. 20% Off Your Next Visit" />
                            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                {...register("description")}
                                placeholder="Terms and conditions, what's included, etc."
                            />
                            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="pointsCost">Points Cost</Label>
                                <Input type="number" id="pointsCost" {...register("pointsCost")} />
                                <p className="text-xs text-muted-foreground">How many points to redeem?</p>
                                {errors.pointsCost && <p className="text-sm text-destructive">{errors.pointsCost.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="validUntil">Valid Until</Label>
                                <Input type="date" id="validUntil" {...register("validUntil")} />
                                {errors.validUntil && <p className="text-sm text-destructive">{errors.validUntil.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="discountCode">Discount Code (Optional)</Label>
                            <Input id="discountCode" {...register("discountCode")} placeholder="e.g. LOYAL20" />
                            <p className="text-xs text-muted-foreground">Code shown to customer after redemption.</p>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Button variant="ghost" type="button" asChild>
                            <Link href="/business/dashboard/offers">Cancel</Link>
                        </Button>
                        <Button type="submit" disabled={isSubmitting} className="font-bold">
                            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                            Publish Offer
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    )
}
