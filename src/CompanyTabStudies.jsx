import CompanyTabs from './CompanyTabs.jsx';
import {routes} from './InnerPages.jsx';

const names=['The editorial index','The site dossier','The inset contact sheet','The olive briefing','The split dispatch','The horizontal rail','The dark field journal'];
const paths=['/about/','/about/team/','/about/partnerships/','/about/safety/','/about/community/'];
const items=paths.map(path=>routes.find(route=>route.path===path));

export default function CompanyTabStudies(){return names.map((name,i)=><section className="ss-option" key={name}><div className="ss-label"><span>{String(i+1).padStart(2,'0')}</span><h2>{name}</h2><a href={`#company-tabs-${i+1}`}>Concept {String(i+1).padStart(2,'0')}</a></div><div id={`company-tabs-${i+1}`}><CompanyTabs items={items} variant={i+1} study/></div></section>)}
