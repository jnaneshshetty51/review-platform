"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CreditCard, Lock } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { BookingStepProps, BookingSchema } from "./types"

const Step2Schema = BookingSchema.pick({
    cardName: true,
    cardNumber: true,
    expiry: true,
    cvc: true,
})

type Step2Data = z.infer<typeof Step2Schema>

export function PaymentStep({ data, updateData, onNext, onBack, totalPrice }: BookingStepProps) {
    const { register, handleSubmit, formState: { errors } } = useForm<Step2Data>({
        resolver: zodResolver(Step2Schema),
    })

    const onSubmit = (formData: Step2Data) => {
        updateData(formData)
        onNext()
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Payment</h2>
                <p className="text-muted-foreground">Secure checkout.</p>
            </div>

            <div className="bg-primary/5 p-4 rounded-lg flex justify-between items-center mb-6 border border-primary/10">
                <span className="font-medium">Total Amount</span>
                <span className="text-2xl font-bold text-primary">${totalPrice}</span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input id="cardName" {...register("cardName")} placeholder="John Doe" />
                    {errors.cardName && <p className="text-sm text-destructive">{errors.cardName.message}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input id="cardNumber" {...register("cardNumber")} placeholder="0000 0000 0000 0000" className="pl-10" />
                    </div>
                    {errors.cardNumber && <p className="text-sm text-destructive">{errors.cardNumber.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry</Label>
                        <Input id="expiry" {...register("expiry")} placeholder="MM/YY" />
                        {errors.expiry && <p className="text-sm text-destructive">{errors.expiry.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-3 w-3" />
                            <Input id="cvc" {...register("cvc")} placeholder="123" className="pl-8" />
                        </div>
                        {errors.cvc && <p className="text-sm text-destructive">{errors.cvc.message}</p>}
                    </div>
                </div>

                <div className="pt-4 flex gap-4">
                    <Button type="button" variant="outline" onClick={onBack}>Back</Button>
                    <Button type="submit" className="w-full font-bold shadow-lg btn-gradient">
                        Pay Now
                    </Button>
                </div>
            </form>
        </div>
    )
}
