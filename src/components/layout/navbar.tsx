import Link from "next/link"
import { auth } from "@/auth"
import { UserMenu } from "./user-menu"
import { MobileMenu } from "./mobile-menu"
import { Button } from "@/components/ui/button"
import { Building2 } from "lucide-react"

export async function Navbar() {
    const session = await auth()

    const navLinks = [
        { href: "/businesses", label: "Businesses" },
        { href: "/events", label: "Events" },
        { href: "/rewards", label: "Rewards" },
        { href: "/rewards/leaderboard", label: "Leaderboard" }
    ]

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                        <Building2 className="h-6 w-6 text-primary" />
                        <span>ReviewFirst</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* User Menu / Auth Buttons */}
                    <div className="flex items-center gap-4">
                        {session?.user ? (
                            <>
                                <div className="hidden md:block">
                                    <UserMenu user={session.user} />
                                </div>
                                <div className="md:hidden">
                                    <MobileMenu user={session.user} navLinks={navLinks} />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="hidden md:flex items-center gap-2">
                                    <Button variant="ghost" asChild>
                                        <Link href="/auth/signin">Sign In</Link>
                                    </Button>
                                    <Button asChild>
                                        <Link href="/auth/signup">Sign Up</Link>
                                    </Button>
                                </div>
                                <div className="md:hidden">
                                    <MobileMenu user={null} navLinks={navLinks} />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
