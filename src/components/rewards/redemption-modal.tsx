"use client"

import { useState } from "react"
import { QrCode, Check, Copy } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Offer } from "./offer-card"

interface RedemptionModalProps {
    offer: Offer | null
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
}

export function RedemptionModal({ offer, isOpen, onClose, onConfirm }: RedemptionModalProps) {
    const [step, setStep] = useState<"confirm" | "success">("confirm")
    const [copied, setCopied] = useState(false)

    if (!offer) return null

    const handleConfirm = () => {
        // Logic to deduct points would go here
        setStep("success")
    }

    const handleClose = () => {
        setStep("confirm")
        onClose()
    }

    const claimCode = `RWD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                {step === "confirm" ? (
                    <>
                        <DialogHeader>
                            <DialogTitle>Redeem Reward?</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to spend <span className="font-bold text-foreground">{offer.pointsCost} points</span> for:
                            </DialogDescription>
                        </DialogHeader>
                        <div className="flex items-center gap-4 py-4 bg-muted/50 rounded-lg p-4">
                            <div className="h-16 w-16 bg-muted rounded-md relative overflow-hidden flex-shrink-0">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={offer.image} alt={offer.title} className="object-cover h-full w-full" />
                            </div>
                            <div>
                                <h4 className="font-bold">{offer.title}</h4>
                                <p className="text-sm text-muted-foreground">{offer.partnerName}</p>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-4">
                            <Button variant="outline" onClick={handleClose}>Cancel</Button>
                            <Button onClick={handleConfirm} className="bg-primary hover:bg-primary/90">Confirm Redemption</Button>
                        </div>
                    </>
                ) : (
                    <>
                        <DialogHeader className="text-center">
                            <DialogTitle className="text-2xl font-bold text-green-600">Reward Unlocked!</DialogTitle>
                            <DialogDescription>
                                Show this code to the staff at <span className="font-bold">{offer.partnerName}</span>
                            </DialogDescription>
                        </DialogHeader>

                        <div className="flex flex-col items-center justify-center py-6 space-y-6">
                            <div className="p-4 bg-white rounded-lg shadow-lg border-2 border-dashed border-primary">
                                <QRCodeSVG value={claimCode} size={150} />
                            </div>

                            <div className="flex items-center gap-2 bg-muted p-2 rounded-md w-full justify-between px-4">
                                <span className="font-mono font-bold text-lg tracking-widest">{claimCode}</span>
                                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => {
                                    navigator.clipboard.writeText(claimCode)
                                    setCopied(true)
                                    setTimeout(() => setCopied(false), 2000)
                                }}>
                                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>

                            <p className="text-xs text-muted-foreground text-center">
                                This code expires in 15 minutes. A copy has been sent to your email.
                            </p>
                        </div>

                        <div className="w-full space-y-3">
                            {offer.businessId && (
                                <Button className="w-full font-bold shadow-lg" asChild>
                                    <a href={`/business/${offer.businessId}`}>
                                        Visit {offer.partnerName}
                                    </a>
                                </Button>
                            )}
                            <Button onClick={onConfirm} variant="outline" className="w-full">Done</Button>
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}
