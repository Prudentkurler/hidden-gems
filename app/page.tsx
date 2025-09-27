import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "./_components/hero-section"
import { FeaturesSection } from "./_components/features-section"
import { FeaturedPlayersSection } from "./_components/featured-players-section"
import { StoryTimelineSection } from "./_components/story-timeline-section"
import { CTASection } from "./_components/cta-section"

// Mock user data - in real app this would come from auth
const mockUser = undefined // Changed to undefined to show the platform to non-authenticated users

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header user={mockUser} />
      
      <main>
        <HeroSection />
        <FeaturesSection />
        <FeaturedPlayersSection />
        <StoryTimelineSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}
