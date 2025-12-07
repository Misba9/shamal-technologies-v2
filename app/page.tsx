import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import HowItWorks from '@/components/sections/HowItWorks'
import Industries from '@/components/sections/Industries'
import Benefits from '@/components/sections/Benefits'
import BlogPreview from '@/components/sections/BlogPreview'
import Gallery from '@/components/sections/Gallery'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Services />
      <HowItWorks />
      <Industries />
      <Benefits />
      <BlogPreview />
      <Gallery />
      <Footer />
    </main>
  )
}

