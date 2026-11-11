import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Phone, List, X, MagnifyingGlass, DownloadSimple, Plus, Minus } from '@phosphor-icons/react';
import { img, NAV, PHONE, PHONE_HREF, EMAIL, FEATURED, INDUSTRIES, SERVICES, PROOF, PILLARS, SPEC_STEPS, CASES, RESOURCES, COPY } from './data.js';
import { useReveal, usePageMeta, useCategorySearch, QuoteForm, Footer } from './shared.jsx';
import './c4.css';

const roster = FEATURED.slice(1);
const rosterImages = ['catalogue-bentonite-0', 'centershield', 'x/st-014', 'x/s-erosion'];
const Mark = () => <img className="c4-mark" src="/images/brand-symbol.svg" alt="" aria-hidden="true" />;

function Run({ children, reverse = false, className = '' }) {
  return <div className={`c4-run ${reverse ? 'is-reverse' : ''} ${className}`}>
    <div><div className="c4-run-set">{children(false)}</div><div className="c4-run-set" aria-hidden="true">{children(true)}</div></div>
  </div>;
}

export default function Concept4() {
  usePageMeta('Concept 4: Home Field');
  useReveal('.c4');
  const [menu, setMenu] = useState(false);
  const [service, setService] = useState(0);
  const { query, setQuery, results } = useCategorySearch();

  return <div className="x-root c4">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="c4-header">
      <a className="c4-logo" href="/" aria-label="Centerfield Supply home"><img src={img('x/logo-charcoal-hd')} alt="Centerfield Supply" width="800" height="143" /></a>
      <nav className={menu ? 'is-open' : ''} id="c4-nav" aria-label="Main navigation">{NAV.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
      <a className="c4-phone" href={PHONE_HREF}><Phone size={18} aria-hidden="true" /><span>{PHONE}</span></a>
      <a className="c4-cta" href="#quote"><span>Request a quote<ArrowUpRight size={17} aria-hidden="true" /></span></a>
      <button className="c4-menu" type="button" aria-expanded={menu} aria-controls="c4-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={26} /> : <List size={26} />}</button>
    </header>

    <main id="main">
      <section className="c4-hero" aria-labelledby="c4-title">
        <img className="c4-hero-symbol" src="/images/brand-symbol-outline.svg" alt="" aria-hidden="true" />
        <div className="c4-hero-copy">
          <h1 id="c4-title"><span>Field-proven</span><span>materials.</span><span className="c4-block"><i>Project-ready</i></span><span className="c4-block"><i>support.</i></span></h1>
          <p>{COPY.intro}</p>
          <div className="c4-actions">
            <a className="c4-btn" href="#quote"><span>Request a quote<ArrowUpRight size={19} aria-hidden="true" /></span></a>
            <a className="c4-link" href="#lineup">Find a product<ArrowRight size={19} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="c4-hero-photos">
          <figure className="c4-slant c4-hero-a"><img src={img('hero')} alt="Crews placing a filled AquaRockBag at Elora Gorge" fetchPriority="high" width="1800" height="1013" /></figure>
          <figure className="c4-slant c4-hero-b"><img src={img('centershield')} alt="Pipeline construction in a snow-covered landscape" width="900" height="900" /></figure>
        </div>
      </section>

      <Run className="c4-tagline">{() => [0, 1, 2].map(n => <span key={n}>Nothing gets past Centerfield<Mark /></span>)}</Run>

      <section className="c4-proof" aria-label="Centerfield in numbers">
        {PROOF.map((p, i) => <div key={p.label} className={`c4-proof-${i}`} data-reveal style={{ '--i': i }}><div><strong>{p.figure}</strong><p>{p.label}<span>{p.note}</span></p></div></div>)}
      </section>

      <section className="c4-lineup" id="lineup" aria-labelledby="c4-lineup-title">
        <div className="c4-head">
          <h2 id="c4-lineup-title">Whatever the challenge. <em>Find your solution.</em></h2>
          <div>
            <p>{COPY.products}</p>
            <label className="c4-search"><MagnifyingGlass size={22} aria-hidden="true" /><span className="x-sr">Search product categories</span>
              <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, materials or applications" />
            </label>
            {query && <p className="c4-status" role="status">{results.length} matching {results.length === 1 ? 'category' : 'categories'}</p>}
          </div>
        </div>
        <div className="c4-tiles">
          {results.map(c => <a key={c.name} href={c.href} className="c4-tile" data-reveal style={{ '--i': c.index % 4 }}>
            <div className="c4-tile-photo"><img src={img(c.image)} alt={c.alt} loading="lazy" /></div>
            <span className="c4-tile-no">{String(c.index + 1).padStart(2, '0')}</span>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            <small>{c.examples.join(' · ')}</small>
            <em>Explore<ArrowUpRight size={18} aria-hidden="true" /></em>
          </a>)}
          {results.length === 0 && <div className="c4-empty"><h3>Let’s find what you need.</h3><p>Try another search, or tell us about your project.</p><button type="button" onClick={() => setQuery('')}>View all categories</button></div>}
        </div>
      </section>

      <section className="c4-arb" aria-labelledby="c4-arb-title">
        <figure className="c4-arb-photo"><img src={img('arb')} alt="Filled AquaRockBag units staged beside a river for erosion protection" loading="lazy" width="1800" height="1352" /></figure>
        <div className="c4-arb-copy">
          <p className="c4-stamp" data-reveal>Exclusive Canadian distribution</p>
          <h2 id="c4-arb-title">Put available rock <em>to work.</em></h2>
          <p className="c4-arb-name">AquaRockBag®</p>
          <p>{FEATURED[0].text}</p>
          <div className="c4-arb-guide"><h3>Expert guidance. Built in.</h3><p>{COPY.arbGuide}</p><small>{COPY.arbFine}</small></div>
          <a className="c4-btn c4-btn-dark" href={FEATURED[0].href}><span>Explore AquaRockBag®<ArrowUpRight size={19} aria-hidden="true" /></span></a>
        </div>
      </section>

      <section className="c4-roster" aria-labelledby="c4-roster-title">
        <div className="c4-head"><h2 id="c4-roster-title">Built for <em>tougher challenges.</em></h2><div><p>Specialized products, backed by product selection, application guidance and delivery planning.</p></div></div>
        <ol>
          {roster.map((p, i) => <li key={p.name}><a href={p.href}>
            <span className="c4-roster-no">{String(i + 1).padStart(2, '0')}</span>
            <span className="c4-roster-name"><strong>{p.name}</strong><small>{p.kind}</small></span>
            <span className="c4-roster-text">{p.text}{p.contextImage && <small>Application context photograph.</small>}</span>
            <span className="c4-roster-photo c4-slant"><img src={img(rosterImages[i])} alt="" loading="lazy" /></span>
            <ArrowUpRight size={34} aria-hidden="true" />
          </a></li>)}
        </ol>
      </section>

      <section className="c4-fields" aria-labelledby="c4-fields-title">
        <div className="c4-head"><h2 id="c4-fields-title">Built around <em>your industry.</em></h2><div><p>{COPY.coverage}</p></div></div>
        <Run>{dup => INDUSTRIES.slice(0, 3).map(s => <a key={s.name} href={s.href} tabIndex={dup ? -1 : undefined}><span className="c4-slant"><img src={img(s.image)} alt="" loading="lazy" /></span>{s.name}</a>)}</Run>
        <Run reverse>{dup => INDUSTRIES.slice(3).map(s => <a key={s.name} href={s.href} tabIndex={dup ? -1 : undefined}><span className="c4-slant"><img src={img(s.image)} alt="" loading="lazy" /></span>{s.name}</a>)}</Run>
        <ul className="c4-fields-list">{INDUSTRIES.map(s => <li key={s.name}><a href={s.href}><strong>{s.name}</strong><span>{s.text}</span></a></li>)}</ul>
      </section>

      <section className="c4-spec" aria-labelledby="c4-spec-title">
        <img className="c4-spec-symbol" src="/images/brand-symbol-outline.svg" alt="" aria-hidden="true" />
        <p className="c4-kicker">From specification to site</p>
        <h2 id="c4-spec-title">The right solution has to work <em>beyond the page.</em></h2>
        <div className="c4-spec-copy"><p>{COPY.spec1}</p><p>{COPY.spec2}</p></div>
        <ol>{SPEC_STEPS.map((step, i) => <li key={step} data-reveal style={{ '--i': i }}><span>{i + 1}</span>{step}</li>)}</ol>
        <ul className="c4-pillars">{PILLARS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>

      <section className="c4-services" aria-labelledby="c4-services-title">
        <div className="c4-services-intro">
          <h2 id="c4-services-title">Good products. <em>Great backup.</em></h2>
          <p>{COPY.services}</p>
          <figure className="c4-slant"><img src={img('svc-filling')} alt="Bag weight filling with a skid steer in the yard" loading="lazy" width="1288" height="952" /></figure>
        </div>
        <ul>
          {SERVICES.map((s, i) => <li key={s.name} className={service === i ? 'is-open' : ''}>
            <h3><button type="button" aria-expanded={service === i} aria-controls={`c4-service-${i}`} onClick={() => setService(service === i ? -1 : i)}><span>{String(i + 1).padStart(2, '0')}</span>{s.name}{service === i ? <Minus size={26} aria-hidden="true" /> : <Plus size={26} aria-hidden="true" />}</button></h3>
            <div id={`c4-service-${i}`} hidden={service !== i}><p>{s.text}</p><a className="c4-link" href={s.href}>About this service<ArrowUpRight size={18} aria-hidden="true" /></a></div>
          </li>)}
        </ul>
      </section>

      <section className="c4-cases" aria-labelledby="c4-cases-title">
        <div className="c4-head"><h2 id="c4-cases-title">Real projects. <em>Real conditions.</em></h2></div>
        <div className="c4-cases-grid">
          {CASES.map(c => <a key={c.name} href={c.href} className="c4-case" data-reveal>
            <figure><img src={img(c.image)} alt={c.alt} loading="lazy" /></figure>
            <span className="c4-case-tag">{c.name} / {c.place}</span>
            <h3>{c.title}</h3><p>{c.text}</p><small>{c.note}</small>
            <em>Read the case study<ArrowUpRight size={18} aria-hidden="true" /></em>
          </a>)}
        </div>
        <div className="c4-docs">
          <h3>Get into the details.</h3>
          {RESOURCES.map(r => <a key={r.file} href={`/resources/${r.file}`} target="_blank" rel="noreferrer"><span>{r.name}<DownloadSimple size={20} aria-hidden="true" /></span></a>)}
        </div>
      </section>

      <section className="c4-team" aria-labelledby="c4-team-title">
        <figure><img src={img('team')} alt="The Centerfield Supply team outside their office" loading="lazy" width="1372" height="896" /></figure>
        <div data-reveal>
          <h2 id="c4-team-title">Close to the work. In your corner.</h2>
          <p>{COPY.team}</p><p>{COPY.team2}</p>
          <div className="c4-partner"><h3>Partnership built in.</h3><p>{COPY.partner}</p></div>
          <a className="c4-link" href="/about/">Meet the team<ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="c4-quote" id="quote" aria-labelledby="c4-quote-title">
        <div>
          <h2 id="c4-quote-title">Tell us what you’re working on.</h2>
          <p>{COPY.quote}</p>
          <a className="c4-quote-phone" href={PHONE_HREF}>{PHONE}</a>
          <a className="c4-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <QuoteForm />
      </section>
    </main>
    <Footer />
  </div>;
}
