"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";

const homes = [
 {slug:"oceancrest-miami",name:"Oceancrest House",city:"Miami Beach",state:"Florida",country:"USA",type:"Waterfront Villa",price:6850000,beds:5,baths:6,area:"6,200 sq ft",image:"photo-1600566753086-00f18fb6b3ea",description:"A contemporary coastal residence imagined for open-air living, with generous entertaining spaces and a seamless relationship to the water."},
 {slug:"the-hudson-residence",name:"The Hudson Residence",city:"Manhattan",state:"New York",country:"USA",type:"Penthouse",price:4250000,beds:3,baths:3,area:"2,850 sq ft",image:"photo-1600607687939-ce8a6c25118c",description:"A refined city home with expansive glazing, tailored interiors and a considered layout above the energy of Manhattan."},
 {slug:"canyon-view-estate",name:"Canyon View Estate",city:"Beverly Hills",state:"California",country:"USA",type:"Modern Estate",price:12900000,beds:6,baths:8,area:"9,400 sq ft",image:"photo-1600566753086-00f18fb6b3ea",description:"A private hillside retreat with sculptural architecture, generous terraces and an elegant indoor-outdoor lifestyle."},
 {slug:"palm-residence",name:"The Palm Residence",city:"Palm Jumeirah",state:"Dubai",country:"UAE",type:"Waterfront Villa",price:8450000,beds:5,baths:6,area:"7,100 sq ft",image:"photo-1600210492486-724fe5c67fb0",description:"An illustrative island residence concept with resort-inspired spaces, landscaped outdoor living and views across the water."},
 {slug:"kensington-house",name:"Kensington House",city:"Kensington",state:"London",country:"UK",type:"Heritage Residence",price:6200000,beds:4,baths:4,area:"3,900 sq ft",image:"photo-1600607687920-4e2a09cf159d",description:"A graceful period-inspired London home concept balancing classic proportions with calm contemporary finishes."},
 {slug:"azure-shore",name:"Azure Shore Penthouse",city:"Miami Beach",state:"Florida",country:"USA",type:"Penthouse",price:4750000,beds:3,baths:4,area:"3,200 sq ft",image:"photo-1600566753190-17f0baa2a6c3",description:"A light-filled penthouse concept with broad terraces, relaxed coastal materials and room for effortless entertaining."}
];
const money=(n:number)=>"$"+n.toLocaleString("en-US");
const photo=(id:string)=>"https://images.unsplash.com/"+id+"?auto=format&fit=crop&w=1200&q=85";

export default function PropertiesPage(){
 const [query,setQuery]=useState(""); const [type,setType]=useState("All properties"); const [country,setCountry]=useState("All locations");
 const shown=useMemo(()=>homes.filter(h=>(h.name+" "+h.city+" "+h.state+" "+h.country).toLowerCase().includes(query.toLowerCase())&&(type==="All properties"||h.type===type)&&(country==="All locations"||h.country===country)),[query,type,country]);
 return <main className="listing-page">
  <header className="listing-top"><a className="listing-brand" href="/">F<span>.</span> FAISAL ESTATES</a><a href="/" className="listing-back"><ArrowLeft size={15}/> HOME</a></header>
  <section className="listing-hero"><p className="section-kicker">THE PRIVATE COLLECTION / 01</p><h1>Find a place<br/><em>to call extraordinary.</em></h1><p>Explore a considered selection of illustrative residences across sought-after locations.</p></section>
  <section className="listing-controls"><label className="listing-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by property or location"/></label><label><span>PROPERTY TYPE</span><select value={type} onChange={e=>setType(e.target.value)}><option>All properties</option><option>Waterfront Villa</option><option>Penthouse</option><option>Modern Estate</option><option>Heritage Residence</option></select></label><label><span>LOCATION</span><select value={country} onChange={e=>setCountry(e.target.value)}><option>All locations</option><option>USA</option><option>UAE</option><option>UK</option></select></label></section>
  <div className="listing-result"><span>{shown.length.toString().padStart(2,"0")} RESIDENCES</span><span>ILLUSTRATIVE PORTFOLIO · USD</span></div>
  <section className="listing-grid">{shown.map((h,i)=><article className="listing-card" key={h.slug}><a href={"/properties/"+h.slug} className="listing-photo"><img src={photo(h.image)} alt={h.name} loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=photo("photo-1600607687939-ce8a6c25118c");}}/><span>{h.type}</span><b>0{i+1}</b></a><div className="listing-card-body"><div><h2>{h.name}</h2><p>{h.city}, {h.state}, {h.country}</p></div><strong>{money(h.price)}</strong><div className="listing-meta"><span>{h.beds} BEDROOMS</span><span>{h.baths} BATHS</span><span>{h.area}</span></div><a className="listing-detail-link" href={"/properties/"+h.slug}>VIEW RESIDENCE <ArrowUpRight size={15}/></a></div></article>)}</section>
  {shown.length===0&&<p className="listing-empty">No matching residences. Try a different search or filter.</p>}
  <p className="listing-disclaimer">All properties, names, descriptions, photographs, prices and availability shown are illustrative demonstration content. They are not verified listings or offers for sale.</p>
  <footer className="listing-footer">© 2026 FAISAL ESTATES <span>BEYOND PROPERTIES. EXTRAORDINARY LIVING.</span><a href="https://wa.me/2349050367616">PRIVATE ENQUIRIES ↗</a></footer>
 </main>;
}