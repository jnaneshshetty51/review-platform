"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { TicketSelectionStep } from "./step-1-tickets"
import { PaymentStep } from "./step-2-payment"
import { BookingConfirmationStep } from "./step-3-confirmation"
import { BookingData } from "./types"

interface BookingWizardProps {
    isOpen: boolean
    onClose: () => void
}

export function BookingWizard({ isOpen, onClose }: BookingWizardProps) {
    const [step, setStep] = useState(1)
    const [data, setData] = useState<Partial<BookingData>>({})

    const updateData = (newData: Partial<BookingData>) => {
        setData((prev) => ({ ...prev, ...newData }))
    }

    const nextStep = () => setStep((s) => s + 1)
    const prevStep = () => setStep((s) => s - 1)

    const totalPrice = data.tickets?.reduce((acc, t) => acc + (t.price * t.quantity), 0) || 0

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                {step === 1 && (
                    <TicketSelectionStep data={data} updateData={updateData} onNext={nextStep} onBack={onClose} />
                )}
                {step === 2 && (
                    <PaymentStep
                        data={data}
                        updateData={updateData}
                        onNext={nextStep}
                        onBack={prevStep}
                        totalPrice={totalPrice}
                    />
                )}
                {step === 3 && (
                    <BookingConfirmationStep />
                )}
            </DialogContent>
        </Dialog>
    )
}
