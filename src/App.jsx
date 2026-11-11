import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight, Phone, List, X, Plus, Minus, MagnifyingGlass, DownloadSimple, Check } from '@phosphor-icons/react';
import content from './content.json';

const image = (name) => `/images/${name}.webp`;
const categoryImages = ['saddletech', 'bentonite', 'arb', 'category-reinforcement', 'category-water', 'category-containment', 'category-downhole', 'hero'];
const categoryAlts = ['SaddleTech bag weights installed along a pipeline trench', 'Bentonite trench plug installed around a pipeline', 'Filled AquaRockBag units staged for erosion protection', 'Close-up of geogrid reinforcement material', 'Corrugated steel culverts staged in a supply yard', 'Geomembrane liner installed across a containment area', 'Plantae Environmental lost circulation material bags', 'Field workers in high-visibility PPE beside a protected construction work area'];
const categoryPaths = ['products/pipeline-integrity/', 'pipeline-integrity/bentonite/', 'products/environmental/', 'products/stabilization/', null, 'products/containment/', 'products/downhole/', 'products/construction-safety/'];
const industries = ['Oil & Gas', 'Pipeline', 'Civil Earthworks', 'Mining', 'Forestry', 'Rail'];
const industryPaths = ['oil-gas', 'pipeline', 'civil-earthworks', 'mining', 'forestry', 'rail'];
const nav = [['Products', '/products/'], ['Services', '/services/'], ['Industries', '/sectors/'], ['Resources', '/resources/'], ['About', '/about/']];

