import Link from "next/link"
import Image from "next/image"
import { CheckCircle, BarChart3, Users, Star, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function ForBusinessPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 overflow-hidden bg-primary text-primary-foreground">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
                <div className="container relative mx-auto px-4 text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Grow Your Business with <span className="text-secondary">Authentic Mocks</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto mb-10">
                        Connect with local customers, showcase your vibe with video, and built trust through verified reviews.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" className="text-lg font-bold h-14 px-8 shadow-xl">
                            Claim Your Business
                        </Button>
                        <Button size="lg" variant="outline" className="text-lg font-bold h-14 px-8 bg-transparent border-white text-white hover:bg-white/10 hover:text-white">
                            View Success Stories
                        </Button>
                    </div>
                </div>
            </section>

            {/* Value Props */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Partner With Us?</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            We provide the tools you need to stand out in a crowded market and turn visitors into loyal customers.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="border-none shadow-lg bg-muted/30">
                            <CardContent className="pt-8 text-center px-6 pb-8">
                                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-primary">
                                    <Star className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Video-First Profiles</h3>
                                <p className="text-muted-foreground">
                                    Show, don't just tell. Capture the atmosphere of your business with immersive video headers that engage customers instantly.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-lg bg-muted/30">
                            <CardContent className="pt-8 text-center px-6 pb-8">
                                <div className="mx-auto bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-secondary">
                                    <Users className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Verified Community</h3>
                                <p className="text-muted-foreground">
                                    Build a reputation that lasts. Our verified review system ensures that feedback comes from real customers who actually visited.
                                </p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-lg bg-muted/30">
                            <CardContent className="pt-8 text-center px-6 pb-8">
                                <div className="mx-auto bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 text-accent">
                                    <BarChart3 className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Actionable Insights</h3>
                                <p className="text-muted-foreground">
                                    Understand your audience. Get detailed analytics on views, clicks, and bookings to optimize your offerings.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Step by Step */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-square lg:h-full lg:aspect-auto min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1000&auto=format&fit=crop"
                                alt="Business Dashboard"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-4xl font-bold">Get Started in 3 Simple Steps</h2>

                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">1</div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Claim Your Profile</h3>
                                        <p className="text-muted-foreground">Search for your business and claim ownership, or create a new listing in minutes.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">2</div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Enhance Your Presence</h3>
                                        <p className="text-muted-foreground">Upload high-quality photos, add a video header, and update your menu and hours.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">3</div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Start Growing</h3>
                                        <p className="text-muted-foreground">Respond to reviews, post events, and watch your customer base expand.</p>
                                    </div>
                                </div>
                            </div>

                            <Button size="lg" className="h-14 px-8 text-lg font-bold shadow-lg">
                                Join Now <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
