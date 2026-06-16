import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HeroSection from '@/components/landing/HeroSection'
import StatsSection from '@/components/landing/StatsSection'
import ProblemSection from '@/components/landing/ProblemSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import FeaturesSection from '@/components/landing/FeaturesSection'
import TestimonialsSection from '@/components/landing/TestimonialsSection'
import FAQSection from '@/components/landing/FAQSection'
import CTASection from '@/components/landing/CTASection'

export const metadata = {
  title: 'Resume AI - AI Application Kit for Indian Job Seekers',
  description: 'Tailored resume + cover letter generator with ATS optimization, job tracker, and design studio.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-primary">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <ProblemSection />
        <HowItWorksSection />
        <FeaturesSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}