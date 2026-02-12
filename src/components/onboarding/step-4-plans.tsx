"use client"

import { Check, Star, Video, Zap } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { OnboardingStepProps, BusinessOnboardingSchema } from "./types"

const Step4Schema = BusinessOnboardingSchema.pick({
    plan: true,
})

type Step4Data = z.infer<typeof Step4Schema>

const PLANS = [
    {
        id: "Free",
        name: "Basic Listing",
        price: "$0",
        period: "/forever",
        features: ["Standard Profile", "Receive Reviews", "Basic Support"],
        recommended: false,
        icon: Star
    },
    {
        id: "Premium",
        name: "Growth Pack",
        price: "$29",
        period: "/mo",
        features: ["Verified Badge", "Advanced Analytics", "Priority Support", "Reply to Reviews"],
        recommended: true,
        icon: Zap
    },
    {
        id: "Marketing",
        name: "Scale Up",
        price: "$99",
        period: "/mo",
        features: ["Featured Placement", "Video Shoot Included", "Social Media Spotlight", "Dedicated Manager"],
        recommended: false,
        icon: Video
    }
]

export function OnboardingPlanStep({ data, updateData, onNext, onBack }: OnboardingStepProps) {
    const { setValue, watch } = useForm<Step4Data>({
        resolver: zodResolver(Step4Schema),
        defaultValues: {
            plan: data.plan || "Free",
        }
    })

    const selectedPlan = watch("plan")

    const handleSelect = (planId: "Free" | "Premium" | "Marketing") => {
        setValue("plan", planId)
        updateData({ plan: planId })
    }

    const handleContinue = () => {
        updateData({ plan: selectedPlan }) // Ensure state is synced
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold">Choose a Plan</h2>
                <p className="text-muted-foreground">Select the best option to grow your business.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PLANS.map((plan) => (
                    <Card
                        key={plan.id}
                        className={`relative flex flex-col cursor-pointer transition-all duration-300 hover:shadow-xl
              ${selectedPlan === plan.id ? 'border-primary ring-2 ring-primary ring-offset-2' : 'hover:border-primary/50'}
              ${plan.recommended ? 'scale-105 shadow-md z-10 border-primary/50' : 'opacity-90 hover:opacity-100'}
            `}
                        onClick={() => handleSelect(plan.id as any)}
                    >
                        {plan.recommended && (
                            <div className="absolute -top-3 left-0 right-0 flex justify-center">
                                <Badge className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 px-3">Most Popular</Badge>
                            </div>
                        )}

                        <CardHeader className="text-center pb-2">
                            <div className="mx-auto bg-muted rounded-full p-3 mb-2 w-12 h-12 flex items-center justify-center">
                                <plan.icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle>{plan.name}</CardTitle>
                            <div className="flex items-baseline justify-center gap-1 mt-2">
                                <span className="text-3xl font-bold">{plan.price}</span>
                                <span className="text-muted-foreground text-sm">{plan.period}</span>
                            </div>
                        </CardHeader>

                        <CardContent className="flex-1 text-sm space-y-3">
                            {plan.features.map((feature, i) => (
                                <div key={i} className="flex items-start gap-2">
                                    <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </div>
                            ))}
                        </CardContent>

                        <CardFooter>
                            <Button
                                variant={selectedPlan === plan.id ? "default" : "outline"}
                                className={`w-full ${selectedPlan === plan.id ? 'font-bold' : ''}`}
                            >
                                {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <div className="pt-6 flex gap-4">
                <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                    Back
                </Button>
                <Button onClick={handleContinue} className="flex-[2] font-bold shadow-lg btn-gradient">
                    Continue
                </Button>
            </div>
        </div>
    )
}
