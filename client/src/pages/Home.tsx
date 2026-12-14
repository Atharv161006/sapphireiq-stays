import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type Listing = {
  id: number;
  name: string;
  location: string;
  region: string;
  image: string;
  type: string;
  beds: string;
  rating: number;
  reviews: number;
  price: number;
  note: string;
  tags: string[];
};

const listings: Listing[] = [
  {
    id: 1,
    name: "The Tidal House",
    location: "Alibaug, Maharashtra",
    region: "coast",
    image: "/assets/photos/coastal-home.jpg",
    type: "Villa",
    beds: "4 beds · 8 guests",
    rating: 4.96,
    reviews: 84,
    price: 12400,
    note: "Ocean breeze, no rush",
    tags: ["Sea view", "Pool", "Pet friendly"],
  },
  {
    id: 2,
    name: "Moss & Timber",
    location: "Kodaikanal, Tamil Nadu",
    region: "forest",
    image: "/assets/photos/forest-cabin.jpg",
    type: "Cabin",
    beds: "2 beds · 4 guests",
    rating: 4.91,
    reviews: 57,
    price: 7800,
    note: "A slower kind of morning",
    tags: ["Fireplace", "Forest", "Wi-Fi"],
  },
  {
    id: 3,
    name: "Vista No. 7",
    location: "Bandra, Mumbai",
    region: "city",
    image: "/assets/photos/rooftop.jpg",
    type: "Apartment",
    beds: "1 bed · 2 guests",
    rating: 4.88,
    reviews: 112,
    price: 6800,
    note: "The city, from a softer angle",
    tags: ["Rooftop", "Workspace", "City view"],
  },
  {
    id: 4,
    name: "Casa Solana",
    location: "Morjim, Goa",
    region: "coast",
    image: "/assets/photos/coastal-interior.jpg",
    type: "Guesthouse",
    beds: "3 beds · 6 guests",
    rating: 4.94,
    reviews: 39,
    price: 9200,
    note: "Barefoot by design",
    tags: ["Beach access", "Kitchen", "Garden"],
  },
  {
    id: 5,
    name: "Blue Hour Bungalow",
    location: "Varkala, Kerala",
    region: "coast",
    image: "/assets/photos/beach-house.jpg",
    type: "Bungalow",
    beds: "2 beds · 4 guests",
    rating: 4.89,
    reviews: 63,
    price: 6100,
    note: "Sunset is part of the stay",
    tags: ["Ocean view", "Breakfast", "Quiet"],
  },
  {
    id: 6,
    name: "Pine & Powder",
    location: "Manali, Himachal Pradesh",
    region: "forest",
    image: "/assets/photos/snow-cabin.jpg",
    type: "Chalet",
    beds: "3 beds · 6 guests",
    rating: 4.97,
    reviews: 28,
    price: 10500,
    note: "Snow days, properly spent",
    tags: ["Mountain view", "Hot tub", "Fireplace"],
  },
];

