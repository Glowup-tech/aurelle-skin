import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/")({ component: Index });

const products = [
  { id: 1, name: "The Renewal Serum", kind: "BARRIER + RADIANCE", price: 68, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85", tone: "sage" },
  { id: 2, name: "Cloudmilk Cleanser", kind: "DAILY CLEANSER", price: 42, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85", tone: "sand" },
  { id: 3, name: "Dewdrop Concentrate", kind: "DEEP HYDRATION", price: 56, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=85", tone: "cream" },
  { id: 4, name: "Nightfall Renewal", kind: "OVERNIGHT CARE", price: 74, image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85", tone: "olive" },
];

function Index() {
  const [cart, setCart] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [skin, setSkin] = useState("Balanced");
  const [concern, setConcern] = useState("Dullness");
  const [submitted, setSubmitted] = useState(false);
  const total = useMemo(() => cart.reduce((sum, id) => sum + (products.find(p => p.id === id)?.price ?? 0), 0), [cart]);
  const add = (id: number) => setCart(current => [...current, id]);
  return (
    <main className="aurelle">
      <div className="announcement">A quieter kind of skincare. Complimentary shipping on orders over $85.</div>
      <header className="nav-wrap">
        <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><span/><span/></button>
        <a className="wordmark" href="#top">AURELLE<span>®</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a><a href="#philosophy" onClick={() => setMenuOpen(false)}>Our philosophy</a><a href="#journal" onClick={() => setMenuOpen(false)}>The journal</a>
        </nav>
        <button className="bag-button" onClick={() => document.getElementById("bag")?.scrollIntoView({ behavior: "smooth" })}>Bag <span>{cart.length}</span></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" role="img" aria-label="Sculptural skincare bottles in warm natural light" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow light">SKIN, IN ITS OWN TIME</p>
          <h1>Care that<br/><em>comes naturally.</em></h1>
          <p className="hero-sub">Thoughtful formulas. Considered rituals.<br/>A softer approach to feeling at home in your skin.</p>
          <a className="button button-light" href="#shop">Discover the collection <span>↗</span></a>
        </div>
        <div className="hero-index"><span>01</span><i/> THE DAILY RITUAL</div>
        <div className="hero-bottom"><span>FORMULATED WITH INTENTION</span><span>EST. MMXXIV · NEW YORK</span></div>
      </section>

      <section className="intro" id="philosophy">
        <div className="intro-mark">A.</div>
        <p className="eyebrow">A DIFFERENT KIND OF ROUTINE</p>
        <h2>Less, but <em>better.</em><br/>Always with purpose.</h2>
        <p className="intro-text">We believe good skincare should feel like a deep breath. A small collection of hardworking essentials, made to work with your skin, not against it.</p>
        <a href="#journal" className="text-link">The AURELLE approach <span>↗</span></a>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-head"><div><p className="eyebrow">THE EDIT</p><h2>Meet your <em>essentials.</em></h2></div><a className="text-link" href="#all-products">View all products ↗</a></div>
        <div className="product-grid" id="all-products">
          {products.map((p, i) => <article className="product-card" key={p.id}>
            <div className={`product-image ${p.tone}`}><img src={p.image} alt={p.name} loading="lazy"/><span className="product-number">0{i + 1}</span><button className="quick-add" onClick={() => add(p.id)} aria-label={`Add ${p.name} to bag`}>+</button></div>
            <div className="product-meta"><div><p className="product-kind">{p.kind}</p><h3>{p.name}</h3></div><span>${p.price}</span></div>
          </article>)}
        </div>
      </section>

      <section className="ritual-band">
        <div className="ritual-photo" />
        <div className="ritual-copy"><p className="eyebrow light">YOUR SKIN, YOUR RHYTHM</p><h2>A ritual that<br/><em>feels like you.</em></h2><p>There is no one-size-fits-all when it comes to skin. Find a thoughtful starting point, shaped around what your skin needs today.</p><button className="button button-outline" onClick={() => { setQuizOpen(true); setSubmitted(false); }}>Find your ritual <span>↗</span></button></div>
      </section>

      <section className="ingredients" id="journal"><div className="ingredients-head"><p className="eyebrow">THE GOOD IN EVERY DROP</p><h2>Only what your skin<br/><em>needs.</em></h2><p>Purposeful ingredients, selected for the way they support your skin's natural balance.</p></div><div className="ingredient-list"><div><span>01</span><h3>Niacinamide</h3><p>For a more even-looking tone and balanced feel.</p><b>CLARITY</b></div><div><span>02</span><h3>Hyaluronic acid</h3><p>Draws in hydration for a supple, dewy finish.</p><b>HYDRATION</b></div><div><span>03</span><h3>Ceramides</h3><p>Help support the skin's protective moisture barrier.</p><b>COMFORT</b></div></div></section>

      <section className="quote-section"><p className="eyebrow">A NOTE TO YOUR SKIN</p><blockquote>“The best routine is the one that lets you feel <em>like yourself.</em>”</blockquote><span>AURELLE SKIN · THE DAILY PRACTICE</span></section>

      <section className="newsletter"><div><p className="eyebrow light">LET GOOD THINGS IN</p><h2>A little more<br/><em>room to glow.</em></h2></div><form onSubmit={e => { e.preventDefault(); alert("Thank you. This demo form is not connected to an email platform."); }}><label htmlFor="email">Occasional notes on skin, ritual and the things we love.</label><div className="email-line"><input id="email" type="email" placeholder="Your email address" required/><button aria-label="Subscribe">↗</button></div><small>By subscribing, you agree to receive occasional updates from AURELLE.</small></form></section>

      <footer className="footer"><a className="wordmark footer-mark" href="#top">AURELLE<span>®</span></a><p>Skincare, considered.</p><div><a href="#shop">Shop</a><a href="#philosophy">Our philosophy</a><a href="#journal">Journal</a><a href="mailto:hello@aurelleskin.example">Contact</a></div><small>© 2026 AURELLE SKIN. CONCEPT STORE BY GLOWUP TECH.</small></footer>

      <section className="bag-panel" id="bag"><div><p className="eyebrow">YOUR SELECTION</p><h2>The bag <em>({cart.length})</em></h2></div>{cart.length ? <><ul>{cart.map((id, i) => { const p = products.find(x => x.id === id)!; return <li key={`${id}-${i}`}><span>{p.name}</span><b>${p.price}</b><button onClick={() => setCart(c => c.filter((_, n) => n !== i))}>Remove</button></li>; })}</ul><div className="bag-total"><span>Subtotal</span><b>${total}</b></div><p className="demo-note">Demo storefront only. Checkout and payment are not connected.</p></> : <p className="empty-bag">Your bag is waiting for something lovely.</p>}</section>

      {quizOpen && <div className="modal-backdrop" role="presentation" onClick={() => setQuizOpen(false)}><div className="quiz-modal" role="dialog" aria-modal="true" aria-labelledby="quiz-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setQuizOpen(false)} aria-label="Close">×</button>{!submitted ? <><p className="eyebrow">A MOMENT FOR YOURSELF</p><h2 id="quiz-title">Let's find your<br/><em>starting point.</em></h2><label>How does your skin usually feel?</label><div className="choice-row">{["Dry", "Balanced", "Oily", "Combination"].map(x => <button className={skin === x ? "choice selected" : "choice"} onClick={() => setSkin(x)} key={x}>{x}</button>)}</div><label>What would you most like to focus on?</label><div className="choice-row">{["Dullness", "Dehydration", "Texture", "Sensitivity"].map(x => <button className={concern === x ? "choice selected" : "choice"} onClick={() => setConcern(x)} key={x}>{x}</button>)}</div><button className="button button-dark" onClick={() => setSubmitted(true)}>See my ritual ↗</button></> : <><p className="eyebrow">YOUR PERSONAL EDIT</p><h2 id="quiz-title">A softer kind<br/><em>of routine.</em></h2><p className="result-copy">For {skin.toLowerCase()} skin focused on {concern.toLowerCase()}, start simply: a gentle cleanse, a hydrating layer and daily moisturiser. Introduce one new product at a time and adjust based on how your skin responds.</p><div className="result-products">{products.slice(0, 3).map(p => <div key={p.id}><span>{p.kind}</span><b>{p.name}</b></div>)}</div><p className="demo-note">Illustrative routine only, not medical or dermatological advice.</p><button className="button button-dark" onClick={() => setQuizOpen(false)}>Continue exploring ↗</button></>}</div></div>}
    </main>
  );
}
