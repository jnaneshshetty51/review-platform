import { auth } from "@/auth"

export async function requireAdmin() {
    const session = await auth()

    if (!session?.user?.id) {
        throw new Error("Not authenticated")
    }

    // Check if user has admin role
    const { prisma } = await import("@/lib/prisma")
    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true }
    })

    if (user?.role !== "ADMIN") {
        throw new Error("Unauthorized: Admin access required")
    }

    return session.user.id
}

export async function isAdmin(): Promise<boolean> {
    try {
        await requireAdmin()
        return true
    } catch {
        return false
    }
}
