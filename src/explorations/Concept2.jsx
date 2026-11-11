import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Phone, List, X, MagnifyingGlass, DownloadSimple } from '@phosphor-icons/react';
import { img, NAV, PHONE, PHONE_HREF, EMAIL, FEATURED, INDUSTRIES, SERVICES, PROOF, PILLARS, SPEC_STEPS, CASES, RESOURCES, COPY } from './data.js';
import { useReveal, usePageMeta, useCategorySearch, QuoteForm, Footer } from './shared.jsx';
import './c2.css';

const prints = [
  { ...FEATURED[1], image: 'bentonite-supply', alt: 'Palletized bentonite bags loaded for project delivery', shape: 'tall' },
  { ...FEATURED[2], shape: 'square' },
  { ...FEATURED[3], shape: 'wide' },
  { ...FEATURED[4], shape: 'wide' },
];

export default function Concept2() {
  usePageMeta('Concept 2: Field Journal');
  useReveal('.c2');
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(0);
  const { query, setQuery, results } = useCategorySearch();
  const shown = results.find(c => c.index === active) || results[0];

  return <div className="x-root c2">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="c2-top"><span>Field-tested solutions. Western Canadian roots.</span><span>Grande Prairie + Edmonton</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
    <header className="c2-header">
      <a className="c2-logo" href="/" aria-label="Centerfield Supply home"><img src={img('x/logo-charcoal-hd')} alt="Centerfield Supply" width="800" height="143" /></a>
      <nav className={menu ? 'is-open' : ''} id="c2-nav" aria-label="Main navigation">{NAV.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
      <a className="c2-phone" href={PHONE_HREF}><Phone size={16} aria-hidden="true" /><span>{PHONE}</span></a>
      <a className="c2-cta" href="#quote">Request a quote<ArrowUpRight size={16} aria-hidden="true" /></a>
      <button className="c2-menu" type="button" aria-expanded={menu} aria-controls="c2-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={24} /> : <List size={24} />}</button>
    </header>

    <main id="main">
      <section className="c2-hero" aria-labelledby="c2-title">
        <h1 id="c2-title"><span className="c2-h1a">Field-proven materials.</span><span className="c2-h1b">Project-ready <mark>support.</mark></span></h1>
        <div className="c2-hero-side">
          <p className="c2-label">{COPY.tagline}</p>
          <p className="c2-lede">{COPY.intro}</p>
          <div className="c2-actions">
            <a className="c2-btn" href="#quote">Request a quote<ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="c2-link" href="#contents">Find a product<ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="c2-hero-figure">
          <img src={img('elora-field')} alt="Excavator and crews placing AquaRockBag units at the Elora Gorge bridge" fetchPriority="high" width="1584" height="809" />
          <figcaption><span>Fig. 1</span>AquaRockBag® placement at Elora Gorge, Ontario.</figcaption>
        </figure>
      </section>

      <section className="c2-proof" aria-label="Centerfield in numbers">
        {PROOF.map((p, i) => <div key={p.label} data-reveal style={{ '--i': i }}><strong>{p.figure}</strong><p>{p.label}<span>{p.note}</span></p></div>)}
      </section>

      <section className="c2-contents" id="contents" aria-labelledby="c2-contents-title">
        <div className="c2-section-head">
          <p className="c2-label">Products</p>
          <h2 id="c2-contents-title">Whatever the challenge. <em>Find your solution.</em></h2>
          <div>
            <p>{COPY.products}</p>
            <label className="c2-search"><MagnifyingGlass size={20} aria-hidden="true" /><span className="x-sr">Search product categories</span>
              <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, materials or applications" />
            </label>
            {query && <p className="c2-status" role="status">{results.length} matching {results.length === 1 ? 'category' : 'categories'}</p>}
          </div>
        </div>
        <div className="c2-contents-grid">
          <ol>
            {results.map(c => <li key={c.name}><a href={c.href} className={shown && shown.index === c.index ? 'is-on' : ''} onMouseEnter={() => setActive(c.index)} onFocus={() => setActive(c.index)}>
              <span className="c2-no">{String(c.index + 1).padStart(2, '0')}</span>
              <img src={img(c.image)} alt="" loading="lazy" />
              <strong>{c.name}</strong>
              <span className="c2-row-text">{c.text}<small>{c.examples.join(', ')}</small></span>
              <ArrowUpRight size={24} aria-hidden="true" />
            </a></li>)}
            {results.length === 0 && <li className="c2-empty"><h3>Let’s find what you need.</h3><p>Try another search, or tell us about your project.</p><button type="button" onClick={() => setQuery('')}>View all categories</button></li>}
          </ol>
          {shown && <figure className="c2-preview" aria-hidden="true">
            <div>{results.map(c => <img key={c.name} className={shown.index === c.index ? 'is-on' : ''} src={img(c.image)} alt="" loading="lazy" />)}</div>
            <figcaption><span>{String(shown.index + 1).padStart(2, '0')} / 08</span>{shown.alt}</figcaption>
          </figure>}
        </div>
      </section>

      <section className="c2-feature" aria-labelledby="c2-feature-title">
        <figure className="c2-feature-photo" data-reveal><img src={img('hero')} alt="Crews placing a filled AquaRockBag at Elora Gorge" loading="lazy" width="1800" height="1013" /></figure>
        <div className="c2-feature-copy">
          <p className="c2-label">Feature / Exclusive Canadian distribution</p>
          <h2 id="c2-feature-title">Put available rock <em>to work.</em></h2>
          <div className="c2-columns">
            <p><strong>AquaRockBag®.</strong> {FEATURED[0].text}</p>
            <p>{COPY.arbGuide}</p>
          </div>
          <dl>{FEATURED[0].formats.map(f => <div key={f}><dt>{f.split(':')[0]}</dt><dd>{f.split(':')[1]}</dd></div>)}</dl>
          <p className="c2-fine">{COPY.arbFine}</p>
          <a className="c2-btn" href={FEATURED[0].href}>Explore AquaRockBag®<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <figure className="c2-feature-inset" data-reveal><img src={img('arb')} alt="Filled AquaRockBag units staged beside a river" loading="lazy" width="1800" height="1352" /><figcaption><span>Fig. 2</span>Filled units staged for placement.</figcaption></figure>
      </section>

      <section className="c2-prints" aria-labelledby="c2-prints-title">
        <div className="c2-section-head"><p className="c2-label">Specialized products</p><h2 id="c2-prints-title">Built for <em>tougher challenges.</em></h2></div>
        <div className="c2-prints-grid">
          {prints.map((p, i) => <a key={p.name} href={p.href} className={`c2-print c2-print-${p.shape} c2-print-${i}`} data-reveal>
            <div><img src={img(p.image)} alt={p.alt} loading="lazy" /></div>
            <span>{p.kind}</span><h3>{p.name}</h3><p>{p.text}</p>
            {p.contextImage && <small>Application context photograph.</small>}
            <em>Discuss {p.name}<ArrowUpRight size={17} aria-hidden="true" /></em>
          </a>)}
        </div>
      </section>

      <section className="c2-fields" aria-labelledby="c2-fields-title">
        <div className="c2-section-head"><p className="c2-label">Industries</p><h2 id="c2-fields-title">Built around <em>your industry.</em></h2><div><p>{COPY.coverage}</p></div></div>
        <div className="c2-fields-row">
          {INDUSTRIES.map((s, i) => <a key={s.name} href={s.href} data-reveal style={{ '--i': i }}>
            <div><img src={img(s.image)} alt="" loading="lazy" /></div>
            <span>{String(i + 1).padStart(2, '0')}</span><h3>{s.name}</h3><p>{s.text}</p>
          </a>)}
        </div>
      </section>

      <section className="c2-spec" aria-labelledby="c2-spec-title">
        <p className="c2-label">From specification to site</p>
        <h2 id="c2-spec-title">The right solution has to work <mark>beyond the page.</mark></h2>
        <div className="c2-columns"><p>{COPY.spec1}</p><p>{COPY.spec2}</p></div>
        <ol>{SPEC_STEPS.map((step, i) => <li key={step} data-reveal style={{ '--i': i }}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
        <ul className="c2-pillars">{PILLARS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>

      <section className="c2-services" aria-labelledby="c2-services-title">
        <figure data-reveal><img src={img('x/s-reclaim')} alt="Hydroseeding being applied along a roadside" loading="lazy" width="1600" height="1066" /><figcaption><span>Fig. 3</span>Hydroseeding along a roadside.</figcaption></figure>
        <div>
          <p className="c2-label">Services in the field</p>
          <h2 id="c2-services-title">Good products. <em>Great backup.</em></h2>
          <p className="c2-lede">{COPY.services}</p>
          <ul>{SERVICES.map((s, i) => <li key={s.name}><a href={s.href}><span>{String(i + 1).padStart(2, '0')}</span><strong>{s.name}</strong><em>{s.text}</em></a></li>)}</ul>
        </div>
      </section>

      <section className="c2-cases" aria-labelledby="c2-cases-title">
        <div className="c2-section-head"><p className="c2-label">Proof from the field</p><h2 id="c2-cases-title">Real projects. <em>Real conditions.</em></h2></div>
        {CASES.map((c, i) => <a key={c.name} href={c.href} className="c2-case" data-reveal>
          <figure><img src={img(c.image)} alt={c.alt} loading="lazy" /></figure>
          <div><span>{c.name} · {c.place}</span><h3>{c.title}</h3><p>{c.text}</p><small>{c.note}</small><em>Read the case study<ArrowUpRight size={18} aria-hidden="true" /></em></div>
        </a>)}
        <div className="c2-library">
          <div><p className="c2-label">Technical resources</p><h3>Get into the details.</h3><p>Open and ungated.</p></div>
          {RESOURCES.map(r => <a key={r.file} href={`/resources/${r.file}`} target="_blank" rel="noreferrer"><div><img src={img(r.cover)} alt={`${r.name} cover`} loading="lazy" /></div><span>{r.type} / PDF</span><strong>{r.name}</strong><DownloadSimple size={20} aria-hidden="true" /></a>)}
        </div>
      </section>

      <section className="c2-team" aria-labelledby="c2-team-title">
        <h2 id="c2-team-title">Close to the work. <em>In your corner.</em></h2>
        <figure data-reveal><img src={img('team')} alt="The Centerfield Supply team outside their office" loading="lazy" width="1372" height="896" /><figcaption><span>Fig. 4</span>The Centerfield Supply team.</figcaption></figure>
        <div className="c2-team-notes">
          <div><p className="c2-label">Experience</p><p>{COPY.team}</p></div>
          <div><p className="c2-label">People</p><p>{COPY.team2}</p><a className="c2-link" href="/about/">Meet the team<ArrowUpRight size={17} aria-hidden="true" /></a></div>
          <div><p className="c2-label">Partnership</p><p>{COPY.partner}</p></div>
        </div>
      </section>

      <section className="c2-quote" id="quote" aria-labelledby="c2-quote-title">
        <div>
          <p className="c2-label">Let’s get to work</p>
          <h2 id="c2-quote-title">Tell us what you’re <em>working on.</em></h2>
          <p className="c2-lede">{COPY.quote}</p>
          <a className="c2-quote-phone" href={PHONE_HREF}>{PHONE}</a>
          <a className="c2-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <QuoteForm />
      </section>
    </main>
    <Footer />
  </div>;
}
