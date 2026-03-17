import { Star, StarHalf } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingDisplayProps {
    rating: number
    reviewCount?: number
    showCount?: boolean
    size?: "sm" | "md" | "lg"
    className?: string
}

export function RatingDisplay({
    rating,
    reviewCount,
    showCount = true,
    size = "md",
    className
}: RatingDisplayProps) {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    const sizeClasses = {
        sm: "h-3 w-3",
        md: "h-4 w-4",
        lg: "h-5 w-5"
    }

    const iconSize = sizeClasses[size]

    return (
        <div className={cn("flex items-center gap-1", className)}>
            <div className="flex items-center">
                {[...Array(fullStars)].map((_, i) => (
                    <Star
                        key={`full-${i}`}
                        className={cn(iconSize, "fill-yellow-400 text-yellow-400")}
                    />
                ))}
                {hasHalfStar && (
                    <StarHalf className={cn(iconSize, "fill-yellow-400 text-yellow-400")} />
                )}
                {[...Array(emptyStars)].map((_, i) => (
                    <Star
                        key={`empty-${i}`}
                        className={cn(iconSize, "text-gray-300")}
                    />
                ))}
            </div>
            <span className="font-semibold text-sm">{rating.toFixed(1)}</span>
            {showCount && reviewCount !== undefined && (
                <span className="text-sm text-muted-foreground">
                    ({reviewCount})
                </span>
            )}
        </div>
    )
}
