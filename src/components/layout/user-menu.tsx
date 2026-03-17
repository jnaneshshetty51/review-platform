"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import { getUserPointsBalance } from "@/server/actions/rewards"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PointsBadge } from "@/components/rewards/points-badge"
import {
    User,
    LayoutDashboard,
    Ticket,
    MessageSquare,
    Trophy,
    Settings,
    LogOut,
    Building2
} from "lucide-react"

interface UserMenuProps {
    user: {
        id?: string
        name?: string | null
        email?: string | null
        image?: string | null
    }
}

export function UserMenu({ user }: UserMenuProps) {
    const [points, setPoints] = useState(0)

    useEffect(() => {
        if (user.id) {
            getUserPointsBalance(user.id).then((result) => {
                if (result.success && result.balance !== undefined) {
                    setPoints(result.balance)
                }
            })
        }
    }, [user.id])

    const handleSignOut = () => {
        signOut({ callbackUrl: "/" })
    }

    return (
        <div className="flex items-center gap-3">
            <PointsBadge points={points} size="sm" />

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={user.image || undefined} alt={user.name || "User"} />
                            <AvatarFallback>
                                {user.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || "U"}
                            </AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">{user.name || "User"}</p>
                            <p className="text-xs leading-none text-muted-foreground">
                                {user.email}
                            </p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/user" className="cursor-pointer">
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            <span>My Dashboard</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/business" className="cursor-pointer">
                            <Building2 className="mr-2 h-4 w-4" />
                            <span>Business Dashboard</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/tickets" className="cursor-pointer">
                            <Ticket className="mr-2 h-4 w-4" />
                            <span>My Tickets</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/rewards" className="cursor-pointer">
                            <Trophy className="mr-2 h-4 w-4" />
                            <span>Rewards</span>
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Sign Out</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}
