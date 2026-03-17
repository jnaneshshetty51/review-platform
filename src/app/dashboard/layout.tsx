import { redirect } from "next/navigation"
import { auth } from "@/auth"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/auth/signin")
    }

    return (
        <div className="min-h-screen bg-muted/30">
            {children}
        </div>
    )
}
