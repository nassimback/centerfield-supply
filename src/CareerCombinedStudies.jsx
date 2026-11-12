import {useState} from 'react';
import {ArrowUpRight,Check} from '@phosphor-icons/react';
import './career-combined-studies.css';

const concepts=[
 ['The shared foundation','A light editorial split with the acknowledgment integrated into the invitation.'],
 ['The field collage','Two company photographs and a single olive panel connect people, work and place.'],
 ['The panoramic introduction','A wide image leads into a compact two-column invitation and acknowledgment.'],
 ['The landscape inset','A photographic backdrop with a readable paper panel containing all the content.'],
 ['The three-part spread','Headline, field image and contact copy form a three-column composition.'],
 ['The people-first journal','An open editorial layout pairs the invitation with team photography and an inset acknowledgment.'],
 ['The integrated site card','A dark industrial composition places the acknowledgment alongside the project image.'],
 ['The invitation & the land','A light image-led careers section followed by a separate olive acknowledgment.'],
 ['The dark introduction','A charcoal careers panel gives way to a quiet paper acknowledgment.'],
 ['The overlap & the statement','An overlapping invitation card is followed by a compact branded acknowledgment.'],
 ['The team contact sheet','Company photography and a horizontal contact bar precede a restrained text section.'],
 ['The field dossier','A dark editorial careers spread and a separate image-backed acknowledgment.'],
 ['The company conversation','A warm company image and invitation lead into a distinct olive statement.'],
 ['The angled horizon','A wide field photograph and olive invitation sit above a clean acknowledgment.'],
];
const photoData={crew:'Field crew handling pipeline bag weights in the yard',team:'Centerfield Supply team outside their office','team-chat':'Conversation outside the Centerfield office',building:'Centerfield Supply office and team gathering',centershield:'Pipeline construction in winter conditions',kemano:'Remote field work on mountainous terrain at Kemano',arb:'Filled AquaRockBag units beside a river'};
function Photo({name='crew',className=''}){return <figure className={`cc-photo ${className}`}><img src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt={photoData[name]} loading="lazy"/></figure>}
function Heading(){return <div className="cc-heading"><p className="cc-kicker">Careers / Centerfield Supply</p><h3>Bring practical experience <span>to the team.</span></h3></div>}
function Invitation(){return <div className="cc-invitation"><p>Interested in working with Centerfield? Tell us about your experience and the kind of work you are looking for.</p><p className="cc-status">Contact our team to discuss opportunities. No current openings are listed here.</p><div className="cc-actions"><a className="cc-button" href="mailto:sales@centerfieldsupply.ca?subject=Careers%20enquiry">Introduce yourself <ArrowUpRight size={22}/></a><a className="cc-email" href="mailto:sales@centerfieldsupply.ca?subject=Careers%20enquiry">sales@centerfieldsupply.ca</a></div></div>}
function Acknowledgment(){return <div className="cc-ack"><p className="cc-kicker">Acknowledgment / Treaty 8</p><h4>Respect for the land<br/>and its people.</h4><p>Centerfield acknowledges we are privileged to live and work on Treaty 8 territory and extends respect to all original caretakers of these lands.</p></div>}
function Motif(){return <img className="cc-motif" src={`${import.meta.env.BASE_URL}images/brand-symbol-outline.svg`} alt="" aria-hidden="true"/>}
function Design({v}){switch(v){
 case 1:return <div className="cc-unified"><Photo/><div className="cc-content"><Heading/><Invitation/><Acknowledgment/></div></div>;
 case 2:return <div className="cc-unified"><div className="cc-collage"><Photo name="team"/><Photo name="crew"/></div><div className="cc-content"><Heading/><Invitation/></div><Acknowledgment/><Motif/></div>;
 case 3:return <div className="cc-unified"><Photo name="team-chat"/><div className="cc-content"><Heading/><Invitation/></div><Acknowledgment/></div>;
 case 4:return <div className="cc-unified"><Photo name="kemano"/><div className="cc-content"><Heading/><Invitation/><Acknowledgment/></div></div>;
 case 5:return <div className="cc-unified"><Heading/><Photo name="crew"/><Invitation/><Acknowledgment/></div>;
 case 6:return <div className="cc-unified"><div className="cc-content"><Heading/><Invitation/></div><div className="cc-image-column"><Photo name="team"/><Acknowledgment/></div></div>;
 case 7:return <div className="cc-unified"><Heading/><Invitation/><Photo name="centershield"/><Acknowledgment/><Motif/></div>;
 case 8:return <><div className="cc-career"><Photo name="team-chat"/><div className="cc-content"><Heading/><Invitation/></div></div><div className="cc-land"><Acknowledgment/><Motif/></div></>;
 case 9:return <><div className="cc-career"><div className="cc-content"><Heading/><Invitation/></div><Photo name="crew"/></div><div className="cc-land"><Acknowledgment/></div></>;
 case 10:return <><div className="cc-career"><Photo name="building"/><div className="cc-content"><Heading/><Invitation/></div></div><div className="cc-land"><Motif/><Acknowledgment/></div></>;
 case 11:return <><div className="cc-career"><Heading/><div className="cc-contact-sheet"><Photo name="team-chat"/><Photo name="crew"/><Photo name="team"/></div><Invitation/></div><div className="cc-land"><Acknowledgment/></div></>;
 case 12:return <><div className="cc-career"><div className="cc-content"><Heading/><Invitation/></div><Photo name="centershield"/></div><div className="cc-land"><Photo name="kemano"/><Acknowledgment/></div></>;
 case 13:return <><div className="cc-career"><Photo name="team"/><div className="cc-content"><Heading/><Invitation/></div></div><div className="cc-land"><Acknowledgment/><Motif/></div></>;
 default:return <><div className="cc-career"><Photo name="crew"/><div className="cc-content"><Heading/><Invitation/></div></div><div className="cc-land"><Motif/><Acknowledgment/></div></>;
}}
export default function CareerCombinedStudies(){const [filter,setFilter]=useState('all'),[pick,setPick]=useState(null);return <div className="cc-studies"><div className="cc-toolbar"><div><p>Careers + acknowledgment / 14 new directions</p><h2>One story.<br/>Different structures.</h2><p>Every concept includes the careers invitation, enquiry links and the full Treaty 8 acknowledgment.</p></div><div className="cc-filters" aria-label="Filter careers concepts">{[['all','All 14'],['one','One section / 7'],['two','Two sections / 7']].map(([id,label])=><button key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div></div><nav className="cc-jumps" aria-label="Jump to careers concept">{concepts.map(([name],i)=>(filter==='all'||(filter==='one'?i<7:i>=7))&&<a key={name} href={`#career-combined-${i+1}`}>{String(i+1).padStart(2,'0')} / {name}</a>)}</nav>{concepts.map(([name,note],i)=>(filter==='all'||(filter==='one'?i<7:i>=7))&&<section className="ss-option cc-option" id={`career-combined-${i+1}`} key={name}><div className="ss-label"><span>{String(i+1).padStart(2,'0')}</span><div><h2>{name}</h2><p>{i<7?'One combined section':'Two coordinated sections'} · {note}</p></div><button className="cc-pick" aria-pressed={pick===i} onClick={()=>setPick(pick===i?null:i)}>{pick===i?<><Check size={17}/>Favourite</>:'Mark favourite'}</button></div><div className={`cc-design cc-v${i+1}`}><Design v={i+1}/></div></section>)}</div>}
