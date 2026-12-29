import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Globe2, Menu, MoveUpRight, Play, Sparkles } from "lucide-react";

const homes = [
  { name: "The Palm Residence", place: "Palm Jumeirah, Dubai", price: "From $8,450,000", type: "WATERFRONT VILLA", image: "photo-1613490493576-7 각" },
  { name: "Kensington House", place: "Kensington, London", price: "From $6,200,000", type: "HERITAGE RESIDENCE", image: "photo-1600607687939-ce8a6c25118c" },
  { name: "Azure Shore Penthouse", place: "Miami Beach, Florida", price: "From $4,750,000", type: "PENTHOUSE", image: "photo-1600566753086-00f18fb6b3ea" }
];

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=85`;

export default function Home() {
  return <main>
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">F<span>.</span></span><span className="brand-name">FAISAL ESTATES<small>PRIVATE PROPERTY COLLECTION</small></span></a>
      <nav className="desktop-nav"><a href="#properties">Properties</a><a href="#destinations">Destinations</a><a href="#approach">Our approach</a><a href="#journal">Journal</a></nav>
      <a className="header-contact" href="https://wa.me/2349050367616" target="_blank" rel="noreferrer">ENQUIRE <ArrowUpRight size={14}/></a>
      <button className="mobile-menu" aria-label="Menu"><Menu/></button>
    </header>

    <section className="hero">
      <div className="hero-image" style={{backgroundImage:`linear-gradient(90deg,rgba(5,5,5,.72),rgba(5,5,5,.12)),url(${image("photo-1600210492486-724fe5c67fb0")})`}}/>
      <div className="hero-content">
        <p className="eyebrow"><span/> A MORE CONSIDERED WAY TO LIVE</p>
        <h1>Beyond properties.<br/><em>Extraordinary living.</em></h1>
        <p className="hero-copy">A considered collection of remarkable homes and rare opportunities in the world’s most inspiring destinations.</p>
        <div className="hero-actions"><a className="button button-light" href="#properties">EXPLORE COLLECTION <ArrowUpRight size={16}/></a><a className="text-link" href="#approach"><span className="play"><Play size={12} fill="currentColor"/></span> DISCOVER OUR WORLD</a></div>
      </div>
      <div className="hero-bottom"><span>01 / 04</span><span className="hero-location">PRIVATE RESIDENCES · GLOBAL PERSPECTIVE</span><a href="#properties">SCROLL TO DISCOVER <ArrowDown size={13}/></a></div>
      <div className="vertical-note">INDEPENDENT PROPERTY ADVISORY · EST. FOR THE EXTRAORDINARY</div>
    </section>

    <section className="intro section-wrap" id="approach">
      <div className="section-kicker">01 — THE FAISAL PERSPECTIVE</div>
      <div className="intro-grid"><h2>Some places are<br/>more than <em>places.</em></h2><div><p className="intro-lead">They become part of your story.</p><p className="muted">We believe finding a property should be as meaningful as the life you imagine within it. Our world is shaped around exceptional spaces, thoughtful guidance and a distinctly personal perspective.</p><a className="under-link" href="#destinations">GET TO KNOW US <ArrowUpRight size={15}/></a></div></div>
    </section>

    <section className="collection section-wrap" id="properties">
      <div className="section-heading"><div><div className="section-kicker">02 — THE COLLECTION</div><h2>Exceptional by <em>nature.</em></h2></div><a className="under-link" href="mailto:hello@faisalestates.example">REQUEST PRIVATE ACCESS <ArrowUpRight size={15}/></a></div>
      <div className="property-grid">
        <article className="property-card property-feature"><div className="property-image" style={{backgroundImage:`url(${image("photo-1613490493576-7efa4a57c7b3")})`}}/><span className="property-tag">FEATURED RESIDENCE</span><div className="property-info"><div><small>WATERFRONT VILLA · DUBAI</small><h3>The Palm Residence</h3><p>Palm Jumeirah, Dubai</p></div><strong>From $8,450,000</strong></div></article>
        <article className="property-card"><div className="property-image" style={{backgroundImage:`url(${image("photo-1600607687939-ce8a6c25118c")})`}}/><div className="property-info"><div><small>CONTEMPORARY ESTATE · LONDON</small><h3>Kensington House</h3><p>Kensington, London</p></div><strong>From $6,200,000</strong></div></article>
        <article className="property-card"><div className="property-image" style={{backgroundImage:`url(${image("photo-1600566753086-00f18fb6b3ea")})`}}/><div className="property-info"><div><small>PENTHOUSE · MIAMI</small><h3>Azure Shore</h3><p>Miami Beach, Florida</p></div><strong>From $4,750,000</strong></div></article>
      </div>
      <p className="demo-note">Illustrative portfolio concept. Property names, availability and prices are examples, not live listings.</p>
    </section>

    <section className="destinations" id="destinations"><div className="destination-photo" style={{backgroundImage:`url(${image("photo-1512453979798-5ea266f8880c")})`}}/><div className="destination-copy"><div className="section-kicker">03 — A WORLD OF POSSIBILITY</div><h2>Rooted in place.<br/><em>Open to the world.</em></h2><p>From the energy of global capitals to the quiet of coastal hideaways, discover places that speak to the way you want to live.</p><a className="button button-outline" href="mailto:hello@faisalestates.example">EXPLORE DESTINATIONS <ArrowUpRight size={15}/></a><div className="destination-stats"><div><strong>01</strong><span>A PERSONAL<br/>PERSPECTIVE</span></div><div><strong>∞</strong><span>POSSIBILITIES<br/>WITHOUT BORDERS</span></div></div></div></section>

    <section className="statement section-wrap" id="journal"><Sparkles size={18}/><p>“Luxury is not simply what you own.<br/><em>It is how a place makes you feel.</em>”</p><span>THE FAISAL ESTATES PHILOSOPHY</span></section>
    <footer><div className="footer-top"><a className="brand" href="#"><span className="brand-mark">F<span>.</span></span><span className="brand-name">FAISAL ESTATES<small>PRIVATE PROPERTY COLLECTION</small></span></a><div className="footer-cta"><span>YOUR NEXT CHAPTER STARTS HERE.</span><a href="https://wa.me/2349050367616" target="_blank" rel="noreferrer">LET’S TALK <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© 2026 FAISAL ESTATES · CONCEPT WEBSITE</span><span>BEYOND PROPERTIES. EXTRAORDINARY LIVING.</span><a href="tel:+2349050367616">+234 905 036 7616</a></div><p className="disclaimer">Demonstration website. Listings, prices and portfolio details are illustrative and do not represent verified properties or transactions.</p></footer>
  </main>;
}