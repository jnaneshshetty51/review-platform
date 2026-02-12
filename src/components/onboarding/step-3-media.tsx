"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Image as ImageIcon, Video, Upload } from "lucide-react"

import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { OnboardingStepProps, BusinessOnboardingSchema } from "./types"

const Step3Schema = BusinessOnboardingSchema.pick({
    logo: true,
    coverImage: true,
    videoHeader: true,
})

type Step3Data = z.infer<typeof Step3Schema>

export function OnboardingMedia({ data, updateData, onNext, onBack }: OnboardingStepProps) {
    const { register, handleSubmit } = useForm<Step3Data>({
        resolver: zodResolver(Step3Schema),
    })

    const onSubmit = (formData: Step3Data) => {
        updateData(formData)
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Showcase your brand</h2>
                <p className="text-muted-foreground">Visuals are the most important part of your profile.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Logo</Label>
                        <Card className="border-dashed h-40 flex items-center justify-center bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
                            <div className="text-center space-y-2">
                                <ImageIcon className="h-8 w-8 mx-auto text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">Upload Logo</span>
                            </div>
                        </Card>
                    </div>

                    <div className="space-y-2">
                        <Label>Cover Image</Label>
                        <Card className="border-dashed h-40 flex items-center justify-center bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
                            <div className="text-center space-y-2">
                                <ImageIcon className="h-8 w-8 mx-auto text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">Upload Cover</span>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex justify-between">
                        <span>Hero Video Header <span className="text-primary font-bold">(Highly Recommended)</span></span>
                        <span className="text-xs text-muted-foreground">MP4, WebM up to 50MB</span>
                    </Label>
                    <Card className="border-dashed border-2 border-primary/20 h-48 flex items-center justify-center bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors relative overflow-hidden group">
                        <div className="text-center space-y-4 relative z-10">
                            <div className="h-12 w-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                                <Video className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold text-primary">Upload Business Video</p>
                                <p className="text-xs text-muted-foreground mt-1">75% of customers prefer video over text</p>
                            </div>
                        </div>

                        {/* Decorative background pattern */}
                        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
                    </Card>
                </div>

                <div className="pt-4 flex justify-between gap-4">
                    <Button type="button" variant="outline" onClick={onBack}>
                        Back
                    </Button>
                    <Button type="submit" size="lg" className="flex-1 md:flex-none md:w-auto px-8 font-bold shadow-lg">
                        Review & Finish
                    </Button>
                </div>
            </form>
        </div>
    )
}
