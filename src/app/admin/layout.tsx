import { redirect } from "next/navigation"
import { isAdmin } from "@/lib/admin-auth"
import Link from "next/link"
import { LayoutDashboard, Building2, MessageSquare, Calendar, LogOut } from "lucide-react"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const adminAccess = await isAdmin()

    if (!adminAccess) {
        redirect("/")
    }

    return (
        <div className="min-h-screen bg-muted/30">
            <div className="flex">
                {/* Sidebar */}
                <aside className="w-64 min-h-screen bg-card border-r">
                    <div className="p-6">
                        <h1 className="text-2xl font-bold text-primary">Admin Panel</h1>
                        <p className="text-xs text-muted-foreground mt-1">ReviewFirst Management</p>
                    </div>

                    <nav className="px-3 space-y-1">
                        <Link
                            href="/admin"
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                        >
                            <LayoutDashboard className="h-5 w-5" />
                            <span className="font-medium">Dashboard</span>
                        </Link>

                        <Link
                            href="/admin/businesses"
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                        >
                            <Building2 className="h-5 w-5" />
                            <span className="font-medium">Businesses</span>
                        </Link>

                        <Link
                            href="/admin/reviews"
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                        >
                            <MessageSquare className="h-5 w-5" />
                            <span className="font-medium">Reviews</span>
                        </Link>

                        <Link
                            href="/admin/events"
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                        >
                            <Calendar className="h-5 w-5" />
                            <span className="font-medium">Events</span>
                        </Link>
                    </nav>

                    <div className="absolute bottom-0 w-64 p-3 border-t">
                        <Link
                            href="/"
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
                        >
                            <LogOut className="h-5 w-5" />
                            <span className="font-medium">Exit Admin</span>
                        </Link>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
