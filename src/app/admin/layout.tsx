"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    BarChart3,
    Users,
    FileText,
    CheckCircle,
    Receipt,
    DollarSign,
    LayoutDashboard,
    Image as ImageIcon
} from "lucide-react"

import { Button } from "@/components/ui/button"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    const navItems = [
        { name: "Overview", href: "/admin", icon: LayoutDashboard },
        { name: "Approvals", href: "/admin/approvals", icon: CheckCircle },
        { name: "Bill Verification", href: "/admin/bills", icon: Receipt },
        { name: "Content", href: "/admin/content", icon: ImageIcon },
        { name: "Finance", href: "/admin/finance", icon: DollarSign },
    ]

    return (
        <div className="flex min-h-screen bg-muted/40">
            {/* Sidebar */}
            <div className="hidden border-r bg-background md:block md:w-64 lg:w-72">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                        <Link href="/" className="flex items-center gap-2 font-semibold">
                            <span className="">ReviewFirst Admin</span>
                        </Link>
                    </div>
                    <div className="flex-1 overflow-auto py-2">
                        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                            {navItems.map((item) => {
                                const Icon = item.icon
                                const isActive = pathname === item.href
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${isActive ? "bg-muted text-primary" : "text-muted-foreground"
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col flex-1">
                <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6 md:hidden">
                    <span className="font-bold">Admin Panel</span>
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
