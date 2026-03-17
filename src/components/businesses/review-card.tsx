import { Card, CardContent } from "@/components/ui/card"
import { RatingDisplay } from "@/components/shared/rating-display"
import { formatDistanceToNow } from "date-fns"

interface ReviewCardProps {
    review: {
        id: string
        rating: number
        comment: string | null
        billUrl: string | null
        createdAt: Date
        user: {
            id: string
            name: string | null
            image: string | null
        }
    }
}

export function ReviewCard({ review }: ReviewCardProps) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex gap-4">
                    {/* User Avatar */}
                    <div className="flex-shrink-0">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            {review.user.image ? (
                                <img
                                    src={review.user.image}
                                    alt={review.user.name || "User"}
                                    className="h-12 w-12 rounded-full object-cover"
                                />
                            ) : (
                                <span className="text-lg font-semibold text-primary">
                                    {review.user.name?.charAt(0).toUpperCase() || "U"}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Review Content */}
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-semibold">{review.user.name || "Anonymous"}</p>
                                <p className="text-xs text-muted-foreground">
                                    {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                                </p>
                            </div>
                            <RatingDisplay rating={review.rating} showCount={false} size="sm" />
                        </div>

                        {review.comment && (
                            <p className="text-sm text-muted-foreground">{review.comment}</p>
                        )}

                        {review.billUrl && (
                            <a
                                href={review.billUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-sm text-primary hover:underline"
                            >
                                View Receipt
                            </a>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
