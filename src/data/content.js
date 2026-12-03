// ─── Shared site content (reviews, stats, gallery, process) ──────────────────
import { RATING } from '../ui/theme.js'
import { CITY_COUNT } from './locations.js'

export const REVIEWS = [
  { name:'Rick', role:'Business Owner', stars:5, text:'"LD Roofing & Exteriors are the most professional and friendly contractors I have ever worked with. Top quality work and great pricing. Lane the owner really cares about helping his clients."' },
  { name:'Jason', role:'Homeowner, Houston', stars:5, text:'"Lane was superb. He kept us informed and was timely along the way. We will certainly use his service again and recommend LD Roofing and Exteriors."' },
  { name:'Ruben', role:'Property Manager', stars:5, text:'"LD Roofing offered a free roof assessment after a hailstorm. Very professional, provided full assistance with our claim process. Our roof was completed in a single day."' },
  { name:'ABNB Owner', role:'Airbnb Host', stars:5, text:'"Lane sent progress photos throughout and made the whole process seamless. It was important they finished the same day, they did, and left everything spotless."' },
  { name:'Robert', role:'Homeowner, Dallas', stars:5, text:'"Robert Wolf was a great communicator, quick to answer questions and walk us through everything. Could not be happier with how the project turned out."' },
]

export const STATS = [
  { num: 500, suffix:'+', label:'Roofs Replaced' },
  { num: 10,  suffix:'+', label:'Years of Experience' },
  { num: RATING.count, suffix:'', label:'5-Star Reviews' },
  { num: CITY_COUNT, suffix:'', label:'Cities Served' },
]

// Real drone photos of LD Roofing jobs, mixed with real commercial project shots.
export const GALLERY = [
  { src:'/photos/aerial-2story-pool.jpg', label:'Full Roof Replacement' },
  { src:'/photos/gallery-commercial-dallas.jpg', label:'Commercial Project, Dallas' },
  { src:'/photos/aerial-tan-ranch.jpg', label:'Residential Reroof' },
  { src:'/photos/aerial-craftsmanship.jpg', label:'New Roof, Up Close' },
  { src:'/photos/gallery-commercial-flat-dfw.jpg', label:'Commercial Flat Roof, DFW' },
  { src:'/photos/aerial-charcoal.jpg', label:'Charcoal Shingle Roof' },
  { src:'/photos/aerial-blue-hip.jpg', label:'Hip Roof Replacement' },
  { src:'/photos/gallery-commercial-install-houston.jpg', label:'Commercial Install, Houston' },
  { src:'/photos/aerial-tan-wide.jpg', label:'Architectural Shingle Roof' },
]

export const PROCESS = [
  { n:'01', title:'Free Inspection & Honest Assessment', desc:'Call or submit a form. We arrive on time, inspect thoroughly, document everything with photos, and explain exactly what we find, clearly and honestly.' },
  { n:'02', title:'Clear Estimate', desc:'You receive a detailed, itemized quote. No hidden fees, no high-pressure sales, no surprises. Financing and insurance-claim support available.' },
  { n:'03', title:'Expert Installation', desc:'Our certified crew works efficiently using the right materials for your roof and your budget, protecting your property throughout.' },
  { n:'04', title:'Final Walkthrough', desc:'We review the completed work with you and leave your property cleaner than we found it. Workmanship warranty included.' },
]
