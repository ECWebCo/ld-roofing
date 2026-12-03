// ─── Service-area locations ──────────────────────────────────────────────────
// Every entry becomes a unique, indexable page at /service-areas/<slug>.
// `blurb` is a genuinely city/county-specific sentence or two so pages are NOT
// thin find-and-replace clones (which Google penalizes). `nearby` drives
// internal links between neighboring location pages.
//
//  kind:   'city' | 'county'
//  metro:  'houston' | 'dallas'  → selects the local phone number + map

export const CITIES = [
  // ── Houston metro ──────────────────────────────────────────────────────────
  { kind:'city', metro:'houston', name:'Houston', slug:'houston-tx', county:'Harris County',
    blurb:'As the largest city in Texas, Houston roofs battle Gulf humidity, hurricane-season winds, and intense summer heat. We help homeowners across every part of the city, from the Inner Loop to the suburbs, protect their homes against all of it.',
    nearby:['bellaire-tx','meyerland-houston-tx','sugar-land-tx','katy-tx','pearland-tx','cypress-tx','spring-tx','pasadena-tx'] },
  { kind:'city', metro:'houston', name:'Bellaire', slug:'bellaire-tx', county:'Harris County',
    blurb:'Bellaire is its own city inside Houston, known as the City of Homes. Original postwar ranch houses sit beside large custom builds under mature live oaks, and each kind of roof needs a different approach. We serve the whole city with inspections, repairs, and replacements.',
    nearby:['meyerland-houston-tx','houston-tx','sugar-land-tx','missouri-city-tx'] },
  // Meyerland is a Houston neighborhood, not a city: `neighborhood` keeps it out
  // of city counts and City schema, and `where` replaces the default "Name, TX".
  { kind:'city', neighborhood:true, where:'Meyerland, Houston', metro:'houston', name:'Meyerland', slug:'meyerland-houston-tx', county:'Harris County',
    blurb:'Meyerland is a southwest Houston neighborhood along Brays Bayou, built in the 1950s and 60s and known for its mid-century ranch homes. Many were raised or rebuilt after the floods of 2015 through 2017, so we work on everything from original low-pitched roofs to brand-new elevated builds.',
    nearby:['bellaire-tx','houston-tx','missouri-city-tx','sugar-land-tx'] },
  { kind:'city', metro:'houston', name:'Sugar Land', slug:'sugar-land-tx', county:'Fort Bend County',
    blurb:'Sugar Land’s established master-planned communities take pride in their curb appeal, and the right roof is a big part of it. We match materials and colors to your neighborhood’s standards while standing up to Fort Bend County’s heat and storms.',
    nearby:['houston-tx','missouri-city-tx','richmond-tx','katy-tx'] },
  { kind:'city', metro:'houston', name:'Katy', slug:'katy-tx', county:'Harris County',
    blurb:'Katy’s rapid growth means a mix of newer builds and homes now hitting the age where roofs need attention. We serve all of greater Katy across Harris, Fort Bend, and Waller counties with inspections, repairs, and replacements.',
    nearby:['houston-tx','sugar-land-tx','cypress-tx','richmond-tx'] },
  { kind:'city', metro:'houston', name:'The Woodlands', slug:'the-woodlands-tx', county:'Montgomery County',
    blurb:'The Woodlands’ famous tree canopy is beautiful, but overhanging limbs and falling debris are hard on roofs. We handle the resulting wear, plus the storm and hail damage common across Montgomery County.',
    nearby:['spring-tx','conroe-tx','houston-tx','cypress-tx'] },
  { kind:'city', metro:'houston', name:'Pearland', slug:'pearland-tx', county:'Brazoria County',
    blurb:'Pearland sits squarely in the path of Gulf storms moving inland, so wind and water resistance matter here. We help Brazoria and Harris county homeowners choose roofs built for it.',
    nearby:['houston-tx','friendswood-tx','league-city-tx','pasadena-tx'] },
  { kind:'city', metro:'houston', name:'Cypress', slug:'cypress-tx', county:'Harris County',
    blurb:'Cypress is one of the fastest-growing communities in northwest Harris County, full of homes whose builder-grade roofs are reaching the end of their first life. We inspect, repair, and replace across the area.',
    nearby:['houston-tx','katy-tx','spring-tx','tomball-tx'] },
  { kind:'city', metro:'houston', name:'Spring', slug:'spring-tx', county:'Harris County',
    blurb:'Spring straddles Harris and Montgomery counties, and its mature neighborhoods see plenty of storm and age-related roof wear. We serve the whole area with honest inspections and lasting work.',
    nearby:['the-woodlands-tx','cypress-tx','houston-tx','humble-tx'] },
  { kind:'city', metro:'houston', name:'League City', slug:'league-city-tx', county:'Galveston County',
    blurb:'Between Houston and Galveston Bay, League City roofs face coastal wind and salt air on top of the usual Texas heat. We help homeowners pick wind-rated systems that hold up near the water.',
    nearby:['friendswood-tx','pearland-tx','galveston-tx','houston-tx'] },
  { kind:'city', metro:'houston', name:'Galveston', slug:'galveston-tx', county:'Galveston County',
    blurb:'On the island, roofs take the full brunt of Gulf storms, salt air, and hurricane-force wind. Wind resistance and proper installation are non-negotiable here, and that is exactly what we deliver.',
    nearby:['league-city-tx','friendswood-tx','pearland-tx'] },
  { kind:'city', metro:'houston', name:'Conroe', slug:'conroe-tx', county:'Montgomery County',
    blurb:'Conroe and the Lake Conroe area mix established homes with fast new growth across Montgomery County. We handle everything from aging roofs to storm damage and new-construction-grade replacements.',
    nearby:['the-woodlands-tx','spring-tx','houston-tx'] },
  { kind:'city', metro:'houston', name:'Baytown', slug:'baytown-tx', county:'Harris County',
    blurb:'Baytown’s location on the bay means coastal wind and humidity are part of the equation for every roof. We serve Harris and Chambers county homeowners with durable, properly ventilated systems.',
    nearby:['houston-tx','pasadena-tx','league-city-tx'] },
  { kind:'city', metro:'houston', name:'Missouri City', slug:'missouri-city-tx', county:'Fort Bend County',
    blurb:'Missouri City’s established Fort Bend County neighborhoods value a clean, well-kept exterior. We help homeowners maintain it with quality repairs and replacements that match the community.',
    nearby:['sugar-land-tx','houston-tx','pearland-tx','richmond-tx'] },
  { kind:'city', metro:'houston', name:'Friendswood', slug:'friendswood-tx', county:'Galveston County',
    blurb:'Friendswood homeowners take real pride in their properties, and a quality roof is central to that. We deliver the craftsmanship and communication this community expects.',
    nearby:['league-city-tx','pearland-tx','houston-tx'] },
  { kind:'city', metro:'houston', name:'Pasadena', slug:'pasadena-tx', county:'Harris County',
    blurb:'Pasadena’s established Harris County neighborhoods have plenty of roofs ready for repair or replacement. We provide straightforward inspections and dependable work at fair prices.',
    nearby:['houston-tx','baytown-tx','pearland-tx'] },
  { kind:'city', metro:'houston', name:'Richmond', slug:'richmond-tx', county:'Fort Bend County',
    blurb:'Richmond and Rosenberg anchor a fast-growing stretch of Fort Bend County. We serve both newer subdivisions and older homes with inspections, repairs, and full replacements.',
    nearby:['sugar-land-tx','katy-tx','missouri-city-tx'] },
  { kind:'city', metro:'houston', name:'Tomball', slug:'tomball-tx', county:'Harris County',
    blurb:'Tomball blends small-town character with rapid suburban growth in northwest Harris County. We handle residential and light commercial roofing throughout the area.',
    nearby:['cypress-tx','spring-tx','the-woodlands-tx'] },
  { kind:'city', metro:'houston', name:'Humble', slug:'humble-tx', county:'Harris County',
    blurb:'Humble and the Atascocita area near Lake Houston see their share of storm and age-related roof wear. We respond quickly and fix problems at the source.',
    nearby:['spring-tx','houston-tx'] },

  // ── Dallas / Fort Worth metro ───────────────────────────────────────────────
  { kind:'city', metro:'dallas', name:'Dallas', slug:'dallas-tx', county:'Dallas County',
    blurb:'Dallas sits in the heart of one of the most hail-prone regions in the country. From historic homes in older neighborhoods to new builds, we help homeowners across the city protect against North Texas storms.',
    nearby:['fort-worth-tx','plano-tx','irving-tx','garland-tx','richardson-tx','mesquite-tx'] },
  { kind:'city', metro:'dallas', name:'Fort Worth', slug:'fort-worth-tx', county:'Tarrant County',
    blurb:'Fort Worth roofs face the same brutal North Texas hail and wind as the rest of the Metroplex. We serve homeowners and businesses across Tarrant County with inspections, repairs, and replacements.',
    nearby:['dallas-tx','arlington-tx','grand-prairie-tx','denton-tx'] },
  { kind:'city', metro:'dallas', name:'Plano', slug:'plano-tx', county:'Collin County',
    blurb:'Plano’s well-kept Collin County neighborhoods set a high bar for curb appeal, and severe hail rolls through regularly. We help homeowners restore and upgrade their roofs, often through insurance claims.',
    nearby:['frisco-tx','allen-tx','richardson-tx','mckinney-tx','dallas-tx'] },
  { kind:'city', metro:'dallas', name:'Frisco', slug:'frisco-tx', county:'Collin County',
    blurb:'Frisco’s explosive growth means thousands of homes whose original builder roofs are now aging, all in a county that takes frequent hail. We inspect, repair, and replace across the area.',
    nearby:['plano-tx','allen-tx','mckinney-tx','denton-tx'] },
  { kind:'city', metro:'dallas', name:'Allen', slug:'allen-tx', county:'Collin County',
    blurb:'Allen homeowners expect quality and communication, and North Texas hail keeps roofers busy here. We deliver both, with honest assessments and clean, lasting work.',
    nearby:['plano-tx','frisco-tx','mckinney-tx'] },
  { kind:'city', metro:'dallas', name:'McKinney', slug:'mckinney-tx', county:'Collin County',
    blurb:'McKinney mixes historic charm with fast new growth across Collin County. We serve both older homes and new subdivisions, and we are well-versed in the area’s frequent hail claims.',
    nearby:['allen-tx','frisco-tx','plano-tx'] },
  { kind:'city', metro:'dallas', name:'Arlington', slug:'arlington-tx', county:'Tarrant County',
    blurb:'Right between Dallas and Fort Worth, Arlington takes the full force of North Texas storms. We help Tarrant County homeowners with everything from leak repairs to full replacements.',
    nearby:['fort-worth-tx','grand-prairie-tx','dallas-tx','irving-tx'] },
  { kind:'city', metro:'dallas', name:'Irving', slug:'irving-tx', county:'Dallas County',
    blurb:'Irving’s central Dallas County location and mix of homes and businesses keep us busy with both residential and commercial roofing. We handle each with the same standard.',
    nearby:['dallas-tx','grand-prairie-tx','carrollton-tx','arlington-tx'] },
  { kind:'city', metro:'dallas', name:'Denton', slug:'denton-tx', county:'Denton County',
    blurb:'Denton anchors the fast-growing north end of the Metroplex and sees regular severe weather. We serve homeowners and businesses across Denton County with dependable roofing.',
    nearby:['frisco-tx','carrollton-tx','fort-worth-tx'] },
  { kind:'city', metro:'dallas', name:'Garland', slug:'garland-tx', county:'Dallas County',
    blurb:'Garland’s established Dallas County neighborhoods have plenty of roofs ready for repair or replacement, and the area takes its share of hail. We provide honest, dependable work.',
    nearby:['dallas-tx','richardson-tx','mesquite-tx','rockwall-tx'] },
  { kind:'city', metro:'dallas', name:'Richardson', slug:'richardson-tx', county:'Dallas County',
    blurb:'Richardson’s mature neighborhoods straddle Dallas and Collin counties and see frequent hail. We help longtime homeowners protect and update their roofs.',
    nearby:['dallas-tx','plano-tx','garland-tx'] },
  { kind:'city', metro:'dallas', name:'Carrollton', slug:'carrollton-tx', county:'Dallas County',
    blurb:'Carrollton spans Dallas, Denton, and Collin counties, with a mix of established homes that regularly need roof attention after North Texas storms. We serve the whole area.',
    nearby:['dallas-tx','denton-tx','irving-tx'] },
  { kind:'city', metro:'dallas', name:'Mesquite', slug:'mesquite-tx', county:'Dallas County',
    blurb:'Mesquite’s established east Dallas County neighborhoods see steady demand for roof repair and replacement. We deliver fair pricing and quality workmanship.',
    nearby:['dallas-tx','garland-tx','rockwall-tx'] },
  { kind:'city', metro:'dallas', name:'Grand Prairie', slug:'grand-prairie-tx', county:'Tarrant County',
    blurb:'Stretching between Dallas and Fort Worth, Grand Prairie takes the full brunt of Metroplex hail and wind. We serve Dallas and Tarrant county homeowners with inspections, repairs, and replacements.',
    nearby:['arlington-tx','irving-tx','fort-worth-tx','dallas-tx'] },
  { kind:'city', metro:'dallas', name:'Rockwall', slug:'rockwall-tx', county:'Rockwall County',
    blurb:'Rockwall’s lakeside communities east of Dallas value curb appeal and take their share of severe storms. We help homeowners across Rockwall County with quality roofing.',
    nearby:['mesquite-tx','garland-tx','dallas-tx'] },
  { kind:'city', metro:'dallas', name:'Waco', slug:'waco-tx', county:'McLennan County',
    blurb:'Between Dallas and Austin, Waco and greater McLennan County see frequent severe weather. We bring the same honest, quality roofing we are known for in the Metroplex.',
    nearby:['dallas-tx'] },
  { kind:'city', metro:'dallas', name:'Tyler', slug:'tyler-tx', county:'Smith County',
    blurb:'In the heart of East Texas, Tyler and Smith County see heavy storms and a lot of mature tree cover that is hard on roofs. We serve the area with dependable repairs and replacements.',
    nearby:['dallas-tx'] },
]

