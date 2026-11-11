import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, Phone, List, X, MagnifyingGlass, DownloadSimple } from '@phosphor-icons/react';
import { img, NAV, PHONE, PHONE_HREF, EMAIL, FEATURED, INDUSTRIES, SERVICES, PROOF, SPEC_STEPS, CASES, RESOURCES, COPY } from './data.js';
import { useReveal, usePageMeta, useCategorySearch, QuoteForm, Footer } from './shared.jsx';
import './c1.css';

const scenes = FEATURED.slice(1);

export default function Concept1() {
  usePageMeta('Concept 1: Wide Angle');
  useReveal('.c1');
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [scene, setScene] = useState(0);
  const [sector, setSector] = useState(3);
  const { query, setQuery, results } = useCategorySearch();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div className="x-root c1">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`c1-header ${solid || menu ? 'is-solid' : ''}`}>
      <a className="c1-logo" href="/" aria-label="Centerfield Supply home">
        <img src={img(solid || menu ? 'x/logo-charcoal-hd' : 'x/logo-white-hd')} alt="Centerfield Supply" width="800" height="143" />
      </a>
      <nav className={menu ? 'is-open' : ''} id="c1-nav" aria-label="Main navigation">
        {NAV.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
      </nav>
      <a className="c1-phone" href={PHONE_HREF}><Phone size={17} aria-hidden="true" /><span>{PHONE}</span></a>
      <a className="c1-cta" href="#quote">Request a quote<ArrowUpRight size={17} aria-hidden="true" /></a>
      <button className="c1-menu" type="button" aria-expanded={menu} aria-controls="c1-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={26} /> : <List size={26} />}</button>
    </header>

    <main id="main">
      <section className="c1-hero" aria-labelledby="c1-title">
        <img className="c1-hero-photo" src={img('x/s-trench')} alt="Aerial view of an excavator working along a pipeline trench" fetchPriority="high" width="1600" height="1200" />
        <div className="c1-hero-body">
          <p className="c1-eyebrow">{COPY.tagline}</p>
          <h1 id="c1-title"><span>Field-proven</span> <span>materials.</span> <em>Project-ready support.</em></h1>
          <div className="c1-hero-row">
            <p>{COPY.intro}</p>
            <div>
              <a className="c1-btn" href="#quote">Request a quote<ArrowUpRight size={19} aria-hidden="true" /></a>
              <a className="c1-text-link" href="#supply">Find a product<ArrowRight size={19} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <dl className="c1-proof">
          {PROOF.map(p => <div key={p.label}><dt>{p.figure}</dt><dd>{p.label}<span>{p.note}</span></dd></div>)}
        </dl>
      </section>

      <section className="c1-supply" id="supply" aria-labelledby="c1-supply-title">
        <div className="c1-wrap c1-supply-head">
          <div>
            <p className="c1-kicker">Products for the whole site</p>
            <h2 id="c1-supply-title">Eight ways<br />onto the site.</h2>
          </div>
          <div>
            <p>{COPY.products}</p>
            <label className="c1-search"><MagnifyingGlass size={21} aria-hidden="true" /><span className="x-sr">Search product categories</span>
              <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, materials or applications" />
            </label>
            {query && <p className="c1-status" role="status">{results.length} matching {results.length === 1 ? 'category' : 'categories'}</p>}
          </div>
        </div>
        <div className="c1-strip">
          {results.map(c => <a key={c.name} href={c.href} className={`c1-panel ${open === c.index ? 'is-open' : ''}`} onMouseEnter={() => setOpen(c.index)} onFocus={() => setOpen(c.index)}>
            <img src={img(c.image)} alt={c.alt} loading="lazy" />
            <span className="c1-panel-no">{String(c.index + 1).padStart(2, '0')}</span>
            <span className="c1-panel-name">{c.name}</span>
            <span className="c1-panel-body">
              <strong>{c.name}</strong>
              <span>{c.text}</span>
              <span className="c1-panel-list">{c.examples.join(' · ')}</span>
              <span className="c1-panel-link">Explore category<ArrowUpRight size={18} aria-hidden="true" /></span>
            </span>
          </a>)}
          {results.length === 0 && <div className="c1-empty"><h3>Let’s find what you need.</h3><p>Try another search, or tell us about your project.</p><button type="button" onClick={() => setQuery('')}>View all categories</button></div>}
        </div>
      </section>

      <section className="c1-arb" aria-labelledby="c1-arb-title">
        <div className="c1-arb-photo"><img src={img('arb')} alt="Filled AquaRockBag units staged beside a river for erosion protection" loading="lazy" width="1800" height="1352" /></div>
        <div className="c1-arb-card" data-reveal>
          <p className="c1-kicker">Exclusive Canadian distribution</p>
          <h2 id="c1-arb-title">Put available rock to work.</h2>
          <p className="c1-arb-name">AquaRockBag®</p>
          <p>{FEATURED[0].text}</p>
          <div className="c1-arb-guide"><h3>Expert guidance. Built in.</h3><p>{COPY.arbGuide}</p><small>{COPY.arbFine}</small></div>
          <a className="c1-btn c1-btn-dark" href={FEATURED[0].href}>Explore AquaRockBag®<ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="c1-scenes" aria-labelledby="c1-scenes-title">
        <div className="c1-wrap c1-scenes-grid">
          <div className="c1-scenes-list">
            <p className="c1-kicker">Specialized products</p>
            <h2 id="c1-scenes-title">Built for tougher challenges.</h2>
            <div role="tablist" aria-label="Specialized products">
              {scenes.map((p, i) => <button key={p.name} role="tab" type="button" aria-selected={scene === i} aria-controls="c1-scene-panel" onClick={() => setScene(i)} onMouseEnter={() => setScene(i)}>
                <span>{String(i + 1).padStart(2, '0')}</span>{p.name}<small>{p.kind}</small>
              </button>)}
            </div>
          </div>
          <div className="c1-scene" id="c1-scene-panel" role="tabpanel">
            <div className="c1-scene-photo">
              {scenes.map((p, i) => <img key={p.name} className={scene === i ? 'is-on' : ''} src={img(p.image)} alt={scene === i ? p.alt : ''} loading="lazy" />)}
            </div>
            <div className="c1-scene-copy">
              <div><p>{scenes[scene].text}</p>{scenes[scene].contextImage && <small>Application context photograph. Product imagery is available from our team.</small>}</div>
              <ul>{scenes[scene].points.map(point => <li key={point}>{point}</li>)}</ul>
              <a className="c1-text-link" href={scenes[scene].href}>Discuss {scenes[scene].name}<ArrowUpRight size={19} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="c1-sectors" aria-labelledby="c1-sectors-title">
        <div className="c1-sectors-photos" aria-hidden="true">
          {INDUSTRIES.map((s, i) => <img key={s.name} className={sector === i ? 'is-on' : ''} src={img(s.image)} alt="" loading="lazy" />)}
        </div>
        <div className="c1-wrap">
          <p className="c1-kicker c1-kicker-light">Industries</p>
          <h2 id="c1-sectors-title" className="x-sr">Built around your industry</h2>
          <ul>
            {INDUSTRIES.map((s, i) => <li key={s.name}><a href={s.href} className={sector === i ? 'is-on' : ''} onMouseEnter={() => setSector(i)} onFocus={() => setSector(i)}>
              <strong>{s.name}</strong><span>{s.text}</span><ArrowUpRight size={30} aria-hidden="true" />
            </a></li>)}
          </ul>
          <p className="c1-sectors-note">{COPY.coverage}</p>
        </div>
      </section>

      <section className="c1-spec" aria-labelledby="c1-spec-title">
        <div className="c1-wrap c1-spec-grid">
          <div>
            <p className="c1-kicker">From specification to site</p>
            <h2 id="c1-spec-title">The right solution has to work <em>beyond the page.</em></h2>
            <p>{COPY.spec1}</p><p>{COPY.spec2}</p>
            <ol>{SPEC_STEPS.map((step, i) => <li key={step} data-reveal style={{ '--i': i }}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
          </div>
          <figure data-reveal><img src={img('crew')} alt="Field crew handling pipeline bag weights in the yard" loading="lazy" width="1288" height="952" /><figcaption>Pipeline bag weights, handled in the yard before they reach the right-of-way.</figcaption></figure>
        </div>
      </section>

      <section className="c1-services" aria-labelledby="c1-services-title">
        <div className="c1-wrap c1-services-grid">
          <figure><img src={img('x/s-reclaim')} alt="Hydroseeding being applied along a roadside" loading="lazy" width="1600" height="1066" /></figure>
          <div>
            <p className="c1-kicker">Services in the field</p>
            <h2 id="c1-services-title">Good products. Great backup.</h2>
            <p>{COPY.services}</p>
            <ul>{SERVICES.map(s => <li key={s.name}><a href={s.href}><strong>{s.name}</strong><span>{s.text}</span><ArrowUpRight size={22} aria-hidden="true" /></a></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="c1-projects" aria-labelledby="c1-projects-title">
        <div className="c1-wrap">
          <div className="c1-projects-head"><p className="c1-kicker">Proof from the field</p><h2 id="c1-projects-title">Real projects. Real conditions.</h2></div>
          {CASES.map((c, i) => <a key={c.name} href={c.href} className="c1-frame" data-reveal>
            <img src={img(c.image)} alt={c.alt} loading="lazy" />
            <div><span>{String(i + 1).padStart(2, '0')} / {c.name}, {c.place}</span><h3>{c.title}</h3><p>{c.text}</p><small>{c.note}</small></div>
            <ArrowUpRight size={34} aria-hidden="true" />
          </a>)}
          <div className="c1-docs">
            <h3>Get into the details.</h3>
            {RESOURCES.map(r => <a key={r.file} href={`/resources/${r.file}`} target="_blank" rel="noreferrer"><span>{r.type} / PDF</span><strong>{r.name}</strong><DownloadSimple size={22} aria-hidden="true" /></a>)}
          </div>
        </div>
      </section>

      <section className="c1-team" aria-labelledby="c1-team-title">
        <figure><img src={img('team')} alt="The Centerfield Supply team outside their office" loading="lazy" width="1372" height="896" /></figure>
        <div>
          <p className="c1-kicker">People. Experience. Partnership.</p>
          <h2 id="c1-team-title">Close to the work. In your corner.</h2>
          <p>{COPY.team}</p><p>{COPY.team2}</p>
          <div className="c1-partner"><h3>Partnership built in.</h3><p>{COPY.partner}</p></div>
          <a className="c1-text-link" href="/about/">Meet the people behind the product<ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="c1-quote" id="quote" aria-labelledby="c1-quote-title">
        <div className="c1-wrap c1-quote-grid">
          <div>
            <p className="c1-kicker">Let’s get to work</p>
            <h2 id="c1-quote-title">Tell us what you’re working on.</h2>
            <p>{COPY.quote}</p>
            <a className="c1-quote-phone" href={PHONE_HREF}>{PHONE}</a>
            <a className="c1-quote-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <QuoteForm />
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
