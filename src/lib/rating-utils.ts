// Rating calculation utilities

export interface Review {
    rating: number
}

export function calculateAverageRating(reviews: Review[]): number {
    if (reviews.length === 0) return 0
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
    return Math.round((sum / reviews.length) * 10) / 10 // Round to 1 decimal
}

export function getRatingBreakdown(reviews: Review[]): Record<number, number> {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }

    reviews.forEach(review => {
        if (review.rating >= 1 && review.rating <= 5) {
            breakdown[review.rating as keyof typeof breakdown]++
        }
    })

    return breakdown
}

export function formatRating(rating: number): string {
    return rating.toFixed(1)
}

export function getRatingPercentage(count: number, total: number): number {
    if (total === 0) return 0
    return Math.round((count / total) * 100)
}
