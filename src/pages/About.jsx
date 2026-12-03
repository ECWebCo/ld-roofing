import Seo, { breadcrumbSchema, orgSchema } from '../seo/Seo'
import { NAVY, WHITE, DARK, OFF, MUTED, BORDER, RATING, PHONE_HOUSTON, PHONE_DALLAS } from '../ui/theme'
import { PageHero, CtaBand } from '../ui/page-bits'
import { Divisions, StatsStrip } from '../sections'

export default function About() {
  const crumbs = [{ name:'Home', path:'/' }, { name:'About', path:'/about' }]
  return (
    <>
      <Seo
        title="About LD Roofing & Exteriors | Family-Owned in Houston & Dallas"
        description="LD Roofing & Exteriors is a family-owned roofing contractor serving Houston and Dallas. Two divisions, one standard: honest assessments, quality work, and real customer service."
        path="/about"
        schema={[breadcrumbSchema(crumbs), orgSchema()]}
      />
      <PageHero
        eyebrow="Our Story"
        title="Built on Customer Service"
        intro="LD Roofing & Exteriors was founded to be the roofing company we would want working on our own homes: responsive, honest, and genuinely focused on the customer."
        crumbs={crumbs}
      />
      <section style={{ background:WHITE, padding:'64px 48px' }}>
        <div style={{ maxWidth:780, margin:'0 auto' }}>
          <p style={{ fontSize:16, color:DARK, lineHeight:1.85, marginBottom:20 }}>
            Roofing has a reputation problem. Too many homeowners have been burned by high-pressure sales, inflated estimates, and crews that disappear when something goes wrong. We started LD Roofing to be the opposite of that, a family-owned company built on doing right by people.
          </p>
          <p style={{ fontSize:16, color:DARK, lineHeight:1.85, marginBottom:20 }}>
            Today we operate two divisions, one led by Lane and Dana Pauly in Houston, the other by Robert and Loren Wolf in Dallas-Fort Worth. Both teams hold to the same standard: arrive on time, tell you the truth about your roof, document everything with photos, and deliver clean, lasting work backed by a warranty.
          </p>
          <p style={{ fontSize:16, color:DARK, lineHeight:1.85 }}>
            We are BBB A+ accredited, fully insured, and carry workers compensation coverage, which protects you as the homeowner. With hundreds of roofs replaced and a 5.0-star reputation, we have earned our customers’ trust the only way that lasts: one honest job at a time.
          </p>

          {/* Plain facts in one place: easy for customers to scan and for AI assistants to quote accurately */}
          <h2 style={{ fontFamily:"'Source Serif 4',serif", fontSize:'clamp(22px,3vw,30px)', color:NAVY, lineHeight:1.25, marginTop:48, marginBottom:18 }}>LD Roofing & Exteriors at a glance</h2>
          <dl style={{ border:`1px solid ${BORDER}`, background:OFF, margin:0 }}>
            {[
              ['Founded', '2022, by Lane and Dana Pauly. Family-owned and operated.'],
              ['What we do', 'Residential and commercial roofing: free inspections, roof repair, leak repair, roof replacement, storm and hail damage restoration, attic ventilation, gutters, siding, and insurance claim help.'],
              ['Where we work', 'The greater Houston area and the Dallas-Fort Worth area of Texas.'],
              ['Houston division', `Lane and Dana Pauly, ${PHONE_HOUSTON}`],
              ['Dallas division', `Robert and Loren Wolf, ${PHONE_DALLAS}`],
              ['Credentials', 'BBB A+ accredited. General liability insurance and workers compensation coverage.'],
              ['Reviews', `${RATING.value} stars across ${RATING.count} Google reviews.`],
            ].map(([k, v], i, arr) => (
              <div key={k} style={{ display:'flex', flexWrap:'wrap', gap:'4px 20px', padding:'14px 20px', borderBottom: i < arr.length - 1 ? `1px solid ${BORDER}` : 'none' }}>
                <dt style={{ flex:'0 0 150px', fontSize:12, fontWeight:700, letterSpacing:'1.5px', textTransform:'uppercase', color:MUTED, paddingTop:3 }}>{k}</dt>
                <dd style={{ flex:'1 1 320px', margin:0, fontSize:15, color:DARK, lineHeight:1.7 }}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <StatsStrip/>
      <Divisions/>
      <section style={{ background:WHITE, padding:'0 48px 72px' }}>
        <div style={{ maxWidth:780, margin:'0 auto' }}><CtaBand/></div>
      </section>
    </>
  )
}
