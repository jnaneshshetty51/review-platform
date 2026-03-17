"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Upload, Video } from "lucide-react"

import { OnboardingStepProps } from "./types"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { ImageUpload } from "@/components/shared/image-upload"
import { useToast } from "@/hooks/use-toast"

export function OnboardingMedia({ data, updateData, onNext, onBack }: OnboardingStepProps) {
    const [logoUrl, setLogoUrl] = useState<string>(data.logo || "")
    const [coverUrl, setCoverUrl] = useState<string>(data.coverImage || "")
    const { toast } = useToast()

    const handleNext = () => {
        updateData({
            logo: logoUrl,
            coverImage: coverUrl,
        })
        onNext()
    }

    const handleError = (error: string) => {
        toast({
            title: "Upload Error",
            description: error,
            variant: "destructive",
        })
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Add visual appeal</h2>
                <p className="text-muted-foreground">Upload images to make your business stand out.</p>
            </div>

            <div className="space-y-6">
                <div className="space-y-2">
                    <Label>Business Logo</Label>
                    <ImageUpload
                        onUploadComplete={setLogoUrl}
                        onUploadError={handleError}
                        maxSizeMB={5}
                        value={logoUrl}
                    />
                    <p className="text-xs text-muted-foreground">
                        Recommended: Square image, at least 200x200px
                    </p>
                </div>

                <div className="space-y-2">
                    <Label>Cover Image</Label>
                    <ImageUpload
                        onUploadComplete={setCoverUrl}
                        onUploadError={handleError}
                        maxSizeMB={10}
                        value={coverUrl}
                    />
                    <p className="text-xs text-muted-foreground">
                        Recommended: Wide image, at least 1200x400px
                    </p>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg p-4">
                    <div className="flex gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0">
                            <Video className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-semibold text-sm">Professional Video Coming Soon!</h3>
                            <p className="text-xs text-muted-foreground">
                                After verification, our team will schedule a professional video shoot for your business.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pt-4 flex gap-3">
                <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                    Back
                </Button>
                <Button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 font-bold shadow-lg"
                >
                    Continue to Plans
                </Button>
            </div>
        </div>
    )
}
