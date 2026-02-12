"use client"

import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const TESTIMONIALS = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Food Blogger",
        content: "Review First has completely changed how I discover new places. The verified reviews mean I never have a bad meal!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
        id: 2,
        name: "David Chen",
        role: "Business Owner",
        content: "Listing my cafe here brought in so many new customers. The event ticketing system is a lifesaver.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
        id: 3,
        name: "Emily Davis",
        role: "Frequent Traveler",
        content: "I love the rewards system. Getting a free coffee just for sharing my experience feels amazing.",
        rating: 4,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    }
]

export default function Testimonials() {
    return (
        <section className="py-20 bg-muted/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What People Are Saying</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((t) => (
                        <Card key={t.id} className="border-none shadow-md">
                            <CardContent className="p-8 flex flex-col items-center text-center">
                                <div className="mb-6 relative">
                                    <div className="absolute -top-4 -left-4 bg-primary text-white rounded-full p-2">
                                        <Quote className="h-4 w-4" />
                                    </div>
                                    <Avatar className="h-20 w-20 border-4 border-background shadow-lg">
                                        <AvatarImage src={t.image} />
                                        <AvatarFallback>{t.name[0]}</AvatarFallback>
                                    </Avatar>
                                </div>

                                <div className="flex gap-1 text-yellow-500 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-current" : "text-gray-300"}`} />
                                    ))}
                                </div>

                                <p className="text-muted-foreground italic mb-6">"{t.content}"</p>

                                <div>
                                    <h4 className="font-bold">{t.name}</h4>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wide">{t.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
