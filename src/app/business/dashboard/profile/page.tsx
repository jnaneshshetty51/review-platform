"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Save, Loader2, MapPin, Globe, Phone, ImageIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BusinessOnboardingSchema } from "@/components/onboarding/types"
import { useToast } from "@/components/ui/use-toast"

// Reuse schema but maybe make some fields optional if needed, or keep strict
const ProfileSchema = BusinessOnboardingSchema.pick({
    businessName: true,
    category: true,
    description: true,
    address: true,
    phone: true,
    website: true,
})

type ProfileData = z.infer<typeof ProfileSchema>

export default function BusinessProfilePage() {
    const [isSaving, setIsSaving] = useState(false)
    const { toast } = useToast()

    const { register, handleSubmit, formState: { errors } } = useForm<ProfileData>({
        resolver: zodResolver(ProfileSchema),
        defaultValues: {
            businessName: "The Artisan Coffee House",
            category: "Cafe",
            description: "We serve the best artisanal coffee in the city, sourced directly from fair-trade farms.",
            address: "123 Main St, Tech City",
            phone: "+1 (555) 123-4567",
            website: "https://artisancoffee.com",
        }
    })

    const onSubmit = async (data: ProfileData) => {
        setIsSaving(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSaving(false)

        toast({
            title: "Profile Updated",
            description: "Your business details have been saved successfully.",
        })
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Edit Profile</h1>
                    <p className="text-muted-foreground">Update your business information seen by customers.</p>
                </div>
                <Button onClick={handleSubmit(onSubmit)} disabled={isSaving}>
                    {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Save Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Visuals Column */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">Profile Image</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4">
                            <Avatar className="h-32 w-32">
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <Button variant="outline" size="sm" className="w-full">
                                <ImageIcon className="mr-2 h-4 w-4" /> Change Logo
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">Cover Image</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                                <ImageIcon className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <Button variant="outline" size="sm" className="w-full">
                                Change Cover
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Form Column */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Basic Details</CardTitle>
                            <CardDescription>Core information about your business.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="businessName">Business Name</Label>
                                    <Input id="businessName" {...register("businessName")} />
                                    {errors.businessName && <p className="text-sm text-destructive">{errors.businessName.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Input id="category" {...register("category")} />
                                    {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea id="description" {...register("description")} className="h-32" />
                                {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                            <CardDescription>How customers can reach you.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="address">Address</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input id="address" className="pl-9" {...register("address")} />
                                </div>
                                {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input id="phone" className="pl-9" {...register("phone")} />
                                    </div>
                                    {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="website">Website</Label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input id="website" className="pl-9" {...register("website")} />
                                    </div>
                                    {errors.website && <p className="text-sm text-destructive">{errors.website.message}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
