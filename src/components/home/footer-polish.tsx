import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Smartphone, Mail } from "lucide-react"

export function AppDownload() {
    return (
        <section className="py-20 bg-primary text-primary-foreground overflow-hidden relative">
            <div className="container mx-auto px-4 text-center relative z-10">
                <Smartphone className="h-16 w-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-5xl font-black mb-4">Review First App</h2>
                <p className="text-xl opacity-90 mb-8 max-w-xl mx-auto">
                    Experience the best of your city in the palm of your hand.
                    Coming soon to iOS and Android.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
                    <Input
                        placeholder="Enter your email"
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60 h-12"
                    />
                    <Button variant="secondary" className="h-12 px-8 font-bold">
                        Get Notified
                    </Button>
                </div>
            </div>
        </section>
    )
}

export function Newsletter() {
    return (
        <section className="py-12 border-t bg-background">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-muted rounded-full flex items-center justify-center">
                        <Mail className="h-6 w-6 text-foreground" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Join the Community</h3>
                        <p className="text-muted-foreground text-sm">Get weekly top picks and exclusive offers.</p>
                    </div>
                </div>
                <div className="flex w-full md:w-auto gap-2">
                    <Input placeholder="Your email address" className="max-w-xs" />
                    <Button>Subscribe</Button>
                </div>
            </div>
        </section>
    )
}
