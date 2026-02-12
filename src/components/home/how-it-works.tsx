import { MapPin, Upload, Gift } from "lucide-react"

export default function HowItWorks() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">How Review First Works</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-16">
                    Join thousands of foodies and explorers earning rewards for their feedback.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10" />

                    <div className="relative group">
                        <div className="w-24 h-24 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white shadow-lg">
                            <MapPin className="h-10 w-10 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">1. Visit & Explore</h3>
                        <p className="text-muted-foreground px-4">
                            Discover verified places in your city and enjoy your experience.
                        </p>
                    </div>

                    <div className="relative group">
                        <div className="w-24 h-24 mx-auto bg-purple-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white shadow-lg">
                            <Upload className="h-10 w-10 text-purple-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">2. Upload Bill & Review</h3>
                        <p className="text-muted-foreground px-4">
                            Share your genuine feedback and upload your bill for verification.
                        </p>
                    </div>

                    <div className="relative group">
                        <div className="w-24 h-24 mx-auto bg-green-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border-4 border-white shadow-lg">
                            <Gift className="h-10 w-10 text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">3. Earn & Redeem</h3>
                        <p className="text-muted-foreground px-4">
                            Collect points instantly and redeem them for exclusive offers.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
