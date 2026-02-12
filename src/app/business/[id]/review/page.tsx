"use client"

import { ReviewWizard } from "@/components/reviews/review-wizard"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function ReviewPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-muted/30 py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-xl mx-auto mb-6">
                    <Link href={`/business/${params.id}`} passHref>
                        <Button variant="ghost" size="sm" className="mb-4">
                            <ChevronLeft className="h-4 w-4 mr-1" /> Back to Business
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold">Write a Review</h1>
                    <p className="text-muted-foreground">Share your experience and earn points.</p>
                </div>

                <ReviewWizard />
            </div>
        </div>
    )
}
