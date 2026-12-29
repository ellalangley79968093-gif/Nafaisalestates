"use client";
import {useState} from "react";
import {ArrowLeft,ArrowRight} from "lucide-react";

type Props={name:string;images:string[]};
export default function PropertyGallery({name,images}:Props){
 const [index,setIndex]=useState(0);
 const [touchStart,setTouchStart]=useState<number|null>(null);
 const move=(step:number)=>setIndex(current=>(current+step+images.length)%images.length);
 return <section className="property-gallery" aria-label={name+" photo gallery"} onTouchStart={e=>setTouchStart(e.touches[0].clientX)} onTouchEnd={e=>{if(touchStart===null)return;const delta=e.changedTouches[0].clientX-touchStart;if(Math.abs(delta)>45)move(delta<0?1:-1);setTouchStart(null);}}>
  <div className="gallery-frame"><img src={images[index]} alt={name+" — photograph "+(index+1)} /><span className="gallery-count">{String(index+1).padStart(2,"0")} / {String(images.length).padStart(2,"0")}</span><button className="gallery-arrow gallery-prev" onClick={()=>move(-1)} aria-label="Previous photograph"><ArrowLeft/></button><button className="gallery-arrow gallery-next" onClick={()=>move(1)} aria-label="Next photograph"><ArrowRight/></button></div>
  <div className="gallery-thumbs">{images.map((src,i)=><button key={src} className={i===index?"active":""} onClick={()=>setIndex(i)} aria-label={"Show photograph "+(i+1)}><img src={src} alt=""/></button>)}</div>
  <p className="gallery-hint">SWIPE TO EXPLORE · {images.length} PHOTOGRAPHS</p>
 </section>;
}
