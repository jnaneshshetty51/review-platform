"use client"

import { useState } from "react"
import { UploadCloud, CheckCircle, ShieldCheck } from "lucide-react"

import { ReviewStepProps } from "./types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileUpload } from "@/components/shared/file-upload"
import { useToast } from "@/hooks/use-toast"

export function ReviewBillStep({ onNext, onBack, isSubmitting }: ReviewStepProps & { isSubmitting?: boolean }) {
    const [billUrl, setBillUrl] = useState<string>("")
    const { toast } = useToast()

    const handleUploadComplete = (url: string) => {
        setBillUrl(url)
    }

    const handleError = (error: string) => {
        toast({
            title: "Upload Error",
            description: error,
            variant: "destructive",
        })
    }

    const handleSubmit = () => {
        // Call onNext which triggers the review submission
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Verify your visit</h2>
                <p className="text-muted-foreground">Upload your bill to earn <span className="text-primary font-bold">50 Points</span>!</p>
            </div>

            <Card className="border-dashed border-2 bg-blue-50/50 dark:bg-blue-950/10 border-blue-200 dark:border-blue-900">
                <CardContent className="p-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                <ShieldCheck className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h3 className="font-bold">Upload Bill / Receipt</h3>
                                <p className="text-sm text-muted-foreground">
                                    Ensure the business name, date, and amount are visible.
                                </p>
                            </div>
                        </div>

                        <FileUpload
                            onUploadComplete={handleUploadComplete}
                            onUploadError={handleError}
                            maxSizeMB={10}
                            value={billUrl}
                        />
                    </div>
                </CardContent>
            </Card>

            <div className="bg-muted/50 p-4 rounded-lg text-sm text-center">
                <p>🔒 Your receipt is analyzed securely for verification only.</p>
            </div>

            <div className="space-y-3">
                <Button
                    onClick={handleSubmit}
                    className="w-full font-bold shadow-xl"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                </Button>

                <Button
                    type="button"
                    variant="outline"
                    onClick={onBack}
                    className="w-full"
                    disabled={isSubmitting}
                >
                    Back to Edit Review
                </Button>
            </div>
        </div>
    )
}
