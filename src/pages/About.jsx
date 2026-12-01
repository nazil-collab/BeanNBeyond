import { PageHeader } from '../components/common/SectionHeading'
import AboutSection from '../components/sections/About'
import CTA from '../components/sections/CTA'
import aboutImage from '../assets/images/about-image.jpg'

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="our story"
        title="More than a coffee stop"
        text="A warm corner of Kondotty for good food, cool drinks and long conversations."
        image={aboutImage}
      />
      <AboutSection full />
      <CTA />
    </>
  )
}
