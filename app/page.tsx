import About from '@/components/About'
import CTA from '@/components/CTA'
import FAQ from '@/components/FAQ'
import Gallery from '@/components/Gallery'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Messages from '@/components/Messages'
import SupportAndActivities from '@/components/SupportAndActivities'

const page = () => {
  return (
    <div className="flex flex-col gap-0 min-h-screen bg-[var(--bg-main)]">
      <Hero />
      <About />
      <HowItWorks />
      <FAQ />
      <Messages />
      <SupportAndActivities />
      <Gallery />
      <CTA />
    </div>
  )
}

export default page