import Link from "next/link"
import { Utensils, Hotel, Stethoscope, Scissors, Dumbbell, ShoppingBag, Joystick } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const CATEGORIES = [
    { name: "Restaurants", icon: Utensils, color: "text-orange-500", bg: "bg-orange-50", href: "/discover?category=restaurants" },
    { name: "Hotels", icon: Hotel, color: "text-blue-500", bg: "bg-blue-50", href: "/discover?category=hotels" },
    { name: "Medical", icon: Stethoscope, color: "text-green-500", bg: "bg-green-50", href: "/discover?category=medical" },
    { name: "Salon & Spa", icon: Scissors, color: "text-pink-500", bg: "bg-pink-50", href: "/discover?category=salon" },
    { name: "Fitness", icon: Dumbbell, color: "text-purple-500", bg: "bg-purple-50", href: "/discover?category=fitness" },
    { name: "Shopping", icon: ShoppingBag, color: "text-yellow-500", bg: "bg-yellow-50", href: "/discover?category=shopping" },
    { name: "Events", icon: Joystick, color: "text-red-500", bg: "bg-red-50", href: "/events" },
]

export default function CategoriesSection() {
    return (
        <section className="py-12 border-b">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold mb-8 text-center md:text-left">Browse by Category</h2>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6">
                    {CATEGORIES.map((cat) => {
                        const Icon = cat.icon
                        return (
                            <Link href={cat.href} key={cat.name} className="flex-1 min-w-[140px] max-w-[160px]">
                                <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-none shadow-sm bg-muted/30">
                                    <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full">
                                        <div className={`p-4 rounded-full ${cat.bg} mb-4`}>
                                            <Icon className={`h-6 w-6 ${cat.color}`} />
                                        </div>
                                        <span className="font-medium text-sm">{cat.name}</span>
                                    </CardContent>
                                </Card>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
