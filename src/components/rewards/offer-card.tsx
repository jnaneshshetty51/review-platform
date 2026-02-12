"use client"

import Image from "next/image"
import { Lock, Unlock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface Offer {
    id: string
    title: string
    description: string
    pointsCost: number
    image: string
    partnerName: string
    category: string
    businessId?: string
}

interface OfferCardProps {
    offer: Offer
    userPoints: number
    onRedeem: (offer: Offer) => void
}

export function OfferCard({ offer, userPoints, onRedeem }: OfferCardProps) {
    const canAfford = userPoints >= offer.pointsCost

    return (
        <Card className={`overflow-hidden transition-all duration-300 ${canAfford ? 'hover:shadow-lg hover:-translate-y-1' : 'opacity-75 grayscale hover:grayscale-0'}`}>
            <div className="relative h-40 bg-muted">
                <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover"
                />
                <Badge className="absolute top-2 right-2 bg-background/90 text-foreground backdrop-blur-sm shadow-sm">
                    {offer.pointsCost} PTS
                </Badge>
                <Badge variant="secondary" className="absolute top-2 left-2 bg-primary/90 text-white backdrop-blur-sm shadow-sm">
                    {offer.category}
                </Badge>
            </div>

            <CardContent className="p-4">
                <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1 font-semibold">{offer.partnerName}</div>
                <h3 className="font-bold text-lg mb-2 leading-tight">{offer.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{offer.description}</p>
            </CardContent>

            <CardFooter className="p-4 pt-0">
                <Button
                    className="w-full font-bold shadow-sm"
                    variant={canAfford ? "default" : "outline"}
                    disabled={!canAfford}
                    onClick={() => onRedeem(offer)}
                >
                    {canAfford ? (
                        <>
                            <Unlock className="h-4 w-4 mr-2" /> Redeem Reward
                        </>
                    ) : (
                        <>
                            <Lock className="h-4 w-4 mr-2" /> {offer.pointsCost - userPoints} More Pts
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    )
}
