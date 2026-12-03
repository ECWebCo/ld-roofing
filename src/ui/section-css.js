import { NAVY, ORANGE, ORANGE2, BORDER, OFF } from './theme'

// Shared CSS for the home sections (hover states, responsive rules, motion).
// Rendered once from Layout so sections reused on other pages get it too.
export const SECTION_CSS = `
.ld-sec{padding:112px 48px}
.ld-wrap{max-width:1200px;margin:0 auto}
.ld-label{font-size:14px;font-weight:600;color:${ORANGE};margin-bottom:14px}
.ld-h2{font-family:'Source Serif 4',serif;font-weight:600;font-size:clamp(32px,4.2vw,52px);line-height:1.06;letter-spacing:-0.02em;color:${NAVY}}
.ld-h2 em{font-style:italic;font-weight:400}
.ld-lede{font-size:17px;line-height:1.75;color:#4B5563;margin-top:18px;max-width:520px}

.ld-pill{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:999px;padding:15px 26px;font:600 15px 'Barlow',sans-serif;cursor:pointer;border:1px solid transparent;text-decoration:none;white-space:nowrap;transition:transform .2s ease,background .2s ease,border-color .2s ease,color .2s ease}
.ld-pill svg{transition:transform .2s ease;flex-shrink:0}
.ld-pill:hover{transform:translateY(-1px)}
.ld-pill:hover svg{transform:translateX(3px)}
.ld-pill:active{transform:translateY(0)}
.ld-pill--orange{background:${ORANGE};color:#fff}
.ld-pill--orange:hover{background:${ORANGE2}}
.ld-pill--navy{background:${NAVY};color:#fff}
.ld-pill--navy:hover{background:#17306c}
.ld-pill--glass{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.5);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.ld-pill--glass:hover{background:rgba(255,255,255,.22)}
.ld-pill--line{background:transparent;color:${NAVY};border-color:#CFCBC2}
.ld-pill--line:hover{border-color:${NAVY}}
.ld-round{width:48px;height:48px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;border:1px solid #CFCBC2;background:#fff;color:${NAVY};transition:background .2s ease,color .2s ease,border-color .2s ease}
.ld-round:hover{background:${NAVY};color:#fff;border-color:${NAVY}}
.ld-round:disabled{opacity:.35;cursor:default;background:#fff;color:${NAVY};border-color:#CFCBC2}
.ld-sec button:focus-visible,.ld-sec a:focus-visible,.ld-hero button:focus-visible,.ld-hero a:focus-visible,.ld-hero input:focus-visible{outline:2px solid ${ORANGE};outline-offset:3px}

/* Hero */
.ld-hero{position:relative;min-height:max(100svh,760px);display:flex;align-items:center;background:#15181d;overflow:hidden;border-radius:0 0 36px 36px}
.ld-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.4s ease}
.ld-hero-img.is-on{opacity:1;animation:ldKen 9s ease-out forwards}
@keyframes ldKen{from{transform:scale(1)}to{transform:scale(1.07)}}
.ld-hero-grid{display:grid;grid-template-columns:minmax(0,1fr) 420px;gap:64px;align-items:center}
.ld-seg{display:inline-flex;padding:4px;border-radius:999px;background:rgba(255,255,255,.14);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28)}
.ld-seg button{border:none;background:transparent;color:rgba(255,255,255,.85);font:600 13.5px 'Barlow',sans-serif;padding:8px 16px;border-radius:999px;cursor:pointer;transition:background .25s ease,color .25s ease}
.ld-seg button[aria-pressed="true"]{background:#fff;color:${NAVY}}
.ld-seg--light{background:${OFF};border-color:${BORDER};backdrop-filter:none}
.ld-seg--light button{color:#4B5563}
.ld-seg--light button[aria-pressed="true"]{background:${NAVY};color:#fff}
.ld-dot{height:4px;border-radius:4px;border:none;padding:0;cursor:pointer;background:rgba(255,255,255,.4);transition:width .4s ease,background .4s ease;width:22px}
.ld-dot[aria-current="true"]{width:54px;background:#fff}

/* Roof check card */
.ld-check{background:#fff;border-radius:26px;padding:28px;box-shadow:0 30px 80px rgba(0,0,0,.35)}
.ld-opt{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;background:#fff;border:1px solid ${BORDER};border-radius:14px;padding:14px 16px;font:600 15.5px 'Barlow',sans-serif;color:${NAVY};cursor:pointer;margin-bottom:8px;transition:border-color .2s ease,background .2s ease,transform .2s ease}
.ld-opt:hover{border-color:${NAVY};background:${OFF};transform:translateX(3px)}
.ld-opt svg{color:${ORANGE};flex-shrink:0}
.ld-field{width:100%;padding:13px 15px;font:400 15px 'Barlow',sans-serif;border:1px solid ${BORDER};border-radius:12px;outline:none;background:#fff;color:#0D0D0D;margin-bottom:10px;transition:border-color .2s ease}
.ld-field:focus{border-color:${NAVY}}

/* Stats */
.ld-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:0}
.ld-stat{padding:6px 28px;border-left:1px solid ${BORDER}}
.ld-stat:first-child{border-left:none;padding-left:0}

/* Before / after */
.ld-ba-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:72px;align-items:center}
.ld-ba{position:relative;border-radius:24px;overflow:hidden;aspect-ratio:4/3;cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none;background:#ddd}
.ld-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
.ld-ba-tag{position:absolute;top:16px;font:600 12.5px 'Barlow',sans-serif;color:#fff;background:rgba(13,13,13,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:6px 12px;border-radius:999px;pointer-events:none}
.ld-ba-handle{position:absolute;top:0;bottom:0;width:2px;background:#fff;transform:translateX(-1px);pointer-events:none}
.ld-ba-knob{position:absolute;top:50%;left:50%;width:46px;height:46px;border-radius:50%;background:#fff;color:${NAVY};transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,.3);pointer-events:auto;border:none;cursor:ew-resize}

/* Services */
.ld-svc-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:72px;align-items:start}
.ld-svc-row{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:20px 0;border-bottom:1px solid ${BORDER};text-decoration:none;color:${NAVY};transition:padding .25s ease,opacity .25s ease}
.ld-svc-row h3{font-family:'Source Serif 4',serif;font-weight:400;font-size:clamp(22px,2.4vw,30px);line-height:1.15;letter-spacing:-0.01em}
.ld-svc-row p{display:none;font-size:14.5px;color:#4B5563;line-height:1.6;margin-top:6px}
.ld-svc-row svg{color:${ORANGE};opacity:0;transform:translateX(-8px);transition:opacity .25s ease,transform .25s ease;flex-shrink:0}
.ld-svc-list.has-active .ld-svc-row{opacity:.5}
.ld-svc-list.has-active .ld-svc-row.is-active{opacity:1;padding-left:10px}
.ld-svc-row.is-active svg{opacity:1;transform:none}
.ld-svc-preview{position:sticky;top:120px}

/* Film */
.ld-film{background:${NAVY};border-radius:36px;margin:0 24px;padding:88px 64px;color:#fff}
.ld-film-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:64px;align-items:center;max-width:1152px;margin:0 auto}
.ld-clip{position:relative;border-radius:22px;overflow:hidden;background:#0b1020;aspect-ratio:16/9}
.ld-clip video{width:100%;height:100%;object-fit:cover;display:block}
.ld-clip-bar{position:absolute;left:14px;right:14px;bottom:14px;display:flex;align-items:center;gap:12px}
.ld-clip-btn{width:42px;height:42px;border-radius:50%;border:none;background:rgba(255,255,255,.92);color:${NAVY};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .2s ease}
.ld-clip-btn:hover{transform:scale(1.06)}
.ld-clip-track{flex:1;height:22px;display:flex;align-items:center;cursor:pointer}
.ld-clip-track i{display:block;width:100%;height:4px;border-radius:4px;background:rgba(255,255,255,.35);overflow:hidden}
.ld-clip-track b{display:block;height:100%;background:#fff;border-radius:4px}

/* Roof type rail */
.ld-rail{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:48px;padding:4px 48px 24px;margin:0 -48px;scrollbar-width:none;cursor:grab}
.ld-rail::-webkit-scrollbar{display:none}
.ld-rail.is-drag{cursor:grabbing;scroll-snap-type:none}
.ld-rt{position:relative;flex:0 0 clamp(240px,24vw,300px);aspect-ratio:3/4;border-radius:22px;overflow:hidden;scroll-snap-align:start;text-decoration:none;background:${NAVY};-webkit-user-drag:none}
.ld-rt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s ease;pointer-events:none}
.ld-rt:hover img{transform:scale(1.06)}
.ld-rt-more{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:#fff;opacity:0;transform:translateY(6px);transition:opacity .3s ease,transform .3s ease}
.ld-rt:hover .ld-rt-more,.ld-rt:focus-visible .ld-rt-more{opacity:1;transform:none}

/* Families */
.ld-fam{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.ld-fam-card{display:grid;grid-template-columns:200px 1fr;gap:26px;align-items:center;background:#fff;border-radius:24px;padding:22px;border:1px solid ${BORDER};transition:border-color .3s ease,box-shadow .3s ease}
.ld-fam-card.is-near{border-color:${NAVY};box-shadow:0 18px 50px rgba(15,31,75,.10)}
.ld-fam-card img{width:200px;height:230px;object-fit:cover;object-position:center top;border-radius:16px}

/* Gallery */
.ld-gal{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:clamp(150px,15vw,220px);gap:14px}
.ld-gal-cell{position:relative;overflow:hidden;border-radius:18px;border:none;padding:0;cursor:zoom-in;background:#ddd;display:block}
.ld-gal-cell img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s ease}
.ld-gal-cell:hover img{transform:scale(1.05)}
.ld-gal-cap{position:absolute;left:12px;bottom:12px;font:600 12.5px 'Barlow',sans-serif;color:#fff;background:rgba(13,13,13,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:6px 12px;border-radius:999px;opacity:0;transform:translateY(6px);transition:opacity .3s ease,transform .3s ease}
.ld-gal-cell:hover .ld-gal-cap,.ld-gal-cell:focus-visible .ld-gal-cap{opacity:1;transform:none}
.ld-lightbox{position:fixed;inset:0;z-index:900;background:rgba(8,10,14,.92);display:flex;align-items:center;justify-content:center;padding:24px;animation:ldFade .2s ease}
.ld-lightbox img{max-width:min(1200px,100%);max-height:calc(100vh - 140px);border-radius:14px;object-fit:contain}
@keyframes ldFade{from{opacity:0}to{opacity:1}}

/* Process */
.ld-steps{display:flex;gap:14px;min-height:320px}
.ld-step{flex:1;border:none;text-align:left;cursor:pointer;border-radius:24px;padding:28px 26px;background:${OFF};color:${NAVY};font-family:inherit;display:flex;flex-direction:column;justify-content:space-between;transition:flex .5s cubic-bezier(.2,.7,.2,1),background .35s ease,color .35s ease;min-width:0;overflow:hidden}
.ld-step.is-on{flex:2.6;background:${NAVY};color:#fff}
.ld-step-desc{font-size:15.5px;line-height:1.7;color:rgba(255,255,255,.72);max-width:440px;opacity:0;max-height:0;transition:opacity .35s ease .12s}
.ld-step.is-on .ld-step-desc{opacity:1;max-height:none}

/* Reviews */
.ld-rev-grid{display:grid;grid-template-columns:300px 1fr;gap:80px;align-items:start}
.ld-quote{animation:ldQuote .5s ease both}
@keyframes ldQuote{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}

/* Area finder */
.ld-area-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:72px;align-items:start}
.ld-chip{display:inline-flex;align-items:center;font-size:14px;font-weight:500;color:${NAVY};text-decoration:none;background:#fff;border:1px solid ${BORDER};border-radius:999px;padding:9px 16px;transition:background .2s ease,color .2s ease,border-color .2s ease}
.ld-chip:hover{background:${NAVY};color:#fff;border-color:${NAVY}}

/* Closing panel */
.ld-close{position:relative;margin:0 24px 24px;border-radius:36px;overflow:hidden;background:#15181d;padding:120px 48px;text-align:center}

@media(max-width:1000px){
  .ld-hero-grid{grid-template-columns:1fr;gap:40px}
  .ld-ba-grid,.ld-svc-grid,.ld-film-grid,.ld-rev-grid,.ld-area-grid{grid-template-columns:1fr;gap:40px}
  .ld-svc-preview{display:none}
  .ld-svc-row p{display:block}
  .ld-svc-list.has-active .ld-svc-row{opacity:1}
  .ld-svc-list.has-active .ld-svc-row.is-active{padding-left:0}
  .ld-fam{grid-template-columns:1fr}
  .ld-film{padding:64px 40px}
}
@media(max-width:768px){
  .ld-sec{padding:72px 20px}
  .ld-hero{border-radius:0 0 24px 24px}
  .ld-stats{grid-template-columns:repeat(2,1fr);row-gap:32px}
  .ld-stat:nth-child(3){border-left:none;padding-left:0}
  .ld-film{margin:0 12px;padding:48px 22px;border-radius:26px}
  .ld-rail{padding:4px 20px 20px;margin:0 -20px;scroll-padding-left:20px}
  .ld-rt{flex-basis:72vw}
  .ld-fam-card{grid-template-columns:1fr}
  .ld-fam-card img{width:100%;height:260px}
  .ld-gal{grid-template-columns:repeat(2,1fr);grid-auto-rows:42vw}
  .ld-gal .ld-gal-wide{grid-column:span 2!important;grid-row:span 1!important}
  .ld-gal-cap{opacity:1;transform:none}
  .ld-steps{flex-direction:column;min-height:0}
  .ld-step,.ld-step.is-on{flex:none}
  .ld-step-desc{display:none}
  .ld-step.is-on .ld-step-desc{display:block}
  .ld-close{margin:0 12px 12px;border-radius:26px;padding:84px 24px}
}
@media(prefers-reduced-motion:reduce){
  .ld-hero-img.is-on{animation:none}
  .ld-pill,.ld-pill svg,.ld-opt,.ld-step,.ld-rt img,.ld-gal-cell img{transition:none}
}
`
