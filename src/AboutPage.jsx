import { useEffect } from 'react';
import { ArrowUpRight, ArrowDown, Phone } from '@phosphor-icons/react';
import { Header, Footer } from './App.jsx';
import './about.css';

const image = (name) => `/images/${name}.webp`;

const ledger = [
  ['140+', 'Years of combined industry experience', 'Pipeline, environmental, civil, geosynthetics and supply chain.'],
  ['200,000', 'Bags of bentonite coordinated', 'Historical project supply.'],
  ['08', 'Product categories', 'From pipeline integrity to construction and safety.'],
  ['06', 'Industries served', 'Oil & gas, pipeline, civil earthworks, mining, forestry and rail.'],
  ['03', 'Provinces with project support', 'Alberta, British Columbia and Saskatchewan. Environmental specialty products supplied Canada-wide.'],
];

const pillars = [
  ['Proof', 'Technical information, testing and real-world evidence you can stand behind.'],
  ['Practicality', 'Solutions grounded in what will actually work for the site, schedule and project.'],
  ['Partnership', 'Dependable support from the first request through project execution.'],
];

const roster = [
  ['Tiffany', 'General manager', 'Your primary contact'],
  ['Dustin', 'Shareholder', null],
  ['Mark', 'Shareholder', null],
];

const index = [
  ['Our team', '/about/team/', 'The people behind the product.'],
  ['Indigenous partnerships', '/about/partnerships/', 'Partnership built in.'],
  ['Safety', '/about/safety/', 'Plan around the realities of the site.'],
  ['Careers', '/about/careers/', 'Bring practical experience to the team.'],
  ['Community / #PitchingIn', '/about/community/', 'Close to our communities.'],
];

const ticker = ['Nothing gets past Centerfield', 'Proof', 'Practicality', 'Partnership', 'Field-tested solutions', 'Western Canadian roots'];

function Label({ children }) {
  return <p className="ab-label">{children}</p>;
}

export default function AboutPage() {
  useEffect(() => {
    document.title = 'Our story | Centerfield Supply';
    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = 'Centerfield connects product selection, technical requirements and the realities of the field.';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://www.centerfieldsupply.ca/about/';
    document.head.append(meta, robots, canonical);

    let observer;
    const root = document.querySelector('.ab');
    if (root && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('ab-motion');
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
      }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      root.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
    }
    return () => { meta.remove(); robots.remove(); canonical.remove(); observer?.disconnect(); };
  }, []);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header inner />
    <main id="main" className="ab">

      <section className="ab-hero" aria-labelledby="ab-title">
        <div className="ab-wrap">
          <div className="ab-meta">
            <nav aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>About</span></nav>
            <span>Centerfield Supply Ltd.</span>
            <span>Grande Prairie + Edmonton, AB</span>
            <span>Treaty 8 territory</span>
          </div>
          <h1 id="ab-title">
            <span className="ab-line"><span>Close to</span></span>
            <span className="ab-line"><span>the work.</span></span>
            <span className="ab-line ab-lime"><span>In your corner.</span></span>
          </h1>
          <div className="ab-hero-foot">
            <div className="ab-hero-intro">
              <p>Centerfield connects product selection, technical requirements and the realities of the field. Practical expertise. Personal commitment.</p>
              <a className="ab-scroll" href="#position"><ArrowDown size={18} aria-hidden="true" />Read our story</a>
            </div>
            <figure className="ab-plate ab-hero-plate">
              <div className="ab-frame"><img src={image('building')} alt="The Centerfield Supply building, with the team gathered outside for a ribbon cutting" fetchPriority="high" width="1372" height="896" /></div>
              <figcaption>Ribbon cutting at the Centerfield Supply office</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="ab-ticker" aria-hidden="true">
        <div>{[0, 1].map(n => <span key={n}>{ticker.map(t => <i key={t}>{t}<img src="/images/brand-symbol.svg" alt="" /></i>)}</span>)}</div>
      </div>

      <section className="ab-position" id="position">
        <div className="ab-wrap ab-cols">
          <Label>Position</Label>
          <div>
            <div className="ab-position-top">
              <h2 data-reveal>What looks right on paper doesn’t always hold up in the field. <em>We work in the space between the two.</em></h2>
              <figure className="ab-plate" data-reveal>
                <div className="ab-frame"><img src={image('centershield')} alt="Pipeline construction in a snow-covered Western Canadian landscape" loading="lazy" width="900" height="900" /></div>
                <figcaption>Pipeline construction in winter conditions</figcaption>
              </figure>
            </div>
            <div className="ab-prose" data-reveal>
              <p>Infrastructure teams make high-stakes decisions based on specifications. Real project conditions add another layer. Availability. Installation. Weather. Access. Schedules.</p>
              <p>Centerfield helps you look at the full picture before the product gets to site. Our experience spans pipeline, environmental, civil, geosynthetics and supply chain, and we stay involved from product selection through delivery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-ledger" aria-labelledby="ab-ledger-title">
        <div className="ab-wrap">
          <div className="ab-cols ab-ledger-head">
            <Label>The record</Label>
            <h2 id="ab-ledger-title">Experience you can measure.</h2>
          </div>
          <dl className="ab-figures">
            {ledger.map(([figure, title, note], i) => <div key={title} data-reveal style={{ '--i': i }}>
              <dt><span>{String(i + 1).padStart(2, '0')}</span>{title}</dt>
              <dd className="ab-figure">{figure}</dd>
              <dd className="ab-note">{note}</dd>
            </div>)}
          </dl>
        </div>
      </section>

      <section className="ab-pillars" aria-labelledby="ab-pillars-title">
        <div className="ab-wrap">
          <div className="ab-cols">
            <Label>How we work</Label>
            <h2 id="ab-pillars-title">Proof. Practicality. Partnership.</h2>
          </div>
          <div className="ab-pillar-grid">
            {pillars.map(([name, text], i) => <article key={name} data-reveal style={{ '--i': i }}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="ab-essay" aria-label="Centerfield in pictures">
        <div className="ab-wrap ab-essay-grid">
          <figure className="ab-plate ab-essay-a" data-reveal>
            <div className="ab-frame"><img src={image('team-chat')} alt="Three people in conversation outside the Centerfield Supply office" loading="lazy" width="1372" height="896" /></div>
            <figcaption>Conversations start with the application</figcaption>
          </figure>
          <p className="ab-essay-line" data-reveal>Built<br />for the<br /><em>field.</em></p>
          <figure className="ab-plate ab-essay-b" data-reveal>
            <div className="ab-frame"><img src={image('crew')} alt="Field crew handling pipeline bag weights in the yard" loading="lazy" width="1288" height="952" /></div>
            <figcaption>Pipeline bag weights in the yard</figcaption>
          </figure>
          <figure className="ab-plate ab-essay-c" data-reveal>
            <div className="ab-frame"><img src={image('team-office')} alt="Framed project photography and baseball gloves on the wall of the Centerfield office" loading="lazy" width="1372" height="896" /></div>
            <figcaption>Inside the Centerfield office</figcaption>
          </figure>
        </div>
      </section>

      <section className="ab-people" aria-labelledby="ab-people-title">
        <div className="ab-wrap">
          <div className="ab-cols">
            <Label>People</Label>
            <div className="ab-people-head">
              <h2 id="ab-people-title">The people behind the product.</h2>
              <p>Our team connects product requirements, sourcing and the needs of the people doing the work. Start with Tiffany.</p>
            </div>
          </div>
          <ul className="ab-roster">
            {roster.map(([name, role, note], i) => <li key={name} data-reveal style={{ '--i': i }}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div><strong>{name}</strong><em>{role}</em>{note && <small>{note}</small>}</div>
            </li>)}
          </ul>
          <figure className="ab-plate ab-team-plate" data-reveal>
            <div className="ab-frame"><img src={image('team')} alt="The Centerfield Supply team outside their office" loading="lazy" width="1372" height="896" /></div>
            <figcaption>The Centerfield Supply team<a href="/about/team/">Meet the team <ArrowUpRight size={18} aria-hidden="true" /></a></figcaption>
          </figure>
        </div>
      </section>

      <section className="ab-partner" aria-labelledby="ab-partner-title">
        <div className="ab-partner-image"><img src={image('kemano')} alt="Remote field work on mountainous terrain at Kemano in British Columbia" loading="lazy" width="1119" height="900" /></div>
        <div className="ab-partner-copy">
          <Label>Partnership</Label>
          <h2 id="ab-partner-title" data-reveal>Partnership<br />built in.</h2>
          <p data-reveal>We work in partnership with Aseniwuche Environmental Corporation (AEC) and Gitxsan, connecting project support with Indigenous relationships.</p>
          <a className="ab-link" href="/about/partnerships/">Indigenous partnerships <ArrowUpRight size={20} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="ab-land">
        <div className="ab-wrap">
          <img src="/images/brand-symbol-outline.svg" alt="" aria-hidden="true" />
          <p className="ab-label">Acknowledgment</p>
          <p className="ab-land-text" data-reveal>Centerfield acknowledges we are privileged to live and work on Treaty 8 territory and extends respect to all original caretakers of these lands.</p>
        </div>
      </section>

      <section className="ab-index" aria-labelledby="ab-index-title">
        <div className="ab-wrap ab-cols">
          <Label>Index</Label>
          <div>
            <h2 id="ab-index-title">More about Centerfield.</h2>
            <ol>
              {index.map(([name, href, text], i) => <li key={href}><a href={href}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{name}</strong>
                <em>{text}</em>
                <ArrowUpRight size={30} aria-hidden="true" />
              </a></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="ab-cta" aria-labelledby="ab-cta-title">
        <div className="ab-cta-copy">
          <p className="ab-label">Let’s get to work</p>
          <h2 id="ab-cta-title">Tell us what<br />you’re working on.</h2>
          <p className="ab-cta-text">Have a product in mind or need help determining the right solution? Share a few details and we’ll help you work through the options.</p>
          <div className="ab-cta-actions">
            <a className="ab-cta-button" href="/contact/">Request a quote <ArrowUpRight size={22} aria-hidden="true" /></a>
            <a className="ab-cta-phone" href="tel:+15878185015"><Phone size={22} aria-hidden="true" />587-818-5015</a>
            <a className="ab-cta-phone" href="mailto:sales@centerfieldsupply.ca">sales@centerfieldsupply.ca</a>
          </div>
        </div>
        <figure className="ab-cta-image">
          <img src={image('hero')} alt="Crews placing a filled AquaRockBag at Elora Gorge" loading="lazy" width="1800" height="1013" />
          <figcaption>AquaRockBag® placement, Elora Gorge, Ontario</figcaption>
        </figure>
      </section>

    </main>
    <Footer />
  </>;
}
