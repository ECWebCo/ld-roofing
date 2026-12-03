import Seo, { orgSchema, faqSchema } from '../seo/Seo'
import { OFF } from '../ui/theme'
import { FaqAccordion } from '../ui/page-bits'
import { FAQS } from '../blog/faqs'
import {
  MetroProvider, Hero, StatsStrip, BeforeAfter, ServicesSection, FilmSection, RoofTypesSection,
  Divisions, Gallery, ProcessSection, ReviewsSection, ServiceAreasSection, CTA,
} from '../sections'

export default function Home() {
  return (
    <MetroProvider>
      <Seo
        title="LD Roofing & Exteriors | Houston & Dallas Roofing Contractor"
        description="Trusted residential and commercial roofing in Houston and Dallas. Free inspections, roof repair, roof replacement, attic venting. BBB A+ rated, fully insured."
        path="/"
        schema={[orgSchema(), faqSchema(FAQS)]}
      />
      <Hero/>
      <StatsStrip/>
      <BeforeAfter/>
      <ServicesSection/>
      <FilmSection/>
      <RoofTypesSection/>
      <Divisions/>
      <Gallery/>
      <ProcessSection/>
      <ReviewsSection/>
      <section className="ld-sec" style={{ background:OFF }}>
        <div style={{ maxWidth:860, margin:'0 auto' }}>
          <div className="ld-label">Questions</div>
          <h2 className="ld-h2" style={{ marginBottom:36 }}>What homeowners <em>ask us most.</em></h2>
          <FaqAccordion faqs={FAQS} heading={null}/>
        </div>
      </section>
      <ServiceAreasSection/>
      <CTA/>
    </MetroProvider>
  )
}
