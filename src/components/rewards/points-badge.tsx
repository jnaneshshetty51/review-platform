import { Trophy } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface PointsBadgeProps {
    points: number
    size?: "sm" | "md" | "lg"
    clickable?: boolean
}

export function PointsBadge({ points, size = "md", clickable = true }: PointsBadgeProps) {
    const sizeClasses = {
        sm: "text-sm px-2 py-1",
        md: "text-base px-3 py-1.5",
        lg: "text-lg px-4 py-2"
    }

    const iconSizes = {
        sm: "h-3 w-3",
        md: "h-4 w-4",
        lg: "h-5 w-5"
    }

    const badge = (
        <Badge
            variant="outline"
            className={`${sizeClasses[size]} bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border-yellow-400 ${clickable ? "cursor-pointer hover:shadow-md transition-shadow" : ""}`}
        >
            <Trophy className={`${iconSizes[size]} mr-1 text-yellow-600`} />
            <span className="font-bold text-yellow-700 dark:text-yellow-500">{points}</span>
        </Badge>
    )

    if (clickable) {
        return <Link href="/rewards/history">{badge}</Link>
    }

    return badge
}
