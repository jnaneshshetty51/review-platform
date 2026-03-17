"use client"

import { useState, useEffect } from "react"
import { getAllReviews, verifyReview, deleteReview } from "@/server/actions/admin"
import { AdminTable } from "@/components/admin/admin-table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star } from "lucide-react"

type Review = {
    id: string
    rating: number
    comment: string | null
    billUrl: string | null
    verified: boolean
    createdAt: Date
    user: { id: string; name: string | null; email: string | null }
    business: { id: string; name: string }
}

export default function ReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState<"all" | "pending" | "verified">("all")
    const { toast } = useToast()

    const loadReviews = async () => {
        setLoading(true)
        const filterValue = filter === "all" ? undefined : filter === "verified"
        const result = await getAllReviews({ verified: filterValue })

        if (result.success && result.reviews) {
            setReviews(result.reviews as Review[])
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to load reviews",
                variant: "destructive"
            })
        }
        setLoading(false)
    }

    useEffect(() => {
        loadReviews()
    }, [filter])

    const handleVerify = async (id: string, approved: boolean) => {
        const result = await verifyReview(id, approved)

        if (result.success) {
            toast({
                title: "Success",
                description: `Review ${approved ? "approved" : "rejected"} successfully`
            })
            loadReviews()
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to verify review",
                variant: "destructive"
            })
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this review?")) return

        const result = await deleteReview(id)

        if (result.success) {
            toast({
                title: "Success",
                description: "Review deleted successfully"
            })
            loadReviews()
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to delete review",
                variant: "destructive"
            })
        }
    }

    const columns = [
        {
            header: "Business",
            accessor: (review: Review) => (
                <div className="font-medium">{review.business.name}</div>
            )
        },
        {
            header: "User",
            accessor: (review: Review) => (
                <div>
                    <div className="text-sm">{review.user.name || "Anonymous"}</div>
                    <div className="text-xs text-muted-foreground">{review.user.email}</div>
                </div>
            )
        },
        {
            header: "Rating",
            accessor: (review: Review) => (
                <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{review.rating}</span>
                </div>
            )
        },
        {
            header: "Comment",
            accessor: (review: Review) => (
                <div className="max-w-xs truncate text-sm">
                    {review.comment || "No comment"}
                </div>
            )
        },
        {
            header: "Bill",
            accessor: (review: Review) => (
                review.billUrl ? (
                    <a
                        href={review.billUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                    >
                        View
                    </a>
                ) : (
                    <span className="text-muted-foreground text-sm">No bill</span>
                )
            )
        },
        {
            header: "Status",
            accessor: (review: Review) => (
                <Badge variant={review.verified ? "default" : "secondary"}>
                    {review.verified ? "Verified" : "Pending"}
                </Badge>
            )
        },
        {
            header: "Created",
            accessor: (review: Review) => new Date(review.createdAt).toLocaleDateString()
        }
    ]

    const actions = [
        {
            label: "Approve",
            onClick: (review: Review) => handleVerify(review.id, true),
            variant: "default" as const,
            disabled: (review: Review) => review.verified
        },
        {
            label: "Reject",
            onClick: (review: Review) => handleVerify(review.id, false),
            variant: "outline" as const,
            disabled: (review: Review) => !review.verified
        },
        {
            label: "Delete",
            onClick: (review: Review) => handleDelete(review.id),
            variant: "destructive" as const
        }
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Reviews</h1>
                <p className="text-muted-foreground">Moderate and verify user reviews</p>
            </div>

            <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
                <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="pending">Pending</TabsTrigger>
                    <TabsTrigger value="verified">Verified</TabsTrigger>
                </TabsList>

                <TabsContent value={filter} className="mt-6">
                    {loading ? (
                        <div className="text-center py-12">Loading...</div>
                    ) : (
                        <AdminTable
                            data={reviews}
                            columns={columns}
                            actions={actions}
                            emptyMessage="No reviews found"
                        />
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}