function Button({ children, href = '#quote', className = '', ...props }) {
  return <a className={`button ${className}`} href={href} {...props}>{children}<ArrowUpRight size={19} weight="regular" aria-hidden="true" /></a>;
}
function Motif({ outline = false, className = '' }) {
  return <img className={`brand-motif ${className}`} src={`/images/brand-symbol${outline ? '-outline' : ''}.svg`} alt="" aria-hidden="true" />;
}
function Header({ inner = false }) {
  const [open, setOpen] = useState(false);
  return <>
    <div className="utility"><div className="wrap"><span>Field-tested solutions. Western Canadian roots.</span><a href="tel:+15878185015"><Phone size={13} aria-hidden="true" />587-818-5015</a><a href="mailto:sales@centerfieldsupply.ca">sales@centerfieldsupply.ca</a></div></div>
    <header className="site-header"><div className="nav-wrap wrap">
      <a className="logo" href="/" aria-label="Centerfield Supply home"><img src={image('logo')} alt="Centerfield Supply" width="250" height="46" /></a>
      <nav className={open ? 'navigation is-open' : 'navigation'} id="main-navigation" aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} href={inner ? ({'#products':'/products/','#services':'/services/','#industries':'/sectors/','#resources':'/resources/','#about':'/about/'}[href] || href) : href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <a className="header-phone" href="tel:+15878185015" aria-label="Call Centerfield at 587-818-5015"><Phone size={19} aria-hidden="true" /><span>587-818-5015</span></a><Button href={inner ? '/contact/' : '#quote'} className="header-quote">Request a quote</Button>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X size={26} /> : <List size={26} />}</button>
    </div></header>
  </>;
}
function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <img className="hero-photo" src={image('centershield')} alt="Pipeline construction in a snow-covered Western Canadian landscape" fetchPriority="high" width="1600" height="1000" />
    <div className="hero-shade" /><Motif outline className="hero-motif" />
    <div className="hero-content wrap"><p className="eyebrow light">Nothing gets past Centerfield.</p><h1 id="hero-title">Field-proven materials.<br /><span>Project-ready support.</span></h1><p className="hero-description">Geosynthetics, environmental supply and pipeline integrity solutions. Practical expertise from specification to site.</p><div className="hero-actions"><Button>Request a quote</Button><a className="text-link" href="#products">Explore our products <ArrowRight size={22} aria-hidden="true" /></a></div></div>
    <div className="hero-index" aria-hidden="true"><span>Built for the realities of the field.</span></div>
  </section>;
}
function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const node = ref.current;
    let frame;
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / 1400, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <strong ref={ref} aria-label={`${value.toLocaleString('en-CA')}${suffix}`}><span aria-hidden="true">{display.toLocaleString('en-CA')}{suffix}</span></strong>;
}
function Proof() {
  return <div className="proof-bar"><div className="wrap proof-grid"><div><Counter value={200000} /><p>Bags of bentonite coordinated<span>Historical project supply</span></p></div><div><Counter value={140} suffix="+" /><p>Years of combined<span>industry experience</span></p></div><div className="proof-last"><span className="proof-symbol" aria-hidden="true"><Check size={32} weight="regular" /></span><p>Field + technical support<span>From product selection through delivery</span></p></div></div></div>;
}
function Intro() {
  return <section className="intro wrap section-space" id="specification"><div className="intro-copy"><p className="eyebrow">From specification to site</p><h2>The right solution has to work <span>beyond the page.</span></h2><div className="intro-detail"><p>Infrastructure teams make high-stakes decisions based on specifications. Real project conditions add another layer.</p><p>Availability. Installation. Weather. Access. Schedules. Centerfield helps you look at the full picture before the product gets to site.</p><a className="underlined-link" href="#about">Meet the people behind the product <ArrowUpRight size={19} /></a></div></div><div className="intro-field-photo"><img src={image('crew')} alt="Centerfield field crew handling pipeline bag weights in the yard" loading="lazy" width="1000" height="650" /></div><Motif className="intro-motif" /></section>;
}
function Products() {
  const [search, setSearch] = useState('');
  const filtered = content.categories.map((c, i) => ({ c, i })).filter(({ c }) => search.toLowerCase().trim().split(/\s+/).every(w => c.join(' ').toLowerCase().includes(w)));
  return <section id="products" className="products-section"><div className="wrap product-heading"><p className="eyebrow">Products for the whole site</p><h2>Whatever the challenge.<br />Find your solution.</h2><p>Know what you need? Start here. Working through the options? We’ll help you get to the right solution faster.</p><div className="product-search"><MagnifyingGlass size={22} aria-hidden="true" /><label className="sr-only" htmlFor="product-search">Search product categories</label><input id="product-search" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products, materials or applications" />{search && <button aria-label="Clear product search" onClick={() => setSearch('')}><X size={18} /></button>}</div>{search && <p className="search-status" role="status">{filtered.length} matching {filtered.length === 1 ? 'category' : 'categories'}</p>}</div>
      <div className={`product-mosaic ${search ? 'filtered' : ''}`}>
        {filtered.map(({ c: [name, description, examples], i }) => <article className={`product-pair product-${i}`} key={name}>
          <a className="product-photo" href={categoryPaths[i] ? `/${categoryPaths[i]}` : '#quote'} aria-label={`Explore ${name}`}><img src={image(categoryImages[i])} alt={categoryAlts[i]} loading="lazy" width="900" height="700" /></a>
          <div className="product-copy"><span className="product-number">{String(i + 1).padStart(2, '0')} / Products</span><h3><a href={categoryPaths[i] ? `/${categoryPaths[i]}` : '#quote'}>{name}</a></h3><p>{description}</p><p className="product-examples">{examples}.</p><a className="category-link" href={categoryPaths[i] ? `/${categoryPaths[i]}` : '#quote'}>{categoryPaths[i] ? 'Explore category' : 'Enquire about products'}<ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">: {name}</span></a></div>
        </article>)}
      </div>{filtered.length === 0 && <div className="empty-search wrap"><h3>Let’s find what you need.</h3><p>Try another search or tell us about your project.</p><button className="button" onClick={() => setSearch('')}>View all categories <ArrowRight size={18} /></button></div>}
    </section>;
}
const industryDescriptions = [
  'Pipeline integrity, environmental products and practical supply support.',
  'Protection, buoyancy control and material selection for demanding trench conditions.',
  'Geosynthetics, stabilization and erosion control for the realities of the site.',
  'Containment, environmental supply and site stability support.',
  'Erosion control, vegetation establishment and support for remote work.',
  'Reinforcement, drainage and environmental product options for infrastructure work.',
];
function Industries() {
  return <section className="site-matrix section-space" id="industries" aria-labelledby="industries-title"><div className="wrap"><div className="site-matrix-heading"><h2 id="industries-title">Built around<br />your industry.</h2><p>Practical product expertise for the work ahead.</p></div><div className="site-matrix-layout"><div className="site-matrix-image"><img src={image('kemano')} alt="Remote field work on mountainous terrain at Kemano in British Columbia" loading="lazy" width="1000" height="800" /></div><div className="site-matrix-sectors">{industries.map((name, i) => <a className="site-matrix-sector" key={name} href={`/sectors/${industryPaths[i]}/`}><div><h3>{name}</h3><ArrowUpRight size={24} aria-hidden="true" /></div><p>{industryDescriptions[i]}</p></a>)}</div></div><p className="site-matrix-note">Project support across Alberta, British Columbia and Saskatchewan. Environmental specialty products supplied Canada-wide.</p></div></section>;
}
function AquaRockBag() {
  return <section className="arb-section"><div className="arb-image"><img src={image('hero')} alt="Crews placing a filled AquaRockBag at Elora Gorge" loading="lazy" width="1500" height="1000" /></div><div className="arb-content"><p className="eyebrow">Exclusive Canadian distribution</p><h2>Put available<br /><span>rock to work.</span></h2><p className="feature-name">AquaRockBag®</p><p>Flexible, stone-filled erosion and scour protection for shorelines, waterways, bridges and culverts.</p><div className="arb-guidance"><h3>Expert guidance. Built in.</h3><p>Project-specific application and environmental guidance is included at no additional cost. We review site conditions, suitable available or off-spec fill, quantities and product options.</p><p className="fine-print">Materials, filling, delivery and installation are quoted separately.</p></div><Button href="/products/aquarockbag/">Explore AquaRockBag®</Button><Motif outline className="arb-motif" /></div></section>;
}
const specialised = [
  { name: 'CenterShield™', title: 'Pipeline rockguard', img: 'centershield', text: 'Pipeline protection to help reduce damage from surrounding rock and challenging trench conditions.' },
  { name: 'SaddleTech™', title: 'Pipeline bag weights', img: 'saddletech', text: 'Pipeline buoyancy control supported by product selection, filling and installation coordination.' },
  { name: 'HYDROTEX', title: 'Concrete mat systems', img: 'hydrotex', text: 'Fabric-formed concrete mat systems for erosion and scour protection. Discuss the mat type and application requirements with our team.' },
];
function Bentonite() {
  return <section className="bentonite-section section-space" id="bentonite"><div className="wrap bentonite-layout"><div className="bentonite-story"><img className="bentonite-brand" src={image('bigleague-logo')} alt="Big League Bentonite" loading="lazy" width="744" height="490" /><h2>The right bentonite.<br /><span>The right support.</span></h2><p>Sodium bentonite for drilling, environmental sealing, construction and containment. Product selection, application requirements, packaging options and delivery planning, worked through with your team.</p><a className="underlined-link" href="#quote">Talk bentonite with us <ArrowUpRight size={21} aria-hidden="true" /></a><div className="bentonite-support"><span>Product selection</span><span>Application requirements</span><span>Packaging & delivery planning</span></div></div><div className="bentonite-visual"><img src={image('bentonite-supply')} alt="Palletized bentonite bags loaded for project delivery" loading="lazy" width="1200" height="1600" /><div className="bentonite-detail"><img src={image('bentonite')} alt="Bentonite trench plug installed around a pipeline" loading="lazy" width="800" height="600" /></div></div></div><Motif className="bentonite-motif" /></section>;
}
function Featured() {
  return <section className="product-showcase wrap section-space" id="specialized-products"><div className="showcase-heading"><p className="eyebrow">Specialized products</p><h2>Built for<br /><span>tougher challenges.</span></h2></div><div className="showcase-grid">{specialised.map((product, i) => <article className={`showcase-card showcase-${product.img}`} key={product.name}><a className="showcase-image" href="#quote" aria-label={`Enquire about ${product.name}`}><img src={image(product.img)} alt={`${product.name} ${product.title}`} loading="lazy" width="1000" height="800" /></a><div className="showcase-copy"><h3>{product.name}{i === 2 && <span> Mat</span>}</h3><h4>{product.title}</h4><p>{product.text}</p>{i === 2 && <small>Manufacturer image: Synthetex, Uniform Section lining</small>}<a href="#quote" className="underlined-link">Discuss {product.name} <ArrowUpRight size={21} aria-hidden="true" /></a></div></article>)}</div></section>;
}
function Services() {
  const [active, setActive] = useState(0);
  return <section className="services-section" id="services"><Motif outline className="services-motif" /><div className="wrap services-grid"><div className="services-intro"><p className="eyebrow light">Services in the field</p><h2>Good products.<br /><span>Great backup.</span></h2><p>Practical support for project execution, site stability and reclamation. Talk to us about availability for your project location.</p><Button className="button-outline">Find your project support</Button></div><div className="service-list">{content.services.map(([name, description], i) => <div className={`service-item ${active === i ? 'active' : ''}`} key={name}><h3><button aria-expanded={active === i} aria-controls={`service-panel-${i}`} id={`service-toggle-${i}`} onClick={() => setActive(active === i ? -1 : i)}><span>{name}</span>{active === i ? <Minus size={22} /> : <Plus size={22} />}</button></h3><div id={`service-panel-${i}`} role="region" aria-labelledby={`service-toggle-${i}`} hidden={active !== i}><p>{description}</p><a href="#quote">Enquire about this service <ArrowUpRight size={18} /></a></div></div>)}</div></div></section>;
}
const resources = [['AquaRockBag® brochure', 'arb-brochure.pdf'], ['Product overview', 'product-overview.pdf'], ['Environmental services overview', 'services-overview.pdf']];
function Projects() {
  return <section id="resources" className="field-evidence section-space"><div className="wrap"><div className="field-heading"><p className="eyebrow">Proof from the field</p><h2>Real projects.<br /><span>Real conditions.</span></h2></div><div className="field-projects"><article className="field-project field-lead"><a className="field-image" href="/resources/elora.pdf" target="_blank" rel="noreferrer" aria-label="Read Elora Gorge draft case study"><img src={image('elora-field')} alt="Excavator and crews placing AquaRockBag units at the Elora Gorge bridge" loading="lazy" width="1584" height="810" /><span className="field-open" aria-hidden="true"><ArrowUpRight size={27} /></span></a><div className="field-story"><div className="field-location"><span>Elora Gorge</span><span>Ontario</span></div><h3><a href="/resources/elora.pdf" target="_blank" rel="noreferrer">Scour protection.<br />A stronger foundation.</a></h3><p>AquaRockBag® scour-pool protection for a low-level bridge rehabilitation.</p><small>Draft case study · Review copy · PDF</small><a className="underlined-link" href="/resources/elora.pdf" target="_blank" rel="noreferrer">Read Elora Gorge case study <ArrowUpRight size={21} aria-hidden="true" /></a></div></article><article className="field-project field-secondary"><a className="field-image" href="/resources/kemano.pdf" target="_blank" rel="noreferrer" aria-label="Read Kemano T2 draft case study"><img src={image('kemano')} alt="Remote revegetation work at Kemano T2 in British Columbia" loading="lazy" width="1000" height="800" /><span className="field-open" aria-hidden="true"><ArrowUpRight size={27} /></span></a><div className="field-story"><div className="field-location"><span>Kemano T2</span><span>British Columbia</span></div><h3><a href="/resources/kemano.pdf" target="_blank" rel="noreferrer">A challenging site.<br />A practical approach.</a></h3><p>A site-specific soil-building approach to revegetating rock shavings.</p><small>Draft case study · Delivered by Centerfield team members operating under another company name at the time. · PDF</small><a className="underlined-link" href="/resources/kemano.pdf" target="_blank" rel="noreferrer">Read Kemano T2 case study <ArrowUpRight size={21} aria-hidden="true" /></a></div></article></div><div className="technical-library"><div className="technical-heading"><h3>Get into<br />the details.</h3><p>Technical resources, open and ungated.</p></div><div className="technical-downloads">{resources.map(([name, file], i) => <a className="technical-document" href={`/resources/${file}`} key={file} target="_blank" rel="noreferrer"><div className="document-preview"><img src={image(file.replace('.pdf', '-cover'))} alt={`${name} document cover`} loading="lazy" width="600" height="800" /></div><div className="technical-document-copy"><span>PDF resource / {String(i + 1).padStart(2, '0')}</span><h4>{name}</h4><span className="technical-action">Open resource <DownloadSimple size={23} aria-hidden="true" /></span></div></a>)}</div></div></div></section>;
}
function Team() {
  return <section id="about" className="team-section"><div className="wrap team-grid"><div className="team-photo"><img src={image('team')} alt="The Centerfield Supply team outside their office" loading="lazy" width="1200" height="800" /></div><div className="team-copy"><p className="eyebrow">People. Experience. Partnership.</p><h2>Close to the work.<br /><span>In your corner.</span></h2><p>Practical experience across pipeline, environmental, civil, geosynthetics and supply chain. Our team connects product selection, technical requirements and the realities of the field.</p><p>Start with Tiffany, our general manager and main contact. Dustin and Mark are shareholders.</p><a className="underlined-link" href="#quote">Talk to our team <ArrowUpRight size={21} /></a><div className="partnership"><h3>Partnership built in.</h3><p>We work in partnership with Aseniwuche Environmental Corporation (AEC) and Gitxsan, connecting project support with Indigenous relationships.</p></div></div></div></section>;
}
function Quote() {
  const [prepared, setPrepared] = useState(false);
  function prepare(e) {
    e.preventDefault(); const data = new FormData(e.currentTarget);
    const subject = `Project enquiry: ${data.get('interest')} / ${data.get('company')}`;
    const body = `Name: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not supplied'}\nLocation: ${data.get('location')}\nInterest: ${data.get('interest')}\n\n${data.get('details')}\n\nPlease attach any plans or specifications to this email.`;
    window.location.href = `mailto:sales@centerfieldsupply.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }
  return <section className="quote-section section-space" id="quote"><Motif className="quote-motif" /><div className="wrap quote-grid"><div className="quote-copy"><p className="eyebrow">Let’s get to work</p><h2>Tell us what<br />you’re working on.</h2><p>Have a product in mind or need help determining the right solution? Share a few details and we’ll help you work through the options.</p><div className="direct-contact"><span>Prefer to talk it through?</span><a href="tel:+15878185015">587-818-5015 <ArrowUpRight size={25} /></a><a href="mailto:sales@centerfieldsupply.ca">sales@centerfieldsupply.ca</a></div></div><form className="quote-form" onSubmit={prepare}><div className="form-grid"><label>Name<input name="name" autoComplete="name" required /></label><label>Company<input name="company" autoComplete="organization" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label><label>Project location / Province<input name="location" required /></label><label>What are you looking for?<select name="interest" defaultValue="" required><option value="" disabled>Select a product or service</option><optgroup label="Product categories">{content.categories.map(([name]) => <option key={name}>{name}</option>)}</optgroup><optgroup label="Services">{content.services.map(([name]) => <option key={name}>{name}</option>)}</optgroup><option>Other / Not sure</option></select></label><label className="full">Project details<textarea name="details" rows="4" placeholder="Application, quantities, site conditions and timeline. Tell us what you know." required /></label></div><p className="form-note">Prepare an email to our team using your email app. You can add plans or specifications before sending.</p><button className="button form-submit" type="submit">Prepare email enquiry <ArrowUpRight size={22} /></button>{prepared && <p className="form-feedback" role="status">Your email draft is ready to open in your email app. Review and send it there, or contact sales@centerfieldsupply.ca directly.</p>}</form></div></section>;
}
function Footer() {
  return <footer className="site-footer"><Motif outline className="footer-motif" /><div className="wrap"><div className="footer-top"><a href="/" aria-label="Centerfield Supply home"><img src={image('logo')} className="footer-logo" alt="Centerfield Supply" width="250" height="46" /></a><a className="footer-contact" href="mailto:sales@centerfieldsupply.ca">Nothing gets past Centerfield. <ArrowUpRight size={25} /></a></div><div className="footer-grid"><div><h2>Ready for<br /><span>what’s next.</span></h2></div><div><h3>Find us</h3><p>Grande Prairie + Edmonton</p><p>9401 125 St, Unit 101<br />Grande Prairie, AB T8W 0M3</p><a href="tel:+15878185015">587-818-5015</a></div><div><h3>Explore</h3>{nav.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</div><div><h3>Connect</h3><a href="https://www.linkedin.com/company/centerfield-supply-ltd/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="https://www.instagram.com/centerfield_supply/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14} /></a><a href="/about/careers/">Careers</a><a href="/about/community/">Community / #PitchingIn</a></div></div><p className="acknowledgment">Centerfield acknowledges we are privileged to live and work on Treaty 8 territory and extends respect to all original caretakers of these lands.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Centerfield Supply Ltd.</span><a href="/privacy-policy/">Privacy policy</a><a href="#">Back to top <ArrowUpRight size={16} /></a></div></div></footer>;
}
export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('polish-enter'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.showcase-card,.field-project,.technical-library,.bentonite-story').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><Proof /><Intro /><Products /><Industries /><AquaRockBag /><Bentonite /><Featured /><Services /><Projects /><Team /><Quote /></main><Footer /></>;
}

export { Header, Footer, Quote };
