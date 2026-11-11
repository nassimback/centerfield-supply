import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { CATEGORIES, SERVICES, NAV, COPY, PHONE, PHONE_HREF, EMAIL } from './data.js';
import './shared.css';

export const CONCEPTS = [
  ['concept-1', 'Wide Angle', 'Cinematic industrial'],
  ['concept-2', 'Field Journal', 'Premium editorial'],
  ['concept-3', 'The Catalogue', 'Technical and product-led'],
  ['concept-4', 'Home Field', 'Bold brand-forward'],
];

// Adds .is-in to [data-reveal] nodes as they enter the viewport. Content stays
// visible when motion is reduced or the observer is unavailable.
export function useReveal(rootSelector) {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('x-motion');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); observer.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    root.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [rootSelector]);
}

export function usePageMeta(title) {
  useEffect(() => {
    document.title = `${title} | Centerfield Supply`;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.append(robots);
    return () => robots.remove();
  }, [title]);
}

export function useCategorySearch() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return CATEGORIES.map((category, index) => ({ ...category, index }))
      .filter(c => words.every(w => `${c.name} ${c.text} ${c.examples.join(' ')}`.toLowerCase().includes(w)));
  }, [query]);
  return { query, setQuery, results };
}

export function QuoteForm({ className = '', submitLabel = 'Prepare email enquiry' }) {
  const [prepared, setPrepared] = useState(false);
  function prepare(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project enquiry: ${data.get('interest')} / ${data.get('company')}`;
    const body = `Name: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not supplied'}\nLocation: ${data.get('location')}\nInterest: ${data.get('interest')}\n\n${data.get('details')}\n\nPlease attach any plans or specifications to this email.`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }
  return <form className={`x-form ${className}`} onSubmit={prepare}>
    <label>Name<input name="name" autoComplete="name" required /></label>
    <label>Company<input name="company" autoComplete="organization" required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label>
    <label>Project location / Province<input name="location" required /></label>
    <label>What are you looking for?
      <select name="interest" defaultValue="" required>
        <option value="" disabled>Select a product or service</option>
        <optgroup label="Product categories">{CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}</optgroup>
        <optgroup label="Services">{SERVICES.map(s => <option key={s.name}>{s.name}</option>)}</optgroup>
        <option>Other / Not sure</option>
      </select>
    </label>
    <label className="x-full">Project details<textarea name="details" rows="4" placeholder="Application, quantities, site conditions and timeline. Tell us what you know." required /></label>
    <p className="x-form-note x-full">Prepares an email to our team in your email app. You can add plans or specifications before sending.</p>
    <button className="x-submit x-full" type="submit">{submitLabel}<ArrowUpRight size={22} aria-hidden="true" /></button>
    {prepared && <p className="x-form-feedback x-full" role="status">Your email draft is ready in your email app. Review and send it there, or contact {EMAIL} directly.</p>}
  </form>;
}

export function Footer({ className = '', logo = '/images/x/logo-white-hd.webp' }) {
  return <footer className={`x-footer ${className}`}>
    <div className="x-footer-inner">
      <div className="x-footer-brand">
        <a href="/" aria-label="Centerfield Supply home"><img src={logo} alt="Centerfield Supply" width="800" height="143" /></a>
        <p>{COPY.tagline}</p>
      </div>
      <div><h3>Find us</h3><p>Grande Prairie + Edmonton</p><p>{COPY.address[0]}<br />{COPY.address[1]}</p><a href={PHONE_HREF}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      <div><h3>Explore</h3>{NAV.map(([name, href]) => <a key={href} href={href}>{name}</a>)}<a href="/contact/">Contact</a></div>
      <div><h3>Connect</h3><a href="https://www.linkedin.com/company/centerfield-supply-ltd/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/centerfield_supply/" target="_blank" rel="noreferrer">Instagram</a><a href="/about/careers/">Careers</a><a href="/about/community/">Community / #PitchingIn</a></div>
    </div>
    <p className="x-footer-land">{COPY.land}</p>
    <div className="x-footer-base"><span>© {new Date().getFullYear()} Centerfield Supply Ltd.</span><a href="/privacy-policy/">Privacy policy</a></div>
  </footer>;
}

export function Switcher({ current }) {
  return <nav className="x-switcher" aria-label="Design concepts">
    <a href="/design-explorations/" aria-label="All concepts">Concepts</a>
    {CONCEPTS.map(([slug], i) => <a key={slug} href={`/design-explorations/${slug}`} aria-current={slug === current ? 'page' : undefined} aria-label={`Concept ${i + 1}`}>{i + 1}</a>)}
  </nav>;
}
