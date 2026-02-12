"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Camera, Image as ImageIcon } from "lucide-react"

import { ReviewStepProps, ReviewSchema } from "./types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const Step2Schema = ReviewSchema.pick({
    title: true,
    content: true,
})

type Step2Data = z.infer<typeof Step2Schema>

export function ReviewContentStep({ data, updateData, onNext, onBack }: ReviewStepProps) {
    const { register, handleSubmit, formState: { errors } } = useForm<Step2Data>({
        resolver: zodResolver(Step2Schema),
        defaultValues: {
            title: data.title || "",
            content: data.content || "",
        }
    })

    const onSubmit = (formData: Step2Data) => {
        updateData(formData)
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Share more details</h2>
                <p className="text-muted-foreground">Describe your experience to help others.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="title">Title (Optional)</Label>
                    <Input id="title" {...register("title")} placeholder="What's the headline?" />
                    {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="content">Review</Label>
                    <Textarea
                        id="content"
                        {...register("content")}
                        placeholder="The food was amazing, especially the..."
                        className="min-h-[150px]"
                    />
                    {errors.content && <p className="text-sm text-destructive">{errors.content.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label>Add Photos/Video</Label>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="border-2 border-dashed rounded-lg h-32 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer">
                            <Camera className="h-8 w-8 mb-2" />
                            <span className="text-xs">Take Photo</span>
                        </div>
                        <div className="border-2 border-dashed rounded-lg h-32 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer">
                            <ImageIcon className="h-8 w-8 mb-2" />
                            <span className="text-xs">Upload from Gallery</span>
                        </div>
                    </div>
                </div>

                <div className="pt-4 flex gap-4">
                    <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                        Back
                    </Button>
                    <Button type="submit" className="flex-[2] font-bold shadow-lg">
                        Next: Verify & Earn
                    </Button>
                </div>
            </form>
        </div>
    )
}
