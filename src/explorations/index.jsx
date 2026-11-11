import { lazy, Suspense } from 'react';
import { CONCEPTS, Switcher, usePageMeta } from './shared.jsx';

const pages = {
  'concept-1': lazy(() => import('./Concept1.jsx')),
  'concept-2': lazy(() => import('./Concept2.jsx')),
  'concept-3': lazy(() => import('./Concept3.jsx')),
  'concept-4': lazy(() => import('./Concept4.jsx')),
};
const covers = ['x/s-trench', 'crew', 'category-reinforcement', 'hero'];
const blurbs = [
  'Full-bleed photography, a category filmstrip and scene-by-scene product storytelling.',
  'A magazine grid on paper white, with a table-of-contents product index and long-form spreads.',
  'A product finder first: live search, an industry-to-product matrix and data-sheet product panels.',
  'Lime-forward and geometric, built from the logo’s angles, with a product lineup and running type.',
];

function Index() {
  usePageMeta('Homepage design explorations');
  return <main className="x-root x-index"><div>
    <img className="x-index-logo" src="/images/x/logo-charcoal-hd.webp" alt="Centerfield Supply" width="800" height="143" />
    <h1>Four homepage directions.</h1>
    <p>Each concept is a complete, working homepage built on the same content and brand identity. The current homepage is unchanged.</p>
    <ol>{CONCEPTS.map(([slug, name, kind], i) => <li key={slug}><a href={`/design-explorations/${slug}`}>
      <img src={`/images/${covers[i]}.webp`} alt="" />
      <div><span>Concept {i + 1} · {kind}</span><h2>{name}</h2><p>{blurbs[i]}</p></div>
    </a></li>)}</ol>
  </div></main>;
}

export default function Explorations({ route }) {
  const slug = route.replace(/^\/design-explorations\/?/, '').replace(/\/$/, '');
  const Page = pages[slug];
  if (!Page) return <Index />;
  return <Suspense fallback={null}><Page /><Switcher current={slug} /></Suspense>;
}
