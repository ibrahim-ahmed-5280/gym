import useDocumentTitle from '../hooks/useDocumentTitle.js'
import HeroSection from '../components/home/HeroSection.jsx'
import StatsStrip from '../components/home/StatsStrip.jsx'
import BrandIntro from '../components/home/BrandIntro.jsx'
import FeaturedPrograms from '../components/home/FeaturedPrograms.jsx'
import MotivationBand from '../components/home/MotivationBand.jsx'
import WhyChoose from '../components/home/WhyChoose.jsx'
import TrainersPreview from '../components/home/TrainersPreview.jsx'
import MembershipPreview from '../components/home/MembershipPreview.jsx'
import TransformationStories from '../components/home/TransformationStories.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import BMIPreview from '../components/home/BMIPreview.jsx'
import FinalCTA from '../components/home/FinalCTA.jsx'

/**
 * Home — the signature experience.
 * COMPONENT COMPOSITION: the page is simply a list of section components,
 * each responsible for one part of the story. Dark and light sections
 * alternate to create an editorial rhythm.
 */
export default function Home() {
  useDocumentTitle(null)

  return (
    <>
      <HeroSection />
      <StatsStrip />
      <BrandIntro />
      <FeaturedPrograms />
      <MotivationBand />
      <WhyChoose />
      <TrainersPreview />
      <MembershipPreview />
      <TransformationStories />
      <Testimonials />
      <BMIPreview />
      <FinalCTA />
    </>
  )
}