const categories = [
  { label: "All stays", icon: Sparkles, value: "all" },
  { label: "Beachfront", icon: Compass, value: "coast" },
  { label: "Cabins & woods", icon: BedDouble, value: "forest" },
  { label: "City breaks", icon: MapPin, value: "city" },
];

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [saved, setSaved] = useState<number[]>([2]);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("Recommended");

  const visibleListings = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const filtered = listings.filter((listing) => {
      const matchesCategory = activeCategory === "all" || listing.region === activeCategory;
      const matchesQuery = !normalizedQuery || `${listing.name} ${listing.location} ${listing.type}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "Price: low to high") return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === "Rating") return [...filtered].sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [activeCategory, query, sortBy]);

  const toggleSaved = (id: number) => {
    setSaved((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id]);
  };

  const estimatedTotal = selectedListing ? selectedListing.price * 2 + 950 : 0;

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SapphireIQ Stays home">
          <span className="brand-mark"><Compass size={17} strokeWidth={2.6} /></span>
          <span>Sapphire<span className="brand-accent">IQ</span> <b>STAYS</b></span>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`}>
          <a href="#stays">Find a stay</a>
          <a href="#story">Our point of view</a>
          <a href="#host">List your home <span className="new-dot">new</span></a>
        </nav>
        <div className="header-actions">
          <button className="host-link" onClick={() => document.getElementById("host")?.scrollIntoView({ behavior: "smooth" })}>Become a host <ArrowRight size={15} /></button>
          <button className="menu-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation"><Menu size={21} /></button>
          <button className="profile-button" aria-label="Open profile"><span>AC</span></button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow light-eyebrow"><span className="eyebrow-line" /> CURATED STAYS, CONSIDERED SLOWLY</div>
            <h1>Find the place<br /><em>that changes</em><br />the pace.</h1>
            <p>Homes with a point of view — for weekends that linger, work trips that breathe, and everywhere in between.</p>
            <div className="hero-note"><span className="note-dot" /> 2,400+ stays selected by people who care where they wake up.</div>
          </div>
          <div className="hero-visual">
            <img src="/assets/photos/coastal-home.jpg" alt="Sunlit coastal home overlooking blue water" />
            <div className="image-wash" />
            <div className="hero-badge"><span>01</span><span>STAY WITH A STORY</span></div>
            <div className="hero-caption"><span>THE TIDAL HOUSE</span><span>ALIBAUG · MAHARASHTRA</span></div>
          </div>
        </section>

        <section className="search-wrap" aria-label="Search stays">
          <div className="search-bar">
            <div className="search-field destination-field">
              <MapPin size={18} />
              <label htmlFor="destination">Where</label>
              <input id="destination" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search destinations" />
            </div>
            <div className="search-divider" />
            <div className="search-field date-field">
              <CalendarDays size={18} />
              <label>When</label>
              <button>12 — 15 Apr <ChevronDown size={14} /></button>
            </div>
            <div className="search-divider" />
            <div className="search-field guests-field">
              <Users size={18} />
              <label>Guests</label>
              <div className="guest-control"><button onClick={() => setGuestCount(Math.max(1, guestCount - 1))} aria-label="Remove guest"><Minus size={13} /></button><span>{guestCount} guests</span><button onClick={() => setGuestCount(guestCount + 1)} aria-label="Add guest"><Plus size={13} /></button></div>
            </div>
            <button className="search-submit" onClick={() => document.getElementById("stays")?.scrollIntoView({ behavior: "smooth" })}><Search size={19} /><span>Search</span></button>
          </div>
          <div className="search-suggestion"><Sparkles size={13} /> Try “a quiet weekend by the sea”</div>
        </section>

        <section className="content-section" id="stays">
          <div className="section-intro">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> THE SHORTLIST</div>
              <h2>Stays worth<br /><em>slowing down for.</em></h2>
            </div>
            <p className="section-description">A small edit of homes, cabins, and rooms with a little more soul. Every stay is reviewed for the details that make a trip feel like yours.</p>
          </div>

          <div className="category-row">
            <div className="category-scroll">
              {categories.map(({ label, icon: Icon, value }) => <button key={value} className={`category-pill ${activeCategory === value ? "active" : ""}`} onClick={() => setActiveCategory(value)}><Icon size={16} /> {label}</button>)}
            </div>
            <div className="sort-wrap">
              <button className="filter-button" onClick={() => setSortOpen(!sortOpen)}><SlidersHorizontal size={16} /> Sort <ChevronDown size={14} /></button>
              {sortOpen && <div className="sort-menu">{["Recommended", "Price: low to high", "Rating"].map((option) => <button key={option} onClick={() => { setSortBy(option); setSortOpen(false); }}>{option}{sortBy === option && <Check size={14} />}</button>)}</div>}
            </div>
          </div>

          <div className="results-meta"><span>{visibleListings.length} stays</span><span className="results-rule" /><span>{activeCategory === "all" ? "Everywhere, for now" : categories.find((category) => category.value === activeCategory)?.label}</span></div>

          {visibleListings.length > 0 ? <div className="listing-grid">{visibleListings.map((listing) => <article className="listing-card" key={listing.id}>
            <div className="listing-image-wrap">
              <img src={listing.image} alt={listing.name} className="listing-image" />
              <button className={`save-button ${saved.includes(listing.id) ? "saved" : ""}`} onClick={() => toggleSaved(listing.id)} aria-label={saved.includes(listing.id) ? "Remove from saved stays" : "Save stay"}><Heart size={18} fill={saved.includes(listing.id) ? "currentColor" : "none"} /></button>
              {listing.id === 1 && <span className="editor-pick">Editor’s pick</span>}
            </div>
            <button className="listing-info" onClick={() => setSelectedListing(listing)}>
              <div className="listing-title-row"><h3>{listing.name}</h3><span className="rating"><Star size={13} fill="currentColor" /> {listing.rating}</span></div>
              <p className="listing-location">{listing.location}</p>
              <p className="listing-meta">{listing.type} · {listing.beds}</p>
              <div className="listing-bottom"><span><strong>{formatPrice(listing.price)}</strong> night</span><span className="arrow-circle"><ArrowRight size={15} /></span></div>
            </button>
          </article>)}</div> : <div className="empty-state"><Compass size={32} /><h3>No stays on this route yet.</h3><p>Try another destination or clear the category filter.</p><button onClick={() => { setQuery(""); setActiveCategory("all"); }}>Reset discovery</button></div>}
        </section>

        <section className="story-section" id="story">
          <div className="story-image"><img src="/assets/photos/coastal-interior.jpg" alt="Light-filled coastal interior" /><span className="story-stamp">S / IQ</span></div>
          <div className="story-copy"><div className="eyebrow"><span className="eyebrow-line" /> WHY SAPPHIREIQ</div><h2>Travel is better<br /><em>when it feels like you.</em></h2><p>We believe the best stays are not the loudest ones. They are the homes with good light, the hosts who leave fruit on the counter, the places that let you become a little more yourself.</p><button className="text-link">Read our point of view <ArrowRight size={16} /></button><div className="story-stat"><strong>01</strong><span>Fewer, better<br />places to begin.</span></div></div>
        </section>

        <section className="route-section" id="host">
          <div className="route-copy"><div className="eyebrow light-eyebrow"><span className="eyebrow-line" /> THE SAPPHIREIQ ROUTE</div><h2>Your next<br /><em>good idea</em> starts here.</h2><p>Know a place that deserves a slower look? Share your home with curious guests, on your terms, with a little more support from day one.</p><button className="light-button">List your home <ArrowRight size={16} /></button></div>
          <div className="route-map"><div className="map-grid" /><div className="map-orbit orbit-one" /><div className="map-orbit orbit-two" /><div className="map-pin pin-one"><span>GOA</span></div><div className="map-pin pin-two"><span>KODAIKANAL</span></div><div className="map-pin pin-three"><span>MUMBAI</span></div><div className="route-label"><span className="pulse" /> 2,400+ places with a point of view</div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Compass size={17} strokeWidth={2.6} /></span><span>Sapphire<span className="brand-accent">IQ</span> <b>STAYS</b></span></a><p>Small stays, wide horizons.</p></div><div className="footer-links"><div><span>EXPLORE</span><a href="#stays">Find a stay</a><a href="#story">Our story</a></div><div><span>HOST</span><a href="#host">List your home</a><a href="#host">Host resources</a></div><div><span>COMPANY</span><a href="#story">Journal</a><a href="#story">Contact</a></div></div><div className="footer-bottom"><span>© 2026 SapphireIQ Stays</span><span>Made for the in-between.</span></div></footer>

      {selectedListing && <div className="detail-overlay" onClick={() => setSelectedListing(null)}><aside className="detail-panel" onClick={(event) => event.stopPropagation()}><button className="close-detail" onClick={() => setSelectedListing(null)} aria-label="Close details"><X size={20} /></button><img src={selectedListing.image} alt={selectedListing.name} /><div className="detail-body"><div className="eyebrow"><span className="eyebrow-line" /> {selectedListing.type.toUpperCase()}</div><h2>{selectedListing.name}</h2><p className="detail-location"><MapPin size={15} /> {selectedListing.location}</p><div className="detail-rating"><Star size={14} fill="currentColor" /> {selectedListing.rating} <span>· {selectedListing.reviews} reviews</span></div><p className="detail-description">{selectedListing.note}. A considered base for the kind of trip you’ll still be thinking about on the way home.</p><div className="detail-tags">{selectedListing.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="booking-box"><div><span className="booking-label">YOUR STAY</span><strong>12 — 15 Apr</strong><small>2 nights · {guestCount} guests</small></div><div className="booking-price"><strong>{formatPrice(estimatedTotal)}</strong><small>estimated total</small></div></div><button className="reserve-button" onClick={() => alert("Booking flow ready for the API milestone.")}>Reserve this stay <ArrowRight size={17} /></button><p className="secure-note"><Check size={14} /> You won’t be charged yet</p></div></aside></div>}
    </div>
  );
}
