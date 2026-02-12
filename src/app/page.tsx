import HeroSection from "@/components/home/hero-section"
import FeaturedPlaces from "@/components/home/featured-places"
import TrendingWalkthroughs from "@/components/home/trending-walkthroughs"
import CategoriesSection from "@/components/home/categories-section"
import UpcomingEvents from "@/components/home/upcoming-events"
import RewardsSection from "@/components/home/rewards-section"
import HowItWorks from "@/components/home/how-it-works"
import BusinessCTA from "@/components/home/business-cta"
import Testimonials from "@/components/home/testimonials"
import { AppDownload, Newsletter } from "@/components/home/footer-polish"
import TopRated from "@/components/home/top-rated"
import InfluencerPicks from "@/components/home/influencer-picks"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />

      <div className="space-y-0">
        <CategoriesSection />
        <FeaturedPlaces />
        <TopRated />
        <TrendingWalkthroughs />
        <InfluencerPicks />
        <UpcomingEvents />
        <RewardsSection />
        <HowItWorks />
        <Testimonials />
        <BusinessCTA />
        <AppDownload />
        <Newsletter />
      </div>
    </main>
  )
}
