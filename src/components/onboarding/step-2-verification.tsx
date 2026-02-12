"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { UploadCloud, FileText, CheckCircle } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { OnboardingStepProps, BusinessOnboardingSchema } from "./types"

const Step2Schema = BusinessOnboardingSchema.pick({
    registrationNumber: true,
    verificationDocument: true,
})

type Step2Data = z.infer<typeof Step2Schema>

export function OnboardingVerification({ data, updateData, onNext, onBack }: OnboardingStepProps) {
    const { register, handleSubmit, formState: { errors } } = useForm<Step2Data>({
        resolver: zodResolver(Step2Schema),
        defaultValues: {
            registrationNumber: data.registrationNumber || "",
        }
    })

    const onSubmit = (formData: Step2Data) => {
        updateData(formData)
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Verify your business</h2>
                <p className="text-muted-foreground">Upload documents to earn the "Verified" badge and build trust.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="space-y-4">
                    <Label htmlFor="registrationNumber">Business Registration Number (Optional)</Label>
                    <Input id="registrationNumber" {...register("registrationNumber")} placeholder="e.g. 123-456-789" />
                </div>

                <div className="space-y-4">
                    <Label>Upload Verification Document</Label>
                    <Card className="border-dashed border-2 bg-muted/30 hover:bg-muted/50 transition-colors">
                        <CardContent className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                            <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                                <UploadCloud className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <p className="font-semibold text-lg">Click to upload or drag and drop</p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Business License, Utility Bill, or Tax Document (PDF, JPG)
                                </p>
                            </div>
                            <Button type="button" variant="secondary" size="sm">Select File</Button>
                        </CardContent>
                    </Card>
                    <div className="flex gap-4 text-sm text-muted-foreground bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0" />
                        <p>Verified businesses get 3x more visibility and can reply to reviews.</p>
                    </div>
                </div>

                <div className="pt-4 flex justify-between gap-4">
                    <Button type="button" variant="outline" onClick={onBack}>
                        Back
                    </Button>
                    <Button type="submit" size="lg" className="flex-1 md:flex-none md:w-auto px-8 font-bold shadow-lg">
                        Continue to Media
                    </Button>
                </div>
            </form>
        </div>
    )
}
