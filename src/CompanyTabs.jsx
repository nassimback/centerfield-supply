import {useState} from 'react';
import {ArrowUpRight} from '@phosphor-icons/react';
import './company-tabs.css';

export default function CompanyTabs({items,variant=1,study=false}){
  const [active,setActive]=useState(0);
  const selected=items[active];
  return <section className={`company-tabs company-tabs--${variant}${study?' company-tabs--study':''}`} aria-label="More about Centerfield">
    <div className="company-tabs-heading"><p>Centerfield Supply / About</p><h2>More about Centerfield.</h2></div>
    <div className="company-tabs-layout">
      <div className="company-tabs-list" role="tablist" aria-label="Company topics">
        {items.map((item,i)=><button key={item.path} id={`${study?`study-${variant}`:'company'}-tab-${i}`} type="button" role="tab" aria-selected={active===i} aria-controls={`${study?`study-${variant}`:'company'}-panel`} tabIndex={active===i?0:-1} onClick={()=>setActive(i)} onKeyDown={event=>{if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(event.key))return;event.preventDefault();let next=event.key==='Home'?0:event.key==='End'?items.length-1:(active+(event.key==='ArrowRight'||event.key==='ArrowDown'?1:-1)+items.length)%items.length;setActive(next);event.currentTarget.parentElement.children[next].focus();}}><span className="company-tabs-number">{String(i+1).padStart(2,'0')}</span><span>{item.name}</span><ArrowUpRight size={20} aria-hidden="true"/></button>)}
      </div>
      <div className="company-tabs-panel" id={`${study?`study-${variant}`:'company'}-panel`} role="tabpanel" aria-labelledby={`${study?`study-${variant}`:'company'}-tab-${active}`} tabIndex={0} key={selected.path}>
        <div className="company-tabs-photo"><img src={`${import.meta.env.BASE_URL}images/${selected.image}.webp`} alt={selected.imageAlt||`${selected.name} at Centerfield Supply`} loading="lazy"/></div>
        <div className="company-tabs-copy"><p className="company-tabs-kicker">{String(active+1).padStart(2,'0')} / Centerfield Supply</p><h3>{selected.title}</h3><p>{selected.description}</p><a href={selected.path}>Discover {selected.name}<ArrowUpRight size={21} aria-hidden="true"/></a></div>
      </div>
    </div>
    <img className="company-tabs-motif" src={`${import.meta.env.BASE_URL}images/brand-symbol-outline.svg`} alt="" aria-hidden="true"/>
  </section>
}