export const COUNTIES = [
  // ── Houston metro ──
  { kind:'county', metro:'houston', name:'Harris County', slug:'harris-county-tx',
    blurb:'Harris County is home to Houston and millions of homeowners facing Gulf humidity, hurricane-season wind, and relentless summer heat. We serve communities across the county with residential and commercial roofing.',
    cities:['Houston','Bellaire','Katy','Cypress','Spring','Pasadena','Baytown','Tomball','Humble'] },
  { kind:'county', metro:'houston', name:'Fort Bend County', slug:'fort-bend-county-tx',
    blurb:'One of the fastest-growing counties in the nation, Fort Bend blends established master-planned communities with rapid new construction. We serve homeowners throughout the county.',
    cities:['Sugar Land','Missouri City','Richmond','Katy'] },
  { kind:'county', metro:'houston', name:'Montgomery County', slug:'montgomery-county-tx',
    blurb:'North of Houston, Montgomery County mixes the wooded communities of The Woodlands and Conroe with fast suburban growth. We handle the roofing challenges that come with both.',
    cities:['The Woodlands','Conroe','Spring'] },
  { kind:'county', metro:'houston', name:'Galveston County', slug:'galveston-county-tx',
    blurb:'From the island to the bayside suburbs, Galveston County roofs face coastal wind, salt air, and hurricane risk. Wind-rated systems and proper installation are essential here.',
    cities:['Galveston','League City','Friendswood'] },
  { kind:'county', metro:'houston', name:'Brazoria County', slug:'brazoria-county-tx',
    blurb:'South of Houston and open to Gulf storms, Brazoria County demands roofs built for wind and water. We help homeowners across the county choose and install them.',
    cities:['Pearland'] },

  // ── Dallas / Fort Worth metro ──
  { kind:'county', metro:'dallas', name:'Dallas County', slug:'dallas-county-tx',
    blurb:'At the center of one of the most hail-prone regions in the country, Dallas County keeps roofers busy year-round. We serve homeowners and businesses across the county.',
    cities:['Dallas','Irving','Garland','Richardson','Carrollton','Mesquite','Grand Prairie'] },
  { kind:'county', metro:'dallas', name:'Tarrant County', slug:'tarrant-county-tx',
    blurb:'Anchored by Fort Worth and Arlington, Tarrant County takes the full force of North Texas hail and wind. We provide inspections, repairs, and replacements throughout.',
    cities:['Fort Worth','Arlington','Grand Prairie'] },
  { kind:'county', metro:'dallas', name:'Collin County', slug:'collin-county-tx',
    blurb:'Collin County’s booming, well-kept communities set a high bar for curb appeal and see frequent severe hail. We help homeowners restore and upgrade their roofs, often through insurance claims.',
    cities:['Plano','Frisco','Allen','McKinney'] },
  { kind:'county', metro:'dallas', name:'Denton County', slug:'denton-county-tx',
    blurb:'On the fast-growing north side of the Metroplex, Denton County mixes new construction with established homes, all exposed to regular North Texas storms. We serve the whole county.',
    cities:['Denton','Frisco','Carrollton'] },
  { kind:'county', metro:'dallas', name:'Rockwall County', slug:'rockwall-county-tx',
    blurb:'The smallest county in Texas by area, Rockwall’s lakeside communities east of Dallas value quality and curb appeal. We deliver both with dependable roofing.',
    cities:['Rockwall'] },
]

