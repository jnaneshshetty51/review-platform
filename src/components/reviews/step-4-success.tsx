"use client"

import { useEffect } from "react"
import Link from "next/link"
import { PartyPopper, ArrowRight, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ReviewSuccessStep() {

    return (
        <div className="py-10 flex flex-col items-center text-center space-y-6 animate-in zoom-in duration-500">
            <div className="h-32 w-32 bg-yellow-100 rounded-full flex items-center justify-center mb-4 animate-bounce">
                <PartyPopper className="h-16 w-16 text-yellow-600" />
            </div>

            <div className="space-y-2">
                <h2 className="text-3xl font-bold text-green-600">Review Submitted!</h2>
                <p className="text-lg text-muted-foreground">Thanks for sharing your experience.</p>
            </div>

            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6 rounded-2xl shadow-xl w-full max-w-sm transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-between mb-2">
                    <Gift className="h-8 w-8" />
                    <span className="font-bold text-sm bg-white/20 px-2 py-1 rounded">PENDING</span>
                </div>
                <div className="text-4xl font-black mb-1">+50 PTS</div>
                <div className="text-sm opacity-90">Added to your wallet pending approval</div>
            </div>

            <div className="pt-8 w-full max-w-sm space-y-3">
                <Button asChild size="lg" className="w-full font-bold shadow-lg bg-green-600 hover:bg-green-700">
                    <Link href="/rewards">
                        Spend My Points <Gift className="h-4 w-4 ml-2" />
                    </Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                    <Link href="/discover">Discover More Places</Link>
                </Button>
            </div>
        </div>
    )
}
