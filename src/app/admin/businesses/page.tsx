"use client"

import { useState, useEffect } from "react"
import { getAllBusinesses, verifyBusiness, deleteBusiness } from "@/server/actions/admin"
import { AdminTable } from "@/components/admin/admin-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Business = {
    id: string
    name: string
    category: string
    city: string
    verified: boolean
    createdAt: Date
    reviews: { id: string; rating: number }[]
    events: { id: string }[]
}

export default function BusinessesPage() {
    const [businesses, setBusinesses] = useState<Business[]>([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState<"all" | "pending" | "verified">("all")
    const { toast } = useToast()

    const loadBusinesses = async () => {
        setLoading(true)
        const filterValue = filter === "all" ? undefined : filter === "verified"
        const result = await getAllBusinesses({ verified: filterValue })

        if (result.success && result.businesses) {
            setBusinesses(result.businesses as Business[])
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to load businesses",
                variant: "destructive"
            })
        }
        setLoading(false)
    }

    useEffect(() => {
        loadBusinesses()
    }, [filter])

    const handleVerify = async (id: string, approved: boolean) => {
        const result = await verifyBusiness(id, approved)

        if (result.success) {
            toast({
                title: "Success",
                description: `Business ${approved ? "approved" : "rejected"} successfully`
            })
            loadBusinesses()
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to verify business",
                variant: "destructive"
            })
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this business?")) return

        const result = await deleteBusiness(id)

        if (result.success) {
            toast({
                title: "Success",
                description: "Business deleted successfully"
            })
            loadBusinesses()
        } else {
            toast({
                title: "Error",
                description: result.error || "Failed to delete business",
                variant: "destructive"
            })
        }
    }

    const columns = [
        {
            header: "Name",
            accessor: (business: Business) => (
                <div>
                    <div className="font-medium">{business.name}</div>
                    <div className="text-sm text-muted-foreground">{business.category}</div>
                </div>
            )
        },
        {
            header: "Location",
            accessor: (business: Business) => business.city
        },
        {
            header: "Reviews",
            accessor: (business: Business) => {
                const avgRating = business.reviews.length > 0
                    ? (business.reviews.reduce((sum, r) => sum + r.rating, 0) / business.reviews.length).toFixed(1)
                    : "N/A"
                return `${business.reviews.length} (${avgRating}★)`
            }
        },
        {
            header: "Events",
            accessor: (business: Business) => business.events.length
        },
        {
            header: "Status",
            accessor: (business: Business) => (
                <Badge variant={business.verified ? "default" : "secondary"}>
                    {business.verified ? "Verified" : "Pending"}
                </Badge>
            )
        },
        {
            header: "Created",
            accessor: (business: Business) => new Date(business.createdAt).toLocaleDateString()
        }
    ]

    const actions = [
        {
            label: "Approve",
            onClick: (business: Business) => handleVerify(business.id, true),
            variant: "default" as const,
            disabled: (business: Business) => business.verified
        },
        {
            label: "Reject",
            onClick: (business: Business) => handleVerify(business.id, false),
            variant: "outline" as const,
            disabled: (business: Business) => !business.verified
        },
        {
            label: "Delete",
            onClick: (business: Business) => handleDelete(business.id),
            variant: "destructive" as const
        }
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Businesses</h1>
                <p className="text-muted-foreground">Manage and verify business listings</p>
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
                            data={businesses}
                            columns={columns}
                            actions={actions}
                            emptyMessage="No businesses found"
                        />
                    )}
                </TabsContent>
            </Tabs>
        </div>
    )
}