export const LOCATIONS = [...CITIES, ...COUNTIES]
export const getLocationBySlug = (slug) => LOCATIONS.find(l => l.slug === slug)
export const citiesByMetro = (metro) => CITIES.filter(c => c.metro === metro)
export const countiesByMetro = (metro) => COUNTIES.filter(c => c.metro === metro)
// Display name for a location: counties as-is, cities as "Name, TX", and
// neighborhoods by their own `where` (for example "Meyerland, Houston").
export const placeName = (l) => l.kind === 'county' ? l.name : (l.where || `${l.name}, TX`)
// Real cities only (neighborhood pages do not count as a city served).
export const CITY_COUNT = CITIES.filter(c => !c.neighborhood).length

// ─── Deep, city-specific content for priority pages ──────────────────────────
// These are the cities pulling the most Search Console impressions. The extra
// content targets the exact "roof repair / roof leak repair in <city>" queries
// they already rank for (page 2), to push them onto page 1. Genuinely local
// and unique per city — do not templatize.
export const CITY_DEEP = {
  'bellaire-tx': [
    { type:'h2', text:'Roofing for the City of Homes' },
    { type:'p', text:'Bellaire is an independent city of about 17,000 people surrounded by Houston, with its own city hall, its own building department, and a housing mix you will not find anywhere else nearby. Blocks of original 1950s ranch homes sit beside large two-story custom builds with steep, complex roofs, and nearly all of it is shaded by mature live oaks. That mix means no two Bellaire roofs call for the same plan.' },
    { type:'h3', text:'Roof repair in Bellaire' },
    { type:'p', text:'On Bellaire’s newer custom homes, repairs usually come down to the details: valleys, dormers, chimney flashing, and the places where roof planes meet. On the older ranch homes, it is more often aging shingles and worn pipe boots. Either way, we trace the problem to its source and fix that, not just the spot that shows.' },
    { type:'h3', text:'Roof leak repair in Bellaire' },
    { type:'p', text:'Heavy tree cover is part of Bellaire’s charm, and it is hard on roofs. Leaves and small limbs collect in valleys and gutters, hold moisture against the shingles, and push water sideways under the roofing in a hard Gulf downpour. We find the true entry point, stop the water, and show you what caused it so it does not come back.' },
    { type:'h3', text:'Roof replacement in Bellaire' },
    { type:'p', text:'Bellaire handles its own permitting, separate from the City of Houston, including a residential re-roof permit. We confirm what the city requires before any work starts, protect your landscaping and driveway during tear-off, and help you choose a roof that suits both the home and the street.' },
    { type:'callout', text:'Storms like Hurricane Beryl brought limbs down across Bellaire. If your roof has not been looked at since, a free, photo-documented inspection will show whether anything was missed.' },
  ],
  'meyerland-houston-tx': [
    { type:'h2', text:'Roofing for Meyerland homes, original and rebuilt' },
    { type:'p', text:'Meyerland dates to the mid-1950s and still has some of the best mid-century ranch homes in Houston, with long, low-pitched rooflines and wide overhangs. After the Memorial Day flood in 2015, the Tax Day flood in 2016, and Hurricane Harvey in 2017, many homes here were elevated or replaced with new raised builds. Today the neighborhood has both, often on the same block, and they need very different roofing work.' },
    { type:'h3', text:'Roof repair in Meyerland' },
    { type:'p', text:'A low-pitched roof sheds water more slowly, so small problems matter more. A lifted shingle, a cracked pipe boot, or tired flashing around a chimney can let water in during a long rain. We inspect the whole roof, document what we find with photos, and repair the cause.' },
    { type:'h3', text:'Roof leak repair in Meyerland' },
    { type:'p', text:'On a mid-century ranch, a ceiling stain often shows up well away from where the water got in, because water runs along the decking of a low-pitched roof before it drops. We trace the leak back to the real entry point and fix it properly, with fast response when a leak is active.' },
    { type:'h3', text:'Roof replacement and MCIA approval' },
    { type:'p', text:'Meyerland is deed restricted, and the Meyerland Community Improvement Association (MCIA) generally asks for written approval before a roof is replaced. The application calls for your roofer’s proposal showing the type of roof, the shingle, and the manufacturer warranty, and we put that together for you. Rules differ by section and are updated from time to time, so it is worth confirming the current requirements with the MCIA office before work starts.' },
    { type:'callout', text:'Not sure whether your Meyerland roof needs a repair or a full replacement? Our free, photo-documented inspection gives you a straight answer, with no pressure either way.' },
  ],
  'katy-tx': [
    { type:'h2', text:'Roofing built for Katy weather' },
    { type:'p', text:'Katy has grown from farmland into one of the largest master-planned suburbs in the country, which means thousands of homes built in the late 1990s and 2000s are now hitting the age where a builder-grade roof gives out. Add the Gulf Coast heat, heavy downpours, and tropical-season wind, and Katy roofs work hard. We serve all of greater Katy across Harris, Fort Bend, and Waller counties.' },
    { type:'h3', text:'Roof repair in Katy' },
    { type:'p', text:'Most Katy repair calls come down to wind-lifted or cracked shingles, worn flashing around chimneys and vents, and storm damage that is easy to miss from the ground. We trace the problem to its real source and fix it to last, not just patch the spot that shows.' },
    { type:'h3', text:'Roof leak repair in Katy' },
    { type:'p', text:'Katy’s heavy rain finds every weak point. A stain on your ceiling usually starts several feet away at a failed valley, pipe boot, or flashing joint. We find the true entry point, stop the water, and verify the fix, with emergency response available when a leak is active.' },
    { type:'callout', text:'Just had a storm roll through Katy? A free, photo-documented inspection is the smart first step before you file an insurance claim.' },
  ],
  'arlington-tx': [
    { type:'h2', text:'Roofing in the heart of North Texas hail country' },
    { type:'p', text:'Sitting dead center between Dallas and Fort Worth, Arlington takes the full force of the severe hail and straight-line wind North Texas is known for. From the established neighborhoods near the entertainment district to the newer developments on the south side, Arlington roofs see more hail events than almost anywhere in the country.' },
    { type:'h3', text:'Roof repair in Arlington' },
    { type:'p', text:'Hail bruising, wind-torn shingles, and damaged flashing are the usual culprits here. A lot of that damage is not visible from the ground, so our inspection documents everything with photos, which also gives you what you need if a storm claim makes sense.' },
    { type:'h3', text:'Roof leak repair in Arlington' },
    { type:'p', text:'When hail or wind compromises your roof, leaks follow with the next rain. We find the real entry point and repair it properly, and we can coordinate directly with your insurance carrier if the damage warrants a claim.' },
    { type:'callout', text:'Most approved storm claims in Arlington leave homeowners paying only their deductible. We will tell you honestly whether the damage justifies one.' },
  ],
  'grand-prairie-tx': [
    { type:'h2', text:'Roofing between Dallas and Fort Worth' },
    { type:'p', text:'Grand Prairie stretches across the middle of the Metroplex, spanning Dallas and Tarrant counties, which puts it squarely in the path of North Texas hail and wind. Its mix of established homes and newer subdivisions keeps our crews busy with everything from single-shingle repairs to full storm-damage replacements.' },
    { type:'h3', text:'Roof repair in Grand Prairie' },
    { type:'p', text:'We handle the wind-lifted shingles, cracked pipe boots, and hail damage that come with Metroplex weather. Every repair starts with finding the actual cause, not just treating the symptom.' },
    { type:'h3', text:'Roof leak repair in Grand Prairie' },
    { type:'p', text:'Leaks here usually trace back to storm-damaged flashing or valleys. We locate the source, deliver a lasting fix, and document everything in case an insurance claim is warranted.' },
  ],
  'galveston-tx': [
    { type:'h2', text:'Coastal roofing built for the island' },
    { type:'p', text:'On Galveston Island, roofs face what few others do: hurricane-force wind, wind-driven rain, and constant salt air. A roof that would last decades inland can fail fast here if it is not the right system installed the right way. Wind ratings and proper fastening are not optional on the coast, they are the whole game.' },
    { type:'h3', text:'Roof repair in Galveston' },
    { type:'p', text:'Salt air and coastal wind wear roofs faster, loosening fasteners and lifting edges. We repair the damage and make sure your roof is ready for the next storm season.' },
    { type:'h3', text:'Roof leak repair in Galveston' },
    { type:'p', text:'Wind-driven rain pushes water uphill and into places normal rain never reaches. We find those hidden entry points and seal them properly, with emergency response when a leak is active.' },
    { type:'callout', text:'Buying or selling on the island? A free roof inspection tells you exactly where the roof stands before you sign anything.' },
  ],
  'fort-worth-tx': [
    { type:'h2', text:'Roofing for Fort Worth and Tarrant County' },
    { type:'p', text:'Fort Worth sits in the same North Texas hail belt as the rest of the Metroplex, and its blend of historic homes, established neighborhoods, and fast-growing suburbs means every kind of roof is on the map. From a small repair to a full replacement, we bring the same standard to all of Tarrant County.' },
    { type:'h3', text:'Roof repair in Fort Worth' },
    { type:'p', text:'Hail and wind are the main drivers of repair here. We document damage with photos, fix the root cause, and give you an honest read on whether a repair or a claim is the smarter path.' },
    { type:'h3', text:'Roof leak repair in Fort Worth' },
    { type:'p', text:'We trace leaks to their true source, whether it is storm-damaged flashing, a worn boot, or a failing valley, and repair it to last.' },
  ],
  'tomball-tx': [
    { type:'h2', text:'Roofing for Tomball’s growing neighborhoods' },
    { type:'p', text:'Tomball has kept its small-town character while growing fast across northwest Harris and Montgomery counties. That growth means a mix of brand-new construction and established homes whose original roofs are now reaching the end of their first life, all under the same Gulf Coast heat and storms.' },
    { type:'h3', text:'Roof repair in Tomball' },
    { type:'p', text:'From aging builder-grade shingles to wind and storm damage, we diagnose the real issue and fix it right the first time.' },
    { type:'h3', text:'Roof leak repair in Tomball' },
    { type:'p', text:'Heavy Gulf rain finds weak flashing and worn boots. We locate the source, stop the water, and back the repair with a workmanship warranty.' },
  ],
  'carrollton-tx': [
    { type:'h2', text:'Roofing for Carrollton and the north Metroplex' },
    { type:'p', text:'Carrollton spans Dallas, Denton, and Collin counties on the north side of the Metroplex, where established neighborhoods regularly take North Texas hail and wind. Many homes here are at the age where a repair-or-replace decision comes up, and we help homeowners make the honest call.' },
    { type:'h3', text:'Roof repair in Carrollton' },
    { type:'p', text:'Hail bruising and wind-lifted shingles are the usual suspects. We document the damage and fix the cause, and we know the local claim process well.' },
    { type:'h3', text:'Roof leak repair in Carrollton' },
    { type:'p', text:'We find where the water actually gets in, repair it properly, and coordinate with your insurer if a storm is behind it.' },
  ],
  'garland-tx': [
    { type:'h2', text:'Roofing for Garland and east Dallas County' },
    { type:'p', text:'Garland’s established Dallas County neighborhoods have plenty of roofs ready for repair or replacement, and the area sees its share of the hail that rolls across North Texas. We deliver dependable work and honest assessments to homeowners across the city.' },
    { type:'h3', text:'Roof repair in Garland' },
    { type:'p', text:'We handle hail damage, wind-lifted shingles, and the leaks that follow a storm, always fixing the root cause rather than the symptom.' },
    { type:'h3', text:'Roof leak repair in Garland' },
    { type:'p', text:'A leak rarely starts where the stain appears. We trace it to the source and deliver a lasting repair, with emergency response available.' },
  ],
}


