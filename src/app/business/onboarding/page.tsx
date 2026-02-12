import { BusinessOnboardingWizard } from "@/components/onboarding/onboarding-wizard"

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-muted/30 py-10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10 space-y-2">
                    <h1 className="text-3xl md:text-4xl font-bold">Welcome to Review First Business</h1>
                    <p className="text-muted-foreground text-lg">Let's get your profile set up and ready for customers in minutes.</p>
                </div>

                <BusinessOnboardingWizard />
            </div>
        </div>
    )
}
