import './record-studies.css';

const stats=[
 ['140+','Years of combined industry experience','Pipeline, environmental, civil, geosynthetics and supply chain.'],
 ['200,000','Bags of bentonite coordinated','Historical project supply.'],
 ['08','Product categories','From pipeline integrity to construction and safety.'],
 ['06','Industries served','Oil & gas, pipeline, civil earthworks, mining, forestry and rail.'],
 ['03','Provinces with project support','Alberta, British Columbia and Saskatchewan. Environmental specialty products supplied Canada-wide.'],
];
const names=['The field ledger','The branded panorama','The industrial mosaic','The editorial record','The supply dossier','The signature split','The landscape edition'];
const images={crew:'Field crew handling pipeline bag weights',centershield:'Pipeline construction in winter conditions',kemano:'Field equipment on mountainous terrain',team:'Centerfield team outside the office',arb:'Filled AquaRockBag units beside a river'};
function Photo({name='crew'}){return <figure className="rs-photo"><img src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt={images[name]} loading="lazy"/></figure>}
function Brand(){return <img className="rs-brand" src={`${import.meta.env.BASE_URL}images/brand-symbol-outline.svg`} alt="" aria-hidden="true"/>}
function Heading(){return <div className="rs-heading"><p className="rs-kicker">Centerfield Supply / The record</p><h3>Experience you<br/>can <em>measure.</em></h3></div>}
function Stats({indexes=[0,1,2,3,4]}){return <dl className="rs-stats">{indexes.map(i=><div className={`rs-stat rs-stat-${i}`} key={i}><dt>{stats[i][1]}</dt><dd className="rs-number">{stats[i][0]}</dd><dd className="rs-note">{stats[i][2]}</dd></div>)}</dl>}
function Design({v}){switch(v){
 case 1:return <><div className="rs-visual"><Photo/><Brand/></div><div className="rs-content"><Heading/><Stats/></div></>;
 case 2:return <><div className="rs-banner"><Photo name="centershield"/><Heading/><Brand/></div><Stats/></>;
 case 3:return <><Heading/><Photo name="arb"/><Stats/><Brand/></>;
 case 4:return <><Heading/><div className="rs-spread"><Photo name="team"/><Stats indexes={[0,1]}/></div><Stats indexes={[2,3,4]}/><Brand/></>;
 case 5:return <><div className="rs-side"><Heading/><Photo name="crew"/><Brand/></div><Stats/></>;
 case 6:return <><div className="rs-title"><Heading/><Brand/></div><div className="rs-middle"><Stats indexes={[0,1]}/><Photo name="kemano"/></div><Stats indexes={[2,3,4]}/></>;
 default:return <><div className="rs-landscape"><Photo name="centershield"/><Brand/></div><div className="rs-paper"><Heading/><Stats/></div></>;
}}
export default function RecordStudies(){return <div className="rs-studies"><nav className="rs-jump" aria-label="Record concepts">{names.map((n,i)=><a href={`#record-${i+1}`} key={n}>0{i+1} / {n}</a>)}</nav>{names.map((name,i)=><section className="ss-option" id={`record-${i+1}`} key={name}><div className="ss-label"><span>0{i+1}</span><h2>{name}</h2><a href={`#record-${i+1}`}>Concept 0{i+1}</a></div><div className={`rs-design rs-v${i+1}`}><Design v={i+1}/></div></section>)}</div>}