// ─── Extra, location-specific FAQs ───────────────────────────────────────────
// Shown ahead of the standard location FAQs and included in FAQPage schema.
// Keep these factual and hedged: local rules change.
export const CITY_FAQS = {
  'bellaire-tx': [
    { q:'Do I need a permit to replace a roof in Bellaire, TX?',
      a:'Bellaire has its own building department, separate from the City of Houston, and it issues a residential re-roof permit. Requirements can change, so we confirm the current rules with the city before work begins on your home.' },
    { q:'Do you work on both older ranch homes and newer custom homes in Bellaire?',
      a:'Yes. We repair and replace roofs on Bellaire’s original postwar ranch homes and on its newer two-story custom builds, including steep roofs with multiple valleys and dormers.' },
  ],
  'meyerland-houston-tx': [
    { q:'Do I need approval to replace a roof in Meyerland?',
      a:'In most cases, yes. Meyerland is deed restricted, and the Meyerland Community Improvement Association (MCIA) generally requires written approval before a roof is replaced. The application asks for your roofer’s proposal showing the roof type, shingle, and manufacturer warranty. Rules differ by section, so check with the MCIA office for your address.' },
    { q:'What roof colors are allowed in Meyerland?',
      a:'MCIA guidance has generally accepted shades of tan, brown, gray, black, and white, and has not accepted exposed-fastener metal panels. The rules differ by section and can change, so confirm with MCIA before you choose a color.' },
  ],
}
