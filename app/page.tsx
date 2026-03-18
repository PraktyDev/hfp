import About from '@/components/About'
import CTA from '@/components/CTA'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Messages from '@/components/Messages'

const page = () => {
  return (
    <div className="flex flex-col gap-0 min-h-screen bg-[#1e1f22]">
      <Hero />
      <About />
      <HowItWorks />
      <Messages />
      <CTA />
    </div>
  )
}

export default page