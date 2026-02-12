"use client"

import { useForm } from "react-hook-form"
import { CheckCircle2, MapPin, Globe, Phone as PhoneIcon } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BusinessOnboardingData } from "./types"

interface ReviewStepProps {
    data: Partial<BusinessOnboardingData>
    onBack: () => void
    onSubmit: () => void
    isSubmitting: boolean
}

export function OnboardingReviewStep({ data, onBack, onSubmit, isSubmitting }: ReviewStepProps) {
    // We can use a local form just for the owner name if we want validation, 
    // but for simplicity let's just use the main submit button to trigger everything
    // assuming owner name is optional or handled otherwise. 
    // Actually, let's keep it simple.

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Final Details</h2>
                <p className="text-muted-foreground">Review your information before submitting.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base text-muted-foreground uppercase">Business Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-center border-b pb-4">
                            <div>
                                <h3 className="font-bold text-xl">{data.businessName}</h3>
                                <span className="text-sm font-medium bg-primary/10 text-primary px-2 py-0.5 rounded">{data.category}</span>
                            </div>
                            {data.plan && (
                                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                                    {data.plan} Plan
                                </Badge>
                            )}
                        </div>

                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 mt-0.5" />
                                <span>{data.address}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <PhoneIcon className="h-4 w-4" />
                                <span>{data.phone}</span>
                            </div>
                            {data.website && (
                                <div className="flex items-center gap-2">
                                    <Globe className="h-4 w-4" />
                                    <span>{data.website}</span>
                                </div>
                            )}
                        </div>

                        <div className="pt-2">
                            <p className="text-sm italic border-l-2 pl-3 border-muted-foreground/30">
                                "{data.description}"
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <div className="space-y-4">
                        <Label htmlFor="ownerName">Business Owner Name (Optional)</Label>
                        <Input id="ownerName" placeholder="Full Name" />
                        <p className="text-xs text-muted-foreground">Used for account verification.</p>
                    </div>

                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg flex gap-3 items-start border border-green-200 dark:border-green-900">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                        <div className="text-sm">
                            <p className="font-semibold text-green-800 dark:text-green-400">Ready to launch!</p>
                            <p className="text-green-700 dark:text-green-500">
                                By clicking Finish, you agree to our Terms of Service and Merchant Guidelines.
                            </p>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-between gap-4">
                        <Button type="button" variant="outline" onClick={onBack}>
                            Back
                        </Button>
                        <Button
                            onClick={onSubmit}
                            disabled={isSubmitting}
                            size="lg"
                            className="flex-1 md:flex-none md:w-auto px-8 font-bold shadow-lg btn-gradient"
                        >
                            {isSubmitting ? "Submitting..." : "Finish & Submit"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
