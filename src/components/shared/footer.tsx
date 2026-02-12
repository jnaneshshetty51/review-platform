import Link from "next/link"

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container py-10 md:py-16">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="mb-4 flex items-center space-x-2">
                            <span className="font-bold text-xl">ReviewFirst</span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-loose">
                            Discover trusted local businesses, watch authentic video reviews, and earn rewards for your experiences.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-4 font-semibold text-sm">Platform</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/discover" className="text-muted-foreground hover:text-foreground">
                                    Discover
                                </Link>
                            </li>
                            <li>
                                <Link href="/businesses" className="text-muted-foreground hover:text-foreground">
                                    For Businesses
                                </Link>
                            </li>
                            <li>
                                <Link href="/events" className="text-muted-foreground hover:text-foreground">
                                    Events
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 font-semibold text-sm">Company</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/about" className="text-muted-foreground hover:text-foreground">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/careers" className="text-muted-foreground hover:text-foreground">
                                    Careers
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-4 font-semibold text-sm">Legal</h3>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-10 border-t pt-6 text-center text-muted-foreground text-sm">
                    <p>&copy; {new Date().getFullYear()} Review First. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
