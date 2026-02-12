import Link from "next/link"
import { Gift, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function RewardsSection() {
    return (
        <section className="py-20 bg-gradient-to-r from-yellow-500 to-orange-600 text-white overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium border border-white/20">
                            <Gift className="h-4 w-4" />
                            <span>Exclusive Perks</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black leading-tight">
                            Get Paid to Explore. <br />
                            Earn Points for Reviews.
                        </h2>
                        <p className="text-lg text-white/90 max-w-lg">
                            Share your experiences at verified businesses and earn points.
                            Redeem them for free coffee, discounts, and exclusive upgrades.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link href="/rewards">
                                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 font-bold rounded-full h-12 px-8 shadow-lg w-full sm:w-auto">
                                    Explore Rewards
                                </Button>
                            </Link>
                            <Link href="/discover">
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 rounded-full h-12 px-8 w-full sm:w-auto">
                                    Start Reviewing
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white transform translate-y-8">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold mb-1">20%</div>
                                <div className="text-sm opacity-80 mb-4">OFF DINNER</div>
                                <div className="h-1 w-12 bg-white/50 rounded mb-4" />
                                <p className="text-xs">Redeem at Bella Pasta</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-white text-orange-600 shadow-2xl transform -translate-y-4">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold mb-1">FREE</div>
                                <div className="text-sm font-medium text-gray-500 mb-4">CAPPUCCINO</div>
                                <div className="h-1 w-12 bg-orange-200 rounded mb-4" />
                                <p className="text-xs text-gray-500">Redeem at Artisan Coffee</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white transform translate-y-4">
                            <CardContent className="p-6">
                                <div className="text-4xl font-bold mb-1">500</div>
                                <div className="text-sm opacity-80 mb-4">BONUS POINTS</div>
                                <div className="h-1 w-12 bg-white/50 rounded mb-4" />
                                <p className="text-xs">For your first review</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white transform -translate-y-8">
                            <CardContent className="p-6 flex items-center justify-center h-full">
                                <div className="text-center">
                                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                                        <ArrowRight className="h-6 w-6" />
                                    </div>
                                    <p className="font-bold">See All</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}
