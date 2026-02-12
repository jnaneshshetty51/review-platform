import { z } from "zod"

export const BusinessOnboardingSchema = z.object({
    // Step 1: Basic Info
    businessName: z.string().min(2, "Business name is required"),
    category: z.string().min(1, "Category is required"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    address: z.string().min(5, "Address is required"),
    phone: z.string().min(10, "Valid phone number required"),
    website: z.string().optional().or(z.literal("")),

    // Step 2: Verification
    registrationNumber: z.string().optional(),
    verificationDocument: z.any().optional(),

    // Step 3: Media
    logo: z.any().optional(),
    coverImage: z.any().optional(),
    videoHeader: z.any().optional(),

    // Step 4: Plan
    plan: z.enum(["Free", "Premium", "Marketing"]).default("Free"),

    // Step 5: Owner/Review
    ownerName: z.string().optional(),
})

export type BusinessOnboardingData = z.infer<typeof BusinessOnboardingSchema>

export interface OnboardingStepProps {
    data: Partial<BusinessOnboardingData>
    updateData: (data: Partial<BusinessOnboardingData>) => void
    onNext: () => void
    onBack?: () => void
}
