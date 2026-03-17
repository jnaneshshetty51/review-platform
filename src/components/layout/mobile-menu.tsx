"use client"

import { useState } from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X } from "lucide-react"

interface MobileMenuProps {
    user: {
        id?: string
        name?: string | null
        email?: string | null
    } | null
    navLinks: { href: string; label: string }[]
}

export function MobileMenu({ user, navLinks }: MobileMenuProps) {
    const [open, setOpen] = useState(false)

    const handleSignOut = () => {
        signOut({ callbackUrl: "/" })
        setOpen(false)
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
                <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-8">
                    {user && (
                        <div className="pb-4 border-b">
                            <p className="font-semibold">{user.name || "User"}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                    )}

                    {/* Navigation Links */}
                    <div className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="text-sm font-medium py-2 px-3 rounded-md hover:bg-muted transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {user ? (
                        <>
                            <div className="border-t pt-4 flex flex-col gap-2">
                                <Link
                                    href="/dashboard/user"
                                    onClick={() => setOpen(false)}
                                    className="text-sm font-medium py-2 px-3 rounded-md hover:bg-muted transition-colors"
                                >
                                    My Dashboard
                                </Link>
                                <Link
                                    href="/dashboard/business"
                                    onClick={() => setOpen(false)}
                                    className="text-sm font-medium py-2 px-3 rounded-md hover:bg-muted transition-colors"
                                >
                                    Business Dashboard
                                </Link>
                                <Link
                                    href="/dashboard/tickets"
                                    onClick={() => setOpen(false)}
                                    className="text-sm font-medium py-2 px-3 rounded-md hover:bg-muted transition-colors"
                                >
                                    My Tickets
                                </Link>
                                <Link
                                    href="/rewards"
                                    onClick={() => setOpen(false)}
                                    className="text-sm font-medium py-2 px-3 rounded-md hover:bg-muted transition-colors"
                                >
                                    Rewards
                                </Link>
                            </div>
                            <div className="border-t pt-4">
                                <Button
                                    variant="destructive"
                                    className="w-full"
                                    onClick={handleSignOut}
                                >
                                    Sign Out
                                </Button>
                            </div>
                        </>
                    ) : (
                        <div className="border-t pt-4 flex flex-col gap-2">
                            <Button asChild className="w-full">
                                <Link href="/auth/signin" onClick={() => setOpen(false)}>
                                    Sign In
                                </Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full">
                                <Link href="/auth/signup" onClick={() => setOpen(false)}>
                                    Sign Up
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    )
}
