// Generates dist/llms.txt: a plain-language summary of the business and site
// for AI assistants (ChatGPT, Claude, Perplexity). Built from the same data as
// the pages, so it never drifts. Runs after the site build.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

import { SERVICES } from '../src/data/services.js'
import { ROOF_TYPES } from '../src/data/roofTypes.js'
import { CITIES, COUNTIES, placeName } from '../src/data/locations.js'
import { RATING, PHONE_HOUSTON, PHONE_DALLAS, EMAIL, SITE_URL } from '../src/ui/theme.js'

const distDir = resolve(dirname(fileURLToPath(import.meta.url)), '../dist')
const cities = (metro) => CITIES.filter(c => c.metro === metro)
const cityLine = (c) => `- [Roofing in ${placeName(c)}](${SITE_URL}/service-areas/${c.slug}): ${c.county}`

const txt = `# LD Roofing & Exteriors

> LD Roofing & Exteriors is a family-owned residential and commercial roofing contractor in Texas, founded in 2022 by Lane and Dana Pauly. It serves the greater Houston area and the Dallas-Fort Worth area through two divisions, and offers free roof inspections, roof repair, roof replacement, storm and hail damage restoration, and insurance claim help.

## Key facts

- Business name: LD Roofing & Exteriors (LD Roofing & Exteriors, LLC)
- Type: Roofing contractor, residential and commercial
- Founded: 2022, family-owned
- Houston division: Lane and Dana Pauly, ${PHONE_HOUSTON}
- Dallas-Fort Worth division: Robert and Loren Wolf, ${PHONE_DALLAS}
- Email: ${EMAIL}
- Rating: ${RATING.value} stars across ${RATING.count} Google reviews
- Credentials: BBB A+ accredited, general liability insurance, workers compensation coverage
- Roof inspections are free with no obligation
- Most residential roof replacements take one to two days
- Works with insurance carriers on storm and hail claims; in most approved claims the homeowner pays only the deductible
- Website: ${SITE_URL}

## Services

${SERVICES.map(s => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.short}`).join('\n')}

## Roof types installed

${ROOF_TYPES.map(r => `- [${r.name}](${SITE_URL}/roof-types/${r.slug}): typical lifespan ${r.life}. Best for: ${r.good}.`).join('\n')}

## Service areas: Greater Houston

${cities('houston').map(cityLine).join('\n')}

## Service areas: Dallas-Fort Worth

${cities('dallas').map(cityLine).join('\n')}

## Counties served

${COUNTIES.map(c => `- [${c.name}](${SITE_URL}/service-areas/${c.slug})`).join('\n')}

## More

- [About the company](${SITE_URL}/about)
- [Frequently asked questions](${SITE_URL}/faq)
- [Customer reviews](${SITE_URL}/reviews)
- [Our process](${SITE_URL}/process)
- [Financing](${SITE_URL}/financing)
- [Contact and free inspection request](${SITE_URL}/contact)
- [Roofing blog](${SITE_URL}/blog)
`

writeFileSync(resolve(distDir, 'llms.txt'), txt)
console.log(`✓ llms.txt written (${txt.length} chars)`)
