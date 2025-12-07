import Hero from '@/components/sections/Hero'
import TrustedPartners from '@/components/sections/TrustedPartners'
import Industries from '@/components/sections/Industries'
import Services from '@/components/sections/Services'
import WhyItMatters from '@/components/sections/WhyItMatters'
import Benefits from '@/components/sections/Benefits'
import HowItWorks from '@/components/sections/HowItWorks'
import WhoWeAre from '@/components/sections/WhoWeAre'
import FAQs from '@/components/sections/FAQs'
import BlogPreview from '@/components/sections/BlogPreview'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <TrustedPartners />
      <Industries />
      <Services />
      <WhyItMatters />
      <Benefits />
      <HowItWorks />
      <WhoWeAre />
      <FAQs />
      <BlogPreview />
      <Footer />
    </main>
  )
}

