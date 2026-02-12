"use client"

import { useState } from "react"
import { RewardsBalance } from "@/components/rewards/rewards-balance"
import { OfferCard, Offer } from "@/components/rewards/offer-card"
import { RedemptionModal } from "@/components/rewards/redemption-modal"

// Mock Data
const MOCK_USER_POINTS = 1250

const OFFERS: Offer[] = [
    {
        id: "1",
        title: "Free Artisan Coffee",
        description: "Enjoy a free medium latte or cappuccino at any location.",
        pointsCost: 500,
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
        partnerName: "The Artisan Coffee House",
        category: "Food & Drink",
        businessId: "1"
    },
    {
        id: "2",
        title: "20% Off Dinner Bill",
        description: "Get 20% off your total bill (up to $50 value). Valid Mon-Thu.",
        pointsCost: 1000,
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
        partnerName: "Bella Pasta",
        category: "Dining",
        businessId: "2"
    },
    {
        id: "3",
        title: "Free Appetizer",
        description: "Complimentary appetizer with purchase of two entrees.",
        pointsCost: 750,
        image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=800&auto=format&fit=crop",
        partnerName: "Skyline Rooftop Bar",
        category: "Nightlife",
        businessId: "3"
    },
    {
        id: "4",
        title: "One Night Stay Upgrade",
        description: "Upgrade to a suite for your next booking.",
        pointsCost: 2500,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
        partnerName: "Urban Boutique Hotel",
        category: "Travel",
        businessId: "4"
    },
    {
        id: "5",
        title: "$10 Shopping Voucher",
        description: "Valid on purchases over $50.",
        pointsCost: 800,
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
        partnerName: "Green Leaf Grocery",
        category: "Shopping",
        businessId: "5"
    }
]

export default function RewardsPage() {
    const [userPoints, setUserPoints] = useState(MOCK_USER_POINTS)
    const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleRedeemClick = (offer: Offer) => {
        setSelectedOffer(offer)
        setIsModalOpen(true)
    }

    const handleConfirmRedemption = () => {
        if (selectedOffer) {
            setUserPoints((prev) => prev - selectedOffer.pointsCost)
            // Close modal is handled inside modal for success state or manually here if needed
            // For this flow, the 'Done' button inside modal triggers this
            setIsModalOpen(false)
        }
    }

    return (
        <div className="min-h-screen bg-muted/30 pb-20">
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-6">Rewards Center</h1>

                <div className="mb-10">
                    <RewardsBalance
                        points={userPoints}
                        tier="Silver"
                        nextTierPoints={2500}
                    />
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-2xl font-bold">Redeem Points</h2>
                            <p className="text-muted-foreground">Unlock exclusive perks from our partners.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {OFFERS.map((offer) => (
                            <OfferCard
                                key={offer.id}
                                offer={offer}
                                userPoints={userPoints}
                                onRedeem={handleRedeemClick}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <RedemptionModal
                offer={selectedOffer}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmRedemption}
            />
        </div>
    )
}
