import { z } from "zod"

export const ReviewSchema = z.object({
    // Step 1: Rating
    rating: z.number().min(1, "Please select at least 1 star").max(5),
    tags: z.array(z.string()).min(1, "Select at least one tag"),

    // Step 2: Content
    title: z.string().min(3, "Title must be at least 3 characters").optional(),
    content: z.string().min(10, "Review must be at least 10 characters"),
    media: z.array(z.any()).optional(),

    // Step 3: Verification
    billImage: z.any().optional(),
    visitDate: z.date().optional(),

    // Step 4: Success (Output only)
})

export type ReviewData = z.infer<typeof ReviewSchema>

export interface ReviewStepProps {
    data: Partial<ReviewData>
    updateData: (data: Partial<ReviewData>) => void
    onNext: () => void
    onBack: () => void
}
