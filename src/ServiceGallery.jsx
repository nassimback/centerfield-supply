import {useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {Plus,X} from '@phosphor-icons/react';
import './service-gallery.css';

export default function ServiceGallery({images}){
 const [selected,setSelected]=useState(null),close=useRef(null),trigger=useRef(null);
 const src=name=>`${import.meta.env.BASE_URL}images/${name}.webp`;
 useEffect(()=>{if(selected===null)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';close.current?.focus();const key=e=>{if(e.key==='Escape')setSelected(null);if(e.key==='Tab'){e.preventDefault();close.current?.focus()}};document.addEventListener('keydown',key);return()=>{document.body.style.overflow=previous;document.removeEventListener('keydown',key);trigger.current?.focus()}},[selected]);
 return <section className="service-gallery-selected inner-space"><div className="service-gallery-heading"><p>Centerfield Supply / Field perspective</p><h2>Applications &<br/><span>project context.</span></h2><p>Explore the products and field conditions relevant to your project.</p></div><div className="service-contact-sheet">{[...new Set(images)].map((name,i)=><button key={name} onClick={e=>{trigger.current=e.currentTarget;setSelected(name)}} aria-label={`Enlarge application photograph ${i+1}`}><img src={src(name)} alt={`Product and field context, photograph ${i+1}`} loading="lazy"/><Plus size={21} aria-hidden="true"/></button>)}</div>{selected!==null&&createPortal(<div className="service-gallery-lightbox" role="dialog" aria-modal="true" aria-label="Application photograph" onClick={()=>setSelected(null)}><button ref={close} aria-label="Close image" onClick={()=>setSelected(null)}><X size={24}/></button><img src={src(selected)} alt="Enlarged product and field context"/></div>,document.body)}</section>
}
