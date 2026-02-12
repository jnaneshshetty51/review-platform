"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { OnboardingStepProps, BusinessOnboardingSchema } from "./types"

// Extract just the part of the schema we need for this step
const Step1Schema = BusinessOnboardingSchema.pick({
    businessName: true,
    category: true,
    description: true,
    address: true,
    phone: true,
    website: true,
})

type Step1Data = z.infer<typeof Step1Schema>

export function OnboardingBasicInfo({ data, updateData, onNext }: OnboardingStepProps) {
    const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<Step1Data>({
        resolver: zodResolver(Step1Schema),
        defaultValues: {
            businessName: data.businessName || "",
            category: data.category || "",
            description: data.description || "",
            address: data.address || "",
            phone: data.phone || "",
            website: data.website || "",
        }
    })

    const onSubmit = (formData: Step1Data) => {
        updateData(formData)
        onNext()
    }

    // Watch category to update select value manually if needed, 
    // but Shadcn Select needs manual handling
    const categoryValue = watch("category")

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Tell us about your business</h2>
                <p className="text-muted-foreground">Start with the basics so customers can find you.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input id="businessName" {...register("businessName")} placeholder="e.g. The Artisan Coffee House" />
                    {errors.businessName && <p className="text-sm text-destructive">{errors.businessName.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select onValueChange={(val) => setValue("category", val)} defaultValue={categoryValue}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Restaurant">Restaurant</SelectItem>
                                <SelectItem value="Cafe">Cafe</SelectItem>
                                <SelectItem value="Hotel">Hotel</SelectItem>
                                <SelectItem value="Shopping">Shopping</SelectItem>
                                <SelectItem value="Services">Services</SelectItem>
                                <SelectItem value="Nightlife">Nightlife</SelectItem>
                                <SelectItem value="Health">Health & Wellness</SelectItem>
                                <SelectItem value="Attractions">Attractions</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" {...register("phone")} placeholder="+1 (555) 000-0000" />
                        {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" {...register("address")} placeholder="Full street address" />
                    {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                        id="description"
                        {...register("description")}
                        placeholder="Describe what makes your business special..."
                        className="min-h-[120px]"
                    />
                    {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input id="website" {...register("website")} placeholder="https://yourbusiness.com" />
                    {errors.website && <p className="text-sm text-destructive">{errors.website.message}</p>}
                </div>

                <div className="pt-4 flex justify-end">
                    <Button type="submit" size="lg" className="w-full md:w-auto px-8 font-bold shadow-lg bg-primary hover:bg-primary/90">
                        Continue to Verification
                    </Button>
                </div>
            </form>
        </div>
    )
}
