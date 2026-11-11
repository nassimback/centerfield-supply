import { useMemo, useState } from 'react';
import { ArrowUpRight, ArrowRight, Phone, List, X, MagnifyingGlass, DownloadSimple, Drop, Package, Plant, Truck, Wrench, Lightning, ClipboardText, Check } from '@phosphor-icons/react';
import { img, NAV, PHONE, PHONE_HREF, EMAIL, CATEGORIES, FEATURED, INDUSTRIES, SERVICES, PROOF, PILLARS, SPEC_STEPS, CASES, RESOURCES, COPY } from './data.js';
import { useReveal, usePageMeta, QuoteForm, Footer } from './shared.jsx';
import './c3.css';

const code = (i) => `CF-${String(i + 1).padStart(2, '0')}`;
const serviceIcons = [Drop, Package, Plant, Truck, Wrench, Lightning, ClipboardText];
const sheetImages = ['arb', 'bentonite-supply', 'centershield', 'x/st-013', 'x/s-erosion'];

export default function Concept3() {
  usePageMeta('Concept 3: The Catalogue');
  useReveal('.c3');
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState(-1);
  const [active, setActive] = useState(0);
  const [sheet, setSheet] = useState(0);
  const [row, setRow] = useState(-1);

  const results = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return CATEGORIES.map((c, index) => ({ ...c, index }))
      .filter(c => words.every(w => `${c.name} ${c.text} ${c.examples.join(' ')}`.toLowerCase().includes(w)))
      .filter(c => industry < 0 || INDUSTRIES[industry].categories.includes(c.index));
  }, [query, industry]);
  const current = results.find(c => c.index === active) || results[0];
  const usedBy = current ? INDUSTRIES.filter(s => s.categories.includes(current.index)) : [];
  const product = FEATURED[sheet];
  const reset = () => { setQuery(''); setIndustry(-1); };

  const searchField = (id) => <label className="c3-search" htmlFor={id}>
    <MagnifyingGlass size={20} aria-hidden="true" /><span className="x-sr">Search product categories</span>
    <input id={id} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, materials or applications" />
    {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}
  </label>;

  return <div className="x-root c3">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="c3-util"><span>{COPY.coverage}</span><a href={PHONE_HREF}><Phone size={13} aria-hidden="true" />{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
    <header className="c3-header">
      <a className="c3-logo" href="/" aria-label="Centerfield Supply home"><img src={img('x/logo-charcoal-hd')} alt="Centerfield Supply" width="800" height="143" /></a>
      <nav className={menu ? 'is-open' : ''} id="c3-nav" aria-label="Main navigation">{NAV.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
      <a className="c3-header-search" href="#finder"><MagnifyingGlass size={17} aria-hidden="true" />Find a product</a>
      <a className="c3-phone" href={PHONE_HREF} aria-label={`Call ${PHONE}`}><Phone size={18} aria-hidden="true" /></a>
      <a className="c3-cta" href="#quote">Request a quote<ArrowUpRight size={16} aria-hidden="true" /></a>
      <button className="c3-menu" type="button" aria-expanded={menu} aria-controls="c3-nav" aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={24} /> : <List size={24} />}</button>
    </header>

    <main id="main">
      <section className="c3-hero" id="finder" aria-labelledby="c3-title">
        <div className="c3-hero-copy">
          <p className="c3-tag">{COPY.tagline}</p>
          <h1 id="c3-title">Field-proven materials. <em>Project-ready support.</em></h1>
          <p className="c3-lede">{COPY.intro}</p>
          {searchField('c3-search')}
          <div className="c3-filter" role="group" aria-label="Filter by industry">
            <span>Industry</span>
            <button type="button" aria-pressed={industry < 0} onClick={() => setIndustry(-1)}>All</button>
            {INDUSTRIES.map((s, i) => <button key={s.name} type="button" aria-pressed={industry === i} onClick={() => setIndustry(industry === i ? -1 : i)}>{s.name}</button>)}
          </div>
          <p className="c3-count" role="status">{results.length} of {CATEGORIES.length} product categories</p>
        </div>

        <div className="c3-console">
          <div className="c3-console-bar"><span>Product finder</span><span>{current ? code(current.index) : 'No match'}</span></div>
          {current ? <div className="c3-console-body">
            <ul className="c3-list">
              {results.map(c => <li key={c.name}><button type="button" aria-pressed={current.index === c.index} onClick={() => setActive(c.index)} onMouseEnter={() => setActive(c.index)}>
                <span>{code(c.index)}</span><strong>{c.name}</strong><ArrowRight size={16} aria-hidden="true" />
              </button></li>)}
            </ul>
            <div className="c3-detail" aria-live="polite">
              <div className="c3-detail-photo">{results.map(c => <img key={c.name} className={current.index === c.index ? 'is-on' : ''} src={img(c.image)} alt={current.index === c.index ? c.alt : ''} loading={c.index === 0 ? 'eager' : 'lazy'} />)}</div>
              <h2>{current.name}</h2>
              <p>{current.text}</p>
              <dl>
                <div><dt>Includes</dt><dd>{current.examples.map(e => <span key={e}>{e}</span>)}</dd></div>
                <div><dt>Used in</dt><dd>{usedBy.length ? usedBy.map(s => <a key={s.name} href={s.href}>{s.name}</a>) : <span>Ask our team</span>}</dd></div>
              </dl>
              <div className="c3-detail-actions">
                <a className="c3-btn" href={current.href}>Explore category<ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="c3-btn c3-btn-line" href="#quote">Request a quote</a>
              </div>
            </div>
          </div> : <div className="c3-empty"><h2>Let’s find what you need.</h2><p>Nothing matches that search and filter. Clear them, or tell us about your project.</p><button className="c3-btn" type="button" onClick={reset}>View all categories</button></div>}
        </div>

        <dl className="c3-proof">
          {PROOF.map(p => <div key={p.label}><dt>{p.label}</dt><dd><strong>{p.figure}</strong><span>{p.note}</span></dd></div>)}
        </dl>
      </section>

      <section className="c3-matrix" aria-labelledby="c3-matrix-title">
        <div className="c3-head"><p className="c3-tag">Industries</p><h2 id="c3-matrix-title">Find the fit for your industry.</h2><p>Each industry draws on a different mix of product categories. Hover a row to see where the work usually starts, then open the industry page.</p></div>
        <div className="c3-matrix-scroll" tabIndex={0} role="region" aria-label="Industry and product category matrix">
          <table>
            <thead><tr><th scope="col"><span className="x-sr">Industry</span></th>{CATEGORIES.map((c, i) => <th key={c.name} scope="col" className={row >= 0 && INDUSTRIES[row].categories.includes(i) ? 'is-hit' : ''}><span>{code(i)}</span>{c.short}</th>)}</tr></thead>
            <tbody>
              {INDUSTRIES.map((s, r) => <tr key={s.name} className={row === r ? 'is-on' : ''} onMouseEnter={() => setRow(r)} onMouseLeave={() => setRow(-1)}>
                <th scope="row"><a href={s.href} onFocus={() => setRow(r)} onBlur={() => setRow(-1)}><img src={img(s.image)} alt="" loading="lazy" /><span><strong>{s.name}</strong><small>{s.text}</small></span></a></th>
                {CATEGORIES.map((c, i) => <td key={c.name}>{s.categories.includes(i) ? <><Check size={18} weight="bold" aria-hidden="true" /><span className="x-sr">{c.name}</span></> : <span className="x-sr">Not listed</span>}</td>)}
              </tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="c3-sheets" aria-labelledby="c3-sheets-title">
        <div className="c3-head"><p className="c3-tag">Featured products</p><h2 id="c3-sheets-title">Specialized products, in detail.</h2></div>
        <div className="c3-tabs" role="tablist" aria-label="Featured products">
          {FEATURED.map((p, i) => <button key={p.name} type="button" role="tab" aria-selected={sheet === i} aria-controls="c3-sheet" onClick={() => setSheet(i)}><span>{String(i + 1).padStart(2, '0')}</span>{p.name}</button>)}
        </div>
        <div className="c3-sheet" id="c3-sheet" role="tabpanel">
          <figure>
            {FEATURED.map((p, i) => <img key={p.name} className={sheet === i ? 'is-on' : ''} src={img(sheetImages[i])} alt={sheet === i ? p.alt : ''} loading="lazy" />)}
            <figcaption>{product.contextImage ? 'Application context photograph' : product.kind}</figcaption>
          </figure>
          <div>
            <p className="c3-flag">{product.tag}</p>
            <h3>{product.name}</h3>
            <p className="c3-lede">{product.text}</p>
            <table>
              <tbody>
                <tr><th scope="row">Type</th><td>{product.kind}</td></tr>
                <tr><th scope="row">Applications</th><td><ul>{product.points.map(point => <li key={point}>{point}</li>)}</ul></td></tr>
                {product.formats.length > 0 && <tr><th scope="row">Formats</th><td><ul>{product.formats.map(f => <li key={f}>{f}</li>)}</ul></td></tr>}
                <tr><th scope="row">Support</th><td>{sheet === 0 ? COPY.arbGuide : 'Product selection, application requirements and delivery planning, worked through with your team.'}</td></tr>
              </tbody>
            </table>
            {sheet === 0 && <p className="c3-fine">{COPY.arbFine}</p>}
            <div className="c3-detail-actions">
              <a className="c3-btn" href={product.href}>View {product.name}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="c3-btn c3-btn-line" href="#quote">Discuss your application</a>
            </div>
          </div>
        </div>
      </section>

      <section className="c3-band" aria-label="Supply yard">
        <img src={img('category-water')} alt="Corrugated steel culverts staged in a supply yard" loading="lazy" width="1800" height="1350" />
        <div><p className="c3-tag">From specification to site</p><h2>The right solution has to work beyond the page.</h2></div>
      </section>

      <section className="c3-process" aria-label="How Centerfield supports a project">
        <div className="c3-process-copy"><p>{COPY.spec1}</p><p>{COPY.spec2}</p></div>
        <ol>{SPEC_STEPS.map((step, i) => <li key={step} data-reveal style={{ '--i': i }}><span>{String(i + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
        <ul className="c3-pillars">{PILLARS.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>

      <section className="c3-services" aria-labelledby="c3-services-title">
        <div className="c3-head"><p className="c3-tag">Services in the field</p><h2 id="c3-services-title">Good products. Great backup.</h2><p>{COPY.services}</p></div>
        <div className="c3-service-grid">
          {SERVICES.map((s, i) => { const Icon = serviceIcons[i]; return <a key={s.name} href={s.href}><Icon size={30} aria-hidden="true" /><span>{`SV-${String(i + 1).padStart(2, '0')}`}</span><h3>{s.name}</h3><p>{s.text}</p><ArrowUpRight size={20} aria-hidden="true" /></a>; })}
          <a className="c3-service-cta" href="#quote"><h3>Not sure which service fits?</h3><p>Tell us the location, application and timing.</p><span>Start an enquiry<ArrowUpRight size={18} aria-hidden="true" /></span></a>
        </div>
      </section>

      <section className="c3-evidence" aria-labelledby="c3-evidence-title">
        <div className="c3-head"><p className="c3-tag">Proof from the field</p><h2 id="c3-evidence-title">Real projects. Open documents.</h2></div>
        <div className="c3-evidence-grid">
          {CASES.map(c => <a key={c.name} href={c.href} className="c3-case" data-reveal>
            <div><img src={img(c.image)} alt={c.alt} loading="lazy" /></div>
            <span>Case study · {c.name}, {c.place}</span><h3>{c.title}</h3><p>{c.text}</p><small>{c.note}</small>
          </a>)}
          <div className="c3-docs">
            <h3>Technical resources</h3>
            {RESOURCES.map(r => <a key={r.file} href={`/resources/${r.file}`} target="_blank" rel="noreferrer"><img src={img(r.cover)} alt="" loading="lazy" /><span><small>{r.type} / PDF</small><strong>{r.name}</strong></span><DownloadSimple size={20} aria-hidden="true" /></a>)}
            <a className="c3-docs-all" href="/resources/">All resources<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="c3-team" aria-labelledby="c3-team-title">
        <figure><img src={img('team-chat')} alt="Three people in conversation outside the Centerfield Supply office" loading="lazy" width="1372" height="896" /></figure>
        <div>
          <p className="c3-tag">People. Experience. Partnership.</p>
          <h2 id="c3-team-title">Close to the work. In your corner.</h2>
          <p>{COPY.team}</p><p>{COPY.team2}</p>
          <div className="c3-partner"><h3>Partnership built in.</h3><p>{COPY.partner}</p></div>
          <a className="c3-btn c3-btn-line" href="/about/">About Centerfield<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="c3-quote" id="quote" aria-labelledby="c3-quote-title">
        <aside>
          <p className="c3-tag">Let’s get to work</p>
          <h2 id="c3-quote-title">Tell us what you’re working on.</h2>
          <p>{COPY.quote}</p>
          <a className="c3-quote-phone" href={PHONE_HREF}>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="c3-quote-addr">Grande Prairie + Edmonton<br />{COPY.address[0]}<br />{COPY.address[1]}</p>
        </aside>
        <div><div className="c3-console-bar"><span>Quote request</span><span>Opens in your email app</span></div><QuoteForm /></div>
      </section>
    </main>
    <Footer />
  </div>;
}
