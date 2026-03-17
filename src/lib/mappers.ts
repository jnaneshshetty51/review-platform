// Helper functions to map UI data to database format

export function mapBusinessUIToDatabase(uiData: {
    businessName: string
    description: string
    category: string
    address: string
    city?: string
    phone?: string
    website?: string
    videoUrl?: string
    images?: string[]
}) {
    // Extract city from address if not provided
    const city = uiData.city || uiData.address.split(',').pop()?.trim() || 'Unknown'

    return {
        name: uiData.businessName,
        description: uiData.description,
        category: uiData.category,
        address: uiData.address,
        city: city,
        videoUrl: uiData.videoUrl || '',
        images: uiData.images || [],
    }
}

export function mapReviewUIToDatabase(uiData: {
    rating: number
    content: string
    title?: string
    tags?: string[]
    billUrl?: string
    businessId: string
}) {
    // Combine title and content, with tags if available
    let comment = uiData.content
    if (uiData.title) {
        comment = `${uiData.title}\n\n${uiData.content}`
    }
    if (uiData.tags && uiData.tags.length > 0) {
        comment += `\n\nTags: ${uiData.tags.join(', ')}`
    }

    return {
        rating: uiData.rating,
        comment: comment,
        billUrl: uiData.billUrl || '',
        businessId: uiData.businessId,
    }
}
