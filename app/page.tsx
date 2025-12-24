import Navbar from '@/components/Navbar'
import Hero from '@/components/sections/Hero'
import CoreCapabilities from '@/components/sections/CoreCapabilities'
import HowWeBuild from '@/components/sections/HowWeBuild'
import ProofProducts from '@/components/sections/ProofProducts'
import Philosophy from '@/components/sections/Philosophy'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <CoreCapabilities />
      <HowWeBuild />
      <ProofProducts />
      <Philosophy />
      <Footer />
    </main>
  )
}



