"use client"

import { UploadCloud, CheckCircle, ShieldCheck } from "lucide-react"

import { ReviewStepProps } from "./types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function ReviewBillStep({ onNext, onBack }: ReviewStepProps) {

    // For demo, we simulate upload and verification
    const handleUpload = () => {
        // In real app: uploads to API, waits for OCR/Verification
        // Here we just proceed to success
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Verify your visit</h2>
                <p className="text-muted-foreground">Upload your bill to earn <span className="text-primary font-bold">50 Points</span>!</p>
            </div>

            <Card className="border-dashed border-2 bg-blue-50/50 dark:bg-blue-950/10 border-blue-200 dark:border-blue-900">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-6">
                    <div className="h-24 w-24 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center relative">
                        <ShieldCheck className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                        <div className="absolute bottom-0 right-0 bg-white dark:bg-black rounded-full p-1 shadow-md">
                            <CheckCircle className="h-6 w-6 text-green-500 fill-white" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Upload Bill / Receipt</h3>
                        <p className="text-sm text-muted-foreground mt-1 max-w-[20rem] mx-auto">
                            Please ensure the business name, date, and amount are visible.
                        </p>
                    </div>

                    <Button onClick={handleUpload} size="lg" className="w-full max-w-xs font-bold shadow-xl btn-gradient hover:scale-105 transition-transform">
                        <UploadCloud className="h-5 w-5 mr-2" /> Upload & Submit
                    </Button>

                    <Button variant="ghost" size="sm" onClick={() => onNext()} className="text-muted-foreground text-xs">
                        Skip verification (No points)
                    </Button>
                </CardContent>
            </Card>

            <div className="bg-muted/50 p-4 rounded-lg text-sm text-center">
                <p>🔒 Your receipt is analyzed securely for verification only.</p>
            </div>

            <div className="pt-2">
                <Button type="button" variant="outline" onClick={onBack} className="w-full">
                    Back to Edit Review
                </Button>
            </div>
        </div>
    )
}
