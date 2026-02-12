"use client"

import { useState } from "react"
import { ReviewRateStep } from "./step-1-rate"
import { ReviewContentStep } from "./step-2-content"
import { ReviewBillStep } from "./step-3-bill"
import { ReviewSuccessStep } from "./step-4-success"
import { ReviewData } from "./types"

import { Progress } from "@/components/ui/progress"

export function ReviewWizard() {
    const [step, setStep] = useState(1)
    const [data, setData] = useState<Partial<ReviewData>>({})

    const totalSteps = 3 // Steps 1, 2, 3 (4 is success state)
    const progress = (step / totalSteps) * 100

    const updateData = (newData: Partial<ReviewData>) => {
        setData((prev) => ({ ...prev, ...newData }))
    }

    const nextStep = () => setStep((s) => s + 1)
    const prevStep = () => setStep((s) => s - 1)

    if (step === 4) {
        return <ReviewSuccessStep />
    }

    return (
        <div className="max-w-xl mx-auto">
            <div className="mb-6">
                <Progress value={progress} className="h-2" />
                <div className="text-xs text-muted-foreground mt-2 text-right">Step {step} of 3</div>
            </div>

            <div className="bg-card border rounded-xl shadow-lg p-6 md:p-8">
                {step === 1 && (
                    <ReviewRateStep data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
                )}
                {step === 2 && (
                    <ReviewContentStep data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
                )}
                {step === 3 && (
                    <ReviewBillStep data={data} updateData={updateData} onNext={nextStep} onBack={prevStep} />
                )}
            </div>
        </div>
    )
}
