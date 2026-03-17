"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Check } from "lucide-react"
import { createBusiness } from "@/server/actions/business"

import { Progress } from "@/components/ui/progress"
// Import steps
import { OnboardingBasicInfo } from "./step-1-basic-info"
import { OnboardingVerification } from "./step-2-verification"
import { OnboardingMedia } from "./step-3-media"
import { OnboardingPlanStep } from "./step-4-plans"
import { OnboardingReviewStep } from "./step-5-review"

import { BusinessOnboardingData } from "./types"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function BusinessOnboardingWizard() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [data, setData] = useState<Partial<BusinessOnboardingData>>({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const totalSteps = 5
    const progress = (step / totalSteps) * 100

    const updateData = (newData: Partial<BusinessOnboardingData>) => {
        setData((prev) => ({ ...prev, ...newData }))
    }

    const nextStep = () => setStep((s) => s + 1)
    const prevStep = () => setStep((s) => s - 1)

    const handleSubmit = async () => {
        setIsSubmitting(true)

        try {
            const result = await createBusiness(data)

            if (result.error) {
                // Handle error - could show toast or error message
                console.error("Business creation error:", result.error)
                setIsSubmitting(false)
                return
            }

            // Success!
            setIsSubmitting(false)
            setIsSuccess(true)
        } catch (error) {
            console.error("Unexpected error:", error)
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="max-w-md mx-auto text-center space-y-6 animate-in zoom-in duration-500 py-10">
                <div className="mx-auto bg-green-100 rounded-full h-24 w-24 flex items-center justify-center">
                    <Check className="h-12 w-12 text-green-600" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold">Application Submitted!</h2>
                    <p className="text-muted-foreground">
                        Thanks for listing <strong>{data.businessName}</strong>.
                    </p>
                </div>

                <div className="bg-card border rounded-xl p-6 shadow-sm text-left space-y-4">
                    <div>
                        <h3 className="font-bold flex items-center gap-2">
                            <span className="bg-primary text-primary-foreground text-xs rounded px-2 py-0.5">Next Step</span>
                            Sales Verification
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                            Our sales team will contact you within 24 hours to verify your details and schedule your <strong>Professional Video Shoot</strong>.
                        </p>
                    </div>
                </div>

                <div className="pt-4">
                    <Button onClick={() => router.push('/dashboard')} className="w-full font-bold shadow-lg">
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8 space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Step {step} of {totalSteps}</span>
                    <span>{Math.round(progress)}% Completed</span>
                </div>
                <Progress value={progress} className="h-2" />
            </div>

            <Card className="border-none shadow-xl bg-card">
                <CardContent className="p-6 md:p-8">
                    {step === 1 && (
                        <OnboardingBasicInfo data={data} updateData={updateData} onNext={nextStep} />
                    )}
                    {step === 2 && (
                        <OnboardingVerification data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
                    )}
                    {step === 3 && (
                        <OnboardingMedia data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
                    )}
                    {step === 4 && (
                        <OnboardingPlanStep data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
                    )}
                    {step === 5 && (
                        <OnboardingReviewStep
                            data={data}
                            onBack={prevStep}
                            onSubmit={handleSubmit}
                            isSubmitting={isSubmitting}
                        />
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
