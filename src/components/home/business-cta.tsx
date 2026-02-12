import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function BusinessCTA() {
    return (
        <section className="py-24 bg-zinc-900 text-white overflow-hidden relative">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                            Grow Your Business with <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Authentic Reviews</span>
                        </h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Join the platform that rewards verified customers. Get discovered, manage events, and build loyalty.
                        </p>

                        <div className="space-y-4 mb-10">
                            {[
                                "Verified Customer Reviews",
                                "Influencer Marketing Integration",
                                "Event Ticketing & Management",
                                "Loyalty & Rewards System"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                                    <span className="text-lg">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/for-business">
                                <Button size="lg" className="bg-white text-black hover:bg-gray-200 font-bold rounded-full h-12 px-8">
                                    List Your Business
                                </Button>
                            </Link>
                            <Button size="lg" variant="outline" className="border-gray-700 text-white hover:bg-gray-800 rounded-full h-12 px-8">
                                Schedule Demo
                            </Button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-2xl rotate-3 opacity-20 blur-xl"></div>
                        <div className="relative bg-zinc-800 border border-zinc-700 rounded-2xl p-8 shadow-2xl">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <div className="text-sm text-gray-400">Total Revenue</div>
                                    <div className="text-3xl font-bold">$12,450</div>
                                </div>
                                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold">
                                    +24%
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                                    <div className="h-full w-[70%] bg-blue-500"></div>
                                </div>
                                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                                    <div className="h-full w-[45%] bg-purple-500"></div>
                                </div>
                                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                                    <div className="h-full w-[60%] bg-orange-500"></div>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-zinc-700 flex items-center gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full bg-zinc-600 border-2 border-zinc-800" />
                                    ))}
                                </div>
                                <div className="text-sm text-gray-400">
                                    <span className="text-white font-bold">120+</span> Verified Businesses joined this week.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
