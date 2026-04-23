import { useState, useEffect, useRef } from "react";

const PROJECTS = [
  { id: 1,  title: "Candeur40 3BHK",         location: "Miyapur",  style: "Luxury",  duration: "45 days",  testimonial: "Livnest turned our empty flat into a dream home. Every corner is perfect.",                  client: "Arjun & Priya M.",    gradient: ["#1a1410","#2a1f14"], accent: "#c9a96e", num: "01",
    slides: [{ room: "Living Room", image: "/projects/p1-living.jpeg" }, { room: "Bedroom", image: "/projects/p1-bedroom.jpeg" },{ room: "Kitchen", image: "/projects/p1-kitchen.jpeg"},{ room: "Child's Room", image: "/projects/p1-child.jpeg" }] },

  { id: 2,  title: "My Home Tridasa",   location: "Tellapur",     style: "Luxury",  duration: "40 days",  testimonial: "The marble work and lighting are beyond anything we imagined.",                              client: "Suresh R.",           gradient: ["#141418","#1e1a24"], accent: "#b8a8d4", num: "02",
    slides: [{ room: "Living Room", image: "/projects/p2-living.png" }, { room: "Kitchen", image: "/projects/p2-kitchen.png" }, { room: "Bedroom", image: "/projects/p2-bedroom.png" },{room:"Child's Room", image: "/projects/p2-child.png"}] },

  { id: 3,  title: "Golden Pavilion",         location: "Madhapur",     style: "Modern", duration: "30 days",  testimonial: "Our team productivity doubled. The space just feels right.",                                 client: "Nova T",  gradient: ["#101418","#141c20"], accent: "#8ab4c0", num: "03",
    slides: [{ room: "Living Room", image: "/projects/p3-living.jpeg" }, {room: "Bedroom", image: "/projects/p3-bedroom.jpeg"},{ room: "Kitchen", image: "/projects/p3-kitchen.jpeg" },{ room: "Child's Room", image: "/projects/p3-child.jpeg" }] },

  { id: 4,  title: "Gem Nakshathra 3BHK",            location: "Kokapeta",  style: "Luxury",  duration: "30 days",  testimonial: "Every guest asks who designed this. We're so proud of our home.",                          client: "Ramesh & Kavya S.",   gradient: ["#181410","#221a0e"], accent: "#d4a860", num: "04",
    slides: [{ room: "Living Room", image: "/projects/p4-living.jpeg" }, { room: "Bedroom", image: "/projects/p4-bedroom.jpeg" }, { room: "Makeup Area", image: "/projects/p4-wash.jpeg" },{ room: "Child's Room", image: "/projects/p4-guest.jpeg" }] },

  { id: 5,  title: "Sri Sai Residency",      location: "Manganoor,Hyathnagar",       style: "Modern",  duration: "28 days",  testimonial: "Compact but feels incredibly spacious. Genius use of space.",                               client: "Neha P.",             gradient: ["#101418","#181e22"], accent: "#90b4a8", num: "05",
    slides: [{ room: "Living Room", image: "/projects/p5-living.jpeg" }, { room: "Bedroom", image: "/projects/p5-bedroom.jpeg" },{room:"Kitchen", image: "/projects/p5-kitchen.jpeg"}] },

  { id: 6,  title: "Heritage Villa",         location: "Secunderabad",   style: "Classic", duration: "120 days", testimonial: "They preserved our home's character while making it modern.",                               client: "Venkat & Sharda N.", gradient: ["#181410","#201810"], accent: "#c8a870", num: "06",
    slides: [{ room: "Living Room", image: "/projects/p6-living.jpeg" }, { room: "Bedroom", image: "/projects/p6-bedroom.jpeg" }, { room: "Kitchen", image: "/projects/p6-kitchen.jpeg" }] },

  { id: 7,  title: "Tejas Residency",      location: "Miyapur",     style: "Modern",  duration: "30 days",  testimonial: "Floor-to-ceiling luxury. Worth every rupee.",                                               client: "Aditya K.",           gradient: ["#141018","#1a1020"], accent: "#c4a0d8", num: "07",
    slides: [{ room: "Living Room", image: "/projects/p7-living.jpeg" }, { room: "Bedroom", image: "/projects/p7-bedroom.jpeg" }, { room: "Child's Room", image: "/projects/p7-child.jpeg" }] },

  { id: 8,  title: "Minimalist 1BHK",        location: "Kondapur",       style: "Minimal", duration: "22 days",  testimonial: "Clean, calm, and exactly what I needed as a single professional.",                         client: "Divya T.",            gradient: ["#101414","#141c1c"], accent: "#88b8b0", num: "08",
    slides: [{ room: "Living Room", image: "/projects/p8-living.jpeg" }, { room: "Bedroom", image: "/projects/p8-bedroom.jpeg" }] },

  { id: 9,  title: "Family Villa Grande",    location: "Manikonda",      style: "Modern",  duration: "100 days", testimonial: "Our kids love their rooms and we love the whole house!",                                   client: "Prasad & Asha M.",   gradient: ["#141814","#182018"], accent: "#98c090", num: "09",
    slides: [{ room: "Living Room", image: "/projects/p9-living.jpeg" }, { room: "Bedroom", image: "/projects/p9-bedroom.jpeg" }, { room: "Kitchen", image: "/projects/p9-kitchen.jpeg" }] },

  { id: 10, title: "Boutique Café Interior", location: "Banjara Hills",  style: "Minimal", duration: "35 days",  testimonial: "Customers keep coming back just to sit in our café. It's that beautiful.",                  client: "Brew & Beyond",       gradient: ["#181410","#221c10"], accent: "#c8b080", num: "10",
    slides: [{ room: "Office", image: "/projects/p10-office.jpg" }] },

  { id: 11, title: "Royal 4BHK Apartment",   location: "Gachibowli",     style: "Luxury",  duration: "110 days", testimonial: "Regal, warm, and functional. Livnest exceeded every expectation.",                         client: "Dr. Ravi & Meena C.", gradient: ["#181414","#201414"], accent: "#d4a8a0", num: "11",
    slides: [{ room: "Living Room", image: "/projects/p11-living.jpg" }, { room: "Bedroom", image: "/projects/p11-bedroom.jpg" }, { room: "Kitchen", image: "/projects/p11-kitchen.jpg" }] },

  { id: 12, title: "Smart Home Office",      location: "HITEC City",     style: "Modern",  duration: "18 days",  testimonial: "The home office integration is seamless. I work better than ever.",                        client: "Sneha V.",            gradient: ["#101418","#141820"], accent: "#a0b8d0", num: "12",
    slides: [{ room: "Office", image: "/projects/p12-office.jpg" }, { room: "Living Room", image: "/projects/p12-living.jpg" }] },
];
const STYLES = ["All", "Modern", "Luxury", "Minimal", "Classic"];
const ROOM_TYPES = ["All Rooms", "Living Room", "Bedroom", "Kitchen", "Office"];
const LOCATIONS = ["All Locations", "Banjara Hills", "Gachibowli", "HITEC City", "Jubilee Hills", "Madhapur", "Secunderabad", "Kukatpally", "Kondapur", "Manikonda"];
// Helper: get room names from slides array
const getRooms = (p) => p.slides.map(s => s.room);

const NAV_ITEMS = [
  { label: "Home", key: "home" },
  { label: "Projects", key: "projects" },
  { label: "Founder", key: "founder" },
];

const SERVICES_LIST = ["Interior & Exterior", "Electrical", "Fall Ceiling", "Painting", "Tiles Work"];

const WHATSAPP_NUMBER = "+91 95151 65647";
const HERO_WALLPAPER = "/hero-bg.jpg";
const WHATSAPP_MSG = encodeURIComponent("Hi Livnest! I'm interested in a design consultation. Could you please share more details?");

const SOCIAL_LINKS = [
  { name: "Instagram", url: "https://instagram.com/livnestinteriors", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> },
  { name: "Facebook", url: "https://facebook.com/livnestinteriors", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { name: "YouTube", url: "https://youtube.com/@livnestinteriors", icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg> },
];

// ─── HOOKS ───────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, y = 32 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : `translateY(${y}px)`, transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s` }}>
      {children}
    </div>
  );
}

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@200;300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg:#0a0a0a; --bg2:#0e0e0e; --bg3:#111;
    --gold:#c9a96e; --gold-l:#e0c99a; --gold-dim:rgba(201,169,110,0.12);
    --white:#f0ebe4; --muted:#5a5550; --muted2:#7a756e;
    --border:rgba(201,169,110,0.1); --border2:rgba(201,169,110,0.18);
    --serif:'Cormorant Garamond',serif; --sans:'Jost',sans-serif;
    --wa:#25D366;
  }
  html { scroll-behavior:smooth; }
  body { background:var(--bg); color:var(--white); font-family:var(--sans); font-weight:300; -webkit-font-smoothing:antialiased; overflow-x:hidden; cursor:none; }
  button { cursor:none; } a { cursor:none; }

  /* CURSOR */
  .cursor-dot { position:fixed; width:6px; height:6px; background:var(--gold); border-radius:50%; pointer-events:none; z-index:9999; transform:translate(-50%,-50%); }
  .cursor-ring { position:fixed; width:32px; height:32px; border:1px solid rgba(201,169,110,0.45); border-radius:50%; pointer-events:none; z-index:9998; transform:translate(-50%,-50%); transition:left 0.14s ease,top 0.14s ease,width 0.2s,height 0.2s,opacity 0.2s; }
  .cursor-ring.hovering { width:56px; height:56px; border-color:var(--gold); opacity:0.7; }
  @media(max-width:860px) { .cursor-dot,.cursor-ring { display:none; } body,button,a { cursor:auto; } }

  /* NOISE */
  .noise { position:fixed; inset:0; pointer-events:none; z-index:1; opacity:0.025; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); background-size:180px; }

  /* NAV */
  .nav { position:fixed; top:0; left:0; right:0; z-index:500; padding:1.8rem 4rem; display:flex; align-items:center; justify-content:space-between; transition:all 0.5s ease; }
  .nav.solid { background:rgba(10,10,10,0.92); backdrop-filter:blur(24px); padding:1rem 4rem; border-bottom:1px solid var(--border); }
  .nav-logo { font-family:var(--serif); font-size:1.6rem; font-weight:300; letter-spacing:0.14em; color:var(--gold); }
  .nav-logo em { font-style:italic; color:var(--white); }
  .nav-links { display:flex; gap:2.5rem; list-style:none; }
  .nav-link { font-size:0.65rem; font-weight:400; letter-spacing:0.22em; text-transform:uppercase; color:var(--muted2); text-decoration:none; position:relative; transition:color 0.3s; padding-bottom:2px; }
  .nav-link::after { content:''; position:absolute; bottom:-3px; left:0; width:0; height:1px; background:var(--gold); transition:width 0.35s ease; }
  .nav-link:hover,.nav-link.active { color:var(--gold-l); }
  .nav-link:hover::after,.nav-link.active::after { width:100%; }
  .nav-btn { font-family:var(--sans); font-size:0.62rem; letter-spacing:0.2em; text-transform:uppercase; background:var(--gold); color:#0a0a0a; border:none; padding:0.65rem 1.5rem; font-weight:400; transition:background 0.3s,transform 0.2s; }
  .nav-btn:hover { background:var(--gold-l); transform:translateY(-1px); }

  /* HAMBURGER */
  .hamburger { display:none; flex-direction:column; gap:5px; background:transparent; border:none; padding:4px; }
  .hamburger span { display:block; width:22px; height:1.5px; background:var(--gold); transition:all 0.3s; }
  .hamburger.open span:nth-child(1) { transform:rotate(45deg) translate(5px,5px); }
  .hamburger.open span:nth-child(2) { opacity:0; }
  .hamburger.open span:nth-child(3) { transform:rotate(-45deg) translate(5px,-5px); }

  /* MOBILE MENU */
  .mobile-menu { display:none; position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(8,8,8,0.98); backdrop-filter:blur(24px); z-index:490; flex-direction:column; align-items:center; justify-content:center; gap:2.5rem; }
  .mobile-menu.open { display:flex; animation:fadeIn 0.3s ease; }
  .mobile-nav-link { font-family:var(--serif); font-size:2.4rem; font-weight:300; color:var(--muted2); text-decoration:none; letter-spacing:0.08em; transition:color 0.3s; }
  .mobile-nav-link:hover,.mobile-nav-link.active { color:var(--gold); }
  .mobile-book-btn { font-family:var(--sans); font-size:0.65rem; letter-spacing:0.22em; text-transform:uppercase; background:var(--gold); color:#0a0a0a; border:none; padding:1rem 2.5rem; font-weight:400; margin-top:1rem; }

  /* SHARED */
  .eyebrow { font-size:0.6rem; letter-spacing:0.38em; text-transform:uppercase; color:var(--gold); display:flex; align-items:center; gap:0.9rem; margin-bottom:1.2rem; }
  .eyebrow::before { content:''; display:block; width:28px; height:1px; background:var(--gold); flex-shrink:0; }
  .sec-title { font-family:var(--serif); font-size:clamp(2rem,4vw,3.6rem); font-weight:300; line-height:1.12; }
  .sec-title em { font-style:italic; color:var(--gold); }
  .btn-gold { font-family:var(--sans); font-size:0.62rem; letter-spacing:0.2em; text-transform:uppercase; background:var(--gold); color:#0a0a0a; border:none; padding:0.9rem 2.2rem; font-weight:400; transition:background 0.3s,transform 0.2s,box-shadow 0.3s; }
  .btn-gold:hover { background:var(--gold-l); transform:translateY(-2px); box-shadow:0 10px 30px rgba(201,169,110,0.22); }
  .btn-outline { font-family:var(--sans); font-size:0.62rem; letter-spacing:0.2em; text-transform:uppercase; background:transparent; color:var(--gold); border:1px solid var(--border2); padding:0.9rem 2.2rem; font-weight:400; transition:all 0.3s; }
  .btn-outline:hover { border-color:var(--gold); color:var(--gold-l); transform:translateY(-2px); }

  /* MODAL */
  .modal-overlay { position:fixed; inset:0; background:rgba(5,5,5,0.92); backdrop-filter:blur(12px); z-index:800; display:flex; align-items:center; justify-content:center; padding:1rem; animation:fadeIn 0.3s ease; }
  .modal-box { background:var(--bg2); border:1px solid var(--border2); max-width:820px; width:100%; max-height:90vh; overflow-y:auto; animation:slideUp 0.4s ease; position:relative; }
  .modal-box::-webkit-scrollbar { width:4px; }
  .modal-box::-webkit-scrollbar-track { background:var(--bg); }
  .modal-box::-webkit-scrollbar-thumb { background:var(--gold-dim); border-radius:2px; }
  .modal-close { position:absolute; top:1rem; right:1rem; background:rgba(10,10,10,0.8); border:1px solid var(--border); color:var(--muted2); width:36px; height:36px; font-size:1.1rem; display:flex; align-items:center; justify-content:center; transition:all 0.3s; z-index:2; }
  .modal-close:hover { border-color:var(--gold); color:var(--gold); }

  /* SOCIAL / FOOTER */
  .social-btn { width:38px; height:38px; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--muted); transition:all 0.3s; text-decoration:none; }
  .social-btn:hover { border-color:var(--gold); color:var(--gold); transform:translateY(-2px); }
  .footer-link { font-size:0.73rem; color:var(--muted); text-decoration:none; letter-spacing:0.05em; transition:color 0.3s; display:block; margin-bottom:0.75rem; }
  .footer-link:hover { color:var(--gold-l); }
  .social-text-link { font-size:0.73rem; color:var(--muted); text-decoration:none; letter-spacing:0.05em; transition:color 0.3s; display:flex; align-items:center; gap:0.55rem; margin-bottom:0.75rem; }
  .social-text-link:hover { color:var(--gold-l); }

  /* WHATSAPP BUTTON */
  .wa-fab { position:fixed; bottom:2rem; right:2rem; z-index:600; display:flex; align-items:center; gap:0; background:var(--wa); color:#fff; border:none; border-radius:50%; width:52px; height:52px; justify-content:center; font-family:var(--sans); font-size:0.72rem; letter-spacing:0.08em; font-weight:400; box-shadow:0 6px 28px rgba(37,211,102,0.35); transition:all 0.35s cubic-bezier(0.34,1.56,0.64,1); cursor:pointer; text-decoration:none; white-space:nowrap; overflow:hidden; }
  .wa-fab:hover { border-radius:50px; width:auto; height:auto; padding:0.75rem 1.4rem; gap:0.7rem; box-shadow:0 12px 36px rgba(37,211,102,0.45); transform:translateY(-3px); }
  .wa-fab .wa-label { width:0; opacity:0; overflow:hidden; transition:width 0.3s ease,opacity 0.25s ease; white-space:nowrap; }
  .wa-fab:hover .wa-label { width:auto; opacity:1; }
  @media(max-width:860px) { .wa-fab { border-radius:50%; width:52px; height:52px; padding:0; justify-content:center; } .wa-fab:hover { border-radius:50%; width:52px; height:52px; padding:0; gap:0; } .wa-fab .wa-label { display:none; } }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-track { background:var(--bg); }
  ::-webkit-scrollbar-thumb { background:var(--border2); }

  /* ANIMATIONS */
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeInUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes waPulse { 0%,100%{box-shadow:0 6px 28px rgba(37,211,102,0.35)} 50%{box-shadow:0 6px 36px rgba(37,211,102,0.6)} }

  /* ── MOBILE RESPONSIVE ── */
  @media(max-width:860px) {
    .nav { padding:1rem 1.5rem; }
    .nav.solid { padding:0.85rem 1.5rem; }
    .nav-links { display:none; }
    .nav-btn { display:none; }
    .hamburger { display:flex; }

    /* HOME */
    .hero-bg-img { background-position:65% center !important; }
    .hero-overlay { background:linear-gradient(to bottom,rgba(8,8,8,0.6) 0%,rgba(8,8,8,0.85) 60%,rgba(8,8,8,0.97) 100%) !important; }
    .hero-gold-glow { display:none; }
    .hero-section { padding:0 1.5rem 4rem !important; }
    .hero-title { font-size:clamp(2.6rem,10vw,4.5rem) !important; }
    .hero-btns { flex-direction:column !important; }
    .stats-grid { grid-template-columns:repeat(2,1fr) !important; padding:2rem 1.5rem !important; }
    .stats-grid > div:nth-child(2) { border-right:none !important; }
    .services-grid { grid-template-columns:1fr !important; }
    .featured-grid { grid-template-columns:1fr !important; }
    .cta-section { padding:5rem 1.5rem !important; }
    .cta-section > div:nth-child(3) { inset:1.5rem !important; }

    /* PROJECTS */
    .projects-header { padding:3rem 1.5rem 0 !important; }
    .projects-grid-wrap { padding:2rem 1.5rem !important; }
    .projects-card-grid { grid-template-columns:1fr !important; }
    .filter-row { gap:0.4rem !important; }

    /* BOOKING */
    .booking-header { padding:3rem 1.5rem 0 !important; }
    .booking-grid { grid-template-columns:1fr !important; }
    .booking-form-col { padding:2rem 1.5rem 3rem !important; border-right:none !important; border-bottom:1px solid var(--border); }
    .booking-info-col { padding:2.5rem 1.5rem 3rem !important; }
    .booking-form-row { grid-template-columns:1fr !important; }

    /* FOUNDER */
    .founder-header { padding:3rem 1.5rem !important; padding-bottom:3rem !important; }
    .founder-hero { grid-template-columns:1fr !important; }
    .founder-visual { min-height:280px !important; padding:3rem !important; }
    .founder-bio { padding:2.5rem 1.5rem !important; border-left:none !important; border-top:1px solid var(--border); }
    .founder-name { font-size:2.5rem !important; }
    .values-grid { grid-template-columns:1fr !important; }
    .about-grid { grid-template-columns:1fr !important; gap:2.5rem !important; padding:3rem 1.5rem 5rem !important; }
    .about-stats-grid { grid-template-columns:repeat(2,1fr) !important; }

    /* FOOTER */
    .footer-grid { grid-template-columns:1fr 1fr !important; gap:2rem !important; padding:3rem 1.5rem !important; }
    .footer-brand { grid-column:1/-1; }
    .footer-bottom { flex-direction:column !important; align-items:flex-start !important; gap:0.6rem !important; padding:0 1.5rem 2rem !important; }
    .footer-bottom-right { flex-direction:column !important; gap:0.4rem !important; align-items:flex-start !important; }
    .footer-divider { display:none !important; }

    /* SECTIONS */
    .section-pad { padding:4rem 1.5rem !important; }
    .split-2col { grid-template-columns:1fr !important; }
  }
`;

// ─── WHATSAPP FAB ─────────────────────────────────────────────────────────────

function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-fab"
      title="Chat on WhatsApp"
      style={{ animation: "waPulse 2.5s ease-in-out infinite" }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span className="wa-label">Chat on WhatsApp</span>
    </a>
  );
}

// ─── LAYOUT ──────────────────────────────────────────────────────────────────

function Layout({ page, setPage, children }) {
  const [scrolled, setScrolled] = useState(0);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY);
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMove); };
  }, []);

  useEffect(() => {
    const over = (e) => setHovering(["A","BUTTON"].includes(e.target.tagName) || !!e.target.closest("button") || !!e.target.closest("a"));
    const out = () => setHovering(false);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => { document.removeEventListener("mouseover", over); document.removeEventListener("mouseout", out); };
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navigate = (key) => { setPage(key); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  // Tagline visibility based on scroll
  const taglineOpacity = Math.max(0, 1 - scrolled / 80);
  const taglineY = Math.min(10, scrolled / 8);
  const logoSize = `${Math.min(1.6, 1.4 + (scrolled / 80) * 0.2)}rem`;
  const logoGap = `${Math.min(0.5, 0.3 + (scrolled / 80) * 0.2)}rem`;

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="noise" />
      <div className="cursor-dot" style={{ left: cursor.x, top: cursor.y }} />
      <div className={`cursor-ring${hovering ? " hovering" : ""}`} style={{ left: cursor.x, top: cursor.y }} />

      {/* NAV */}
      <nav className={scrolled > 50 ? "nav solid" : "nav"}>
        <div className="nav-logo" onClick={() => navigate("home")} style={{ cursor: "none", display:"flex", flexDirection:"column", alignItems:"flex-start", gap:"0rem", justifyContent:"center", transition:"all 0.1s linear" }}>
          <div style={{ display:"flex", alignItems:"baseline", gap: logoGap, transition:"gap 0.1s linear" }}>
            <span style={{ color:"var(--gold)", textTransform:"uppercase", fontSize: logoSize, transition:"font-size 0.1s linear", lineHeight: taglineOpacity === 0 ? "1" : "1.1" }}>Livnest</span>
            <span style={{ color:"var(--white)", fontStyle:"normal", textTransform:"uppercase", fontSize: logoSize, transition:"font-size 0.1s linear", lineHeight: taglineOpacity === 0 ? "1" : "1.1" }}>Interiors</span>
          </div>
          <div style={{ fontFamily:"var(--serif)", fontSize:"1rem", fontStyle:"italic", fontWeight:400, color:"var(--gold)", letterSpacing:"0.04em", lineHeight:1, marginTop:"-0.1rem", opacity: taglineOpacity, transform: `translateY(-${taglineY}px)`, transition:"opacity 0.1s linear, transform 0.1s linear", pointerEvents: taglineOpacity === 0 ? "none" : "auto", maxHeight: taglineOpacity === 0 ? "0" : "1.5rem", overflow:"hidden" }}>All solutions are under one roof.</div>
        </div>
        <ul className="nav-links">
          {NAV_ITEMS.map(n => (
            <li key={n.key}><a className={`nav-link${page === n.key ? " active" : ""}`} onClick={() => navigate(n.key)} href="#">{n.label}</a></li>
          ))}
        </ul>
        <button className="nav-btn" onClick={() => navigate("booking")}>Book Consultation</button>
        <button className={`hamburger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {NAV_ITEMS.map(n => (
          <a key={n.key} className={`mobile-nav-link${page === n.key ? " active" : ""}`} onClick={() => navigate(n.key)} href="#">{n.label}</a>
        ))}
        <button className="mobile-book-btn" onClick={() => navigate("booking")}>Book Consultation</button>
        <div style={{ display: "flex", gap: "0.6rem", marginTop: "1rem" }}>
          {SOCIAL_LINKS.map(s => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-btn">{s.icon}</a>
          ))}
        </div>
      </div>

      <main>{children}</main>

      {/* WHATSAPP */}
      <WhatsAppButton />

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid var(--border)" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: "3rem", padding: "5rem 4rem 3.5rem", borderBottom: "1px solid var(--border)" }}>

          {/* Brand */}
          <div className="footer-brand">
            <div style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 300, color: "var(--gold)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.3rem" }}>Livnest</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontStyle: "italic", fontWeight: 400, color: "var(--gold)", letterSpacing: "0.04em", marginBottom: "1.2rem" }}>All solutions are under one roof.</div>
            <p style={{ fontSize: "0.73rem", color: "var(--muted)", lineHeight: 1.95, maxWidth: 250, marginBottom: "2rem" }}>
              Crafting elegant, functional interiors that reflect your lifestyle. Based in Hyderabad, serving across India.
            </p>
            <div style={{ display: "flex", gap: "0.55rem" }}>
              {SOCIAL_LINKS.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-btn" title={s.name}>{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Pages */}
          <div>
            <div style={{ fontSize: "0.57rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.4rem" }}>Pages</div>
            {[...NAV_ITEMS, { label: "Book Consultation", key: "booking" }].map(n => (
              <a key={n.key} className="footer-link" onClick={() => navigate(n.key)} href="#">{n.label}</a>
            ))}
          </div>

          {/* Our Services */}
          <div>
            <div style={{ fontSize: "0.57rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.4rem" }}>Our Services</div>
            {SERVICES_LIST.map(s => (
              <a key={s} className="footer-link" onClick={() => navigate("booking")} href="#">{s}</a>
            ))}
          </div>

          {/* Follow Us */}
          <div>
            <div style={{ fontSize: "0.57rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.4rem" }}>Follow Us</div>
            {SOCIAL_LINKS.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="social-text-link">
                <span style={{ color: "var(--gold)", opacity: 0.65, display: "flex", flexShrink: 0 }}>{s.icon}</span>
                {s.name}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: "0.57rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.4rem" }}>Contact</div>
            <span className="footer-link" style={{ cursor: "default" }}>Hyderabad, India</span>
            <a href="mailto:livnestinteriors@gmail.com" className="footer-link">livnestinteriors@gmail.com</a>
            <a href="tel:+919515165647" className="footer-link">+91 95151 65647</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.73rem", color: "#25D366", textDecoration: "none", marginTop: "0.5rem", transition: "opacity 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.75"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.8rem 4rem 2.5rem", flexWrap: "wrap", gap: "1rem" }}>
          <span style={{ fontSize: "0.63rem", color: "var(--muted)", letterSpacing: "0.08em" }}>© 2025 Livnest Interior. All rights reserved.</span>
          <div className="footer-bottom-right" style={{ display: "flex", gap: "1.2rem", alignItems: "center" }}>
            <span style={{ fontSize: "0.63rem", color: "var(--muted)" }}>Founded by <span style={{ color: "var(--gold)" }}>Raviraja</span></span>
            <span className="footer-divider" style={{ width: 1, height: 12, background: "var(--border)", display: "inline-block" }} />
            <span style={{ fontSize: "0.63rem", color: "var(--muted)" }}>
              Website by{" "}
              <a href="https://sriramlaggisetti18.streamlit.app" target="_blank" rel="noopener noreferrer"
                style={{ color: "var(--gold)", textDecoration: "none", transition: "color 0.3s" }}
                onMouseEnter={e => e.target.style.color = "var(--gold-l)"}
                onMouseLeave={e => e.target.style.color = "var(--gold)"}
              >Sriram</a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

function HomePage({ setPage }) {
  const STATS = [{ v: "30+", l: "Projects Delivered" }, { v: "5+", l: "Years Experience" }, { v: "100%", l: "Client Satisfaction" }, { v: "15+", l: "Design Awards" }];
  const SERVICES = [
    { icon: "◈", t: "Personalized Designs", d: "Every space is a canvas — designed exclusively around your lifestyle, preferences, and personality." },
    { icon: "◇", t: "Transparent Pricing", d: "No hidden costs. Clear quotations and milestone-based billing so you stay in control." },
    { icon: "◆", t: "Quality Materials", d: "We source premium, sustainable materials that stand the test of time and trend." },
    { icon: "◉", t: "End-to-End Execution", d: "From concept to completion — we manage every detail so you don't have to." },
  ];
  return (
    <div>
      {/* HERO */}
      <section className="hero-section" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 4rem 6rem", position: "relative", overflow: "hidden" }}>
        <div className="hero-bg-img" style={{ position: "absolute", inset: 0, background: HERO_WALLPAPER ? `url(${HERO_WALLPAPER}) center/cover no-repeat` : "linear-gradient(155deg,#0a0a0a 0%,#0f0c08 100%)" }} />
        <div className="hero-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,rgba(8,8,8,0.92) 0%,rgba(8,8,8,0.75) 40%,rgba(8,8,8,0.35) 70%,rgba(8,8,8,0.15) 100%)" }} />
        <div className="hero-gold-glow" style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 70% at 75% 55%,rgba(201,169,110,0.06) 0%,transparent 65%)" }} />
        {[12,30,50,70,88].map((l,i) => <div key={i} style={{ position:"absolute",left:`${l}%`,top:0,bottom:0,width:1,background:"linear-gradient(to bottom,transparent,rgba(201,169,110,0.06),transparent)",pointerEvents:"none" }} />)}
        <div style={{ position: "relative", zIndex: 2, paddingTop: 160 }}>
          <div className="eyebrow" style={{ animation: "fadeInUp 1s ease 0.2s both" }}>Interior Design Studio — Hyderabad</div>
          <h1 className="hero-title" style={{ fontFamily: "var(--serif)", fontSize: "clamp(3.2rem,7.5vw,7rem)", fontWeight: 300, lineHeight: 1.06, maxWidth: 780, marginBottom: "1.8rem", animation: "fadeInUp 1s ease 0.4s both" }}>
            Designing <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Thoughtful</em><br />Spaces for<br />Modern Living
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--muted2)", lineHeight: 1.95, maxWidth: 420, marginBottom: "2.8rem", letterSpacing: "0.06em", animation: "fadeInUp 1s ease 0.6s both" }}>
            At Livnest Interior, we craft elegant and functional interiors that reflect your lifestyle, your values, and your personality.
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: "1.2rem", animation: "fadeInUp 1s ease 0.8s both" }}>
            <button className="btn-gold" onClick={() => setPage("projects")}>View Our Work</button>
            <button className="btn-outline" onClick={() => setPage("booking")}>Book a Consultation</button>
          </div>
        </div>
        <div style={{ position: "absolute", right: "4rem", bottom: "5.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", writingMode: "vertical-rl", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>
          <div style={{ width: 1, height: 55, background: "linear-gradient(to bottom,var(--gold),transparent)", animation: "scrollPulse 2.2s ease-in-out infinite" }} />
          Scroll
        </div>
        <style>{`@keyframes scrollPulse{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}`}</style>
      </section>

      {/* STATS */}
      <Reveal>
        <div className="stats-grid" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", display: "grid", gridTemplateColumns: "repeat(4,1fr)", padding: "3rem 4rem" }}>
          {STATS.map((s,i) => (
            <div key={i} style={{ textAlign: "center", borderRight: i < 3 ? "1px solid var(--border)" : "none" }}>
              <div style={{ fontFamily: "var(--serif)", fontSize: "3rem", fontWeight: 300, color: "var(--gold)", lineHeight: 1, marginBottom: "0.4rem" }}>{s.v}</div>
              <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* SERVICES */}
      <section className="section-pad" style={{ padding: "8rem 4rem" }}>
        <Reveal>
          <div className="eyebrow">What We Offer</div>
          <h2 className="sec-title" style={{ marginBottom: "5rem" }}>Crafted with <em>Intention</em>,<br />Built to Last</h2>
        </Reveal>
        <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 1, background: "var(--border)", border: "1px solid var(--border)" }}>
          {SERVICES.map((s,i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div style={{ background: "var(--bg)", padding: "3.5rem", transition: "background 0.4s" }}
                onMouseEnter={e => e.currentTarget.style.background="#111"} onMouseLeave={e => e.currentTarget.style.background="var(--bg)"}>
                <span style={{ fontSize: "1.6rem", color: "var(--gold)", display: "block", marginBottom: "1.3rem" }}>{s.icon}</span>
                <div style={{ fontFamily: "var(--serif)", fontSize: "1.45rem", fontWeight: 400, marginBottom: "0.9rem" }}>{s.t}</div>
                <p style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.9 }}>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section style={{ padding: "2rem 4rem 8rem", background: "var(--bg2)" }}>
        <Reveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "1rem" }}>
            <div><div className="eyebrow">Portfolio</div><h2 className="sec-title"><em>Selected</em> Works</h2></div>
            <button className="btn-outline" onClick={() => setPage("projects")}>View All Projects</button>
          </div>
        </Reveal>
        <div className="featured-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5px", background: "var(--border)" }}>
          {PROJECTS.slice(0,3).map((p,i) => (
            <Reveal key={p.id} delay={i * 0.1}><ProjectCard project={p} onClick={() => setPage("projects")} /></Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" style={{ padding: "10rem 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,169,110,0.06) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", inset: "3rem", border: "1px solid var(--border)", pointerEvents: "none" }} />
        <Reveal>
          <div className="eyebrow" style={{ justifyContent: "center" }}>Begin Your Journey</div>
          <h2 className="sec-title" style={{ marginBottom: "1.2rem", position: "relative" }}>Ready to Transform<br />Your <em>Space</em>?</h2>
          <p style={{ fontSize: "0.78rem", color: "var(--muted)", marginBottom: "2.5rem", letterSpacing: "0.07em", position: "relative" }}>Let's create something extraordinary together. Schedule a free consultation today.</p>
          <div style={{ display: "flex", gap: "1.2rem", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <button className="btn-gold" onClick={() => setPage("booking")}>Book a Free Consultation</button>
            <button className="btn-outline" onClick={() => setPage("projects")}>Explore Projects</button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

// ─── PROJECT CARD (with slideshow) ───────────────────────────────────────────

function ProjectCard({ project: p, onClick }) {
  const [slide, setSlide] = useState(0);
  const [hov, setHov] = useState(false);
  const timerRef = useRef(null);
  const slides = p.slides;

  // Auto-advance on hover
  useEffect(() => {
    if (hov && slides.length > 1) {
      timerRef.current = setInterval(() => {
        setSlide(s => (s + 1) % slides.length);
      }, 2000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [hov, slides.length]);

  const goTo = (e, idx) => {
    e.stopPropagation(); // don't open modal when clicking dots
    setSlide(idx);
  };

  const current = slides[slide];

  return (
    <div
      data-hover="true"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); }}
      style={{ background: "var(--bg)", overflow: "hidden", cursor: "pointer", transition: "background 0.3s" }}
    >
      {/* ── SLIDE AREA ── */}
      <div style={{ height: 240, position: "relative", overflow: "hidden" }}>

        {/* Slides — crossfade */}
        {slides.map((sl, i) => (
          <div key={i} style={{
            position: "absolute", inset: 0,
            background: sl.image
              ? `url(${sl.image}) center/cover no-repeat`
              : `linear-gradient(135deg,${p.gradient[0]} 0%,${p.gradient[1]} 100%)`,
            opacity: i === slide ? 1 : 0,
            transform: i === slide && hov ? "scale(1.04)" : "scale(1)",
            transition: "opacity 0.6s ease, transform 0.7s ease",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {!sl.image && (
              <span style={{ fontFamily: "var(--serif)", fontSize: "5rem", color: p.accent, opacity: 0.18, fontWeight: 300 }}>{p.num}</span>
            )}
          </div>
        ))}

        {/* Gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(10,10,10,0.88) 0%,transparent 55%)", pointerEvents: "none" }} />

        {/* Style badge */}
        <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(10,10,10,0.75)", border: "1px solid var(--border)", padding: "0.25rem 0.7rem", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: p.accent }}>{p.style}</div>

        {/* Current room label — bottom left */}
        <div style={{ position: "absolute", bottom: "2.6rem", left: "1.2rem", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(240,235,228,0.75)", fontFamily: "var(--sans)", fontWeight: 300, transition: "opacity 0.4s" }}>
          {current.room}
        </div>

        {/* Dot navigation — bottom center, only if multiple slides */}
        {slides.length > 1 && (
          <div style={{ position: "absolute", bottom: "0.9rem", left: 0, right: 0, display: "flex", justifyContent: "center", gap: "0.4rem", zIndex: 2 }}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={(e) => goTo(e, i)}
                style={{
                  width: i === slide ? 18 : 6,
                  height: 4,
                  borderRadius: 2,
                  background: i === slide ? p.accent : "rgba(255,255,255,0.3)",
                  border: "none",
                  padding: 0,
                  transition: "all 0.35s ease",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── CARD INFO ── */}
      <div style={{ padding: "1.5rem 1.8rem", borderTop: "1px solid var(--border)" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", fontWeight: 400, marginBottom: "0.4rem" }}>{p.title}</div>
        <div style={{ fontSize: "0.68rem", color: "var(--muted)", marginBottom: "0.9rem", display: "flex", gap: "1rem" }}>
          <span>📍 {p.location}</span><span>⏱ {p.duration}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {slides.map(s => (
            <span key={s.room} style={{ fontSize: "0.55rem", letterSpacing: "0.15em", textTransform: "uppercase", border: "1px solid var(--border)", color: "var(--muted2)", padding: "0.2rem 0.6rem" }}>{s.room}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROJECT MODAL ────────────────────────────────────────────────────────────

function ProjectModal({ project: p, onClose }) {
  const [slide, setSlide] = useState(0);
  const slides = p.slides;

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Slide header */}
        <div style={{ height: 280, position: "relative", overflow: "hidden" }}>
          {slides.map((sl, i) => (
            <div key={i} style={{
              position: "absolute", inset: 0,
              background: sl.image
                ? `url(${sl.image}) center/cover no-repeat`
                : `linear-gradient(135deg,${p.gradient[0]} 0%,${p.gradient[1]} 100%)`,
              opacity: i === slide ? 1 : 0,
              transition: "opacity 0.6s ease",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {!sl.image && <span style={{ fontFamily: "var(--serif)", fontSize: "8rem", color: p.accent, opacity: 0.15, fontWeight: 300 }}>{p.num}</span>}
            </div>
          ))}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(14,14,14,1) 0%,transparent 50%)", pointerEvents: "none" }} />

          {/* Style badge */}
          <div style={{ position: "absolute", top: "1rem", left: "1rem", background: "rgba(10,10,10,0.7)", border: `1px solid ${p.accent}40`, padding: "0.3rem 0.9rem", fontSize: "0.55rem", letterSpacing: "0.22em", textTransform: "uppercase", color: p.accent }}>{p.style}</div>

          {/* Room label */}
          <div style={{ position: "absolute", bottom: "2.8rem", left: "1.5rem", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(240,235,228,0.8)", fontFamily: "var(--sans)" }}>
            {slides[slide].room}
          </div>

          {/* Dots */}
          {slides.length > 1 && (
            <div style={{ position: "absolute", bottom: "1rem", left: 0, right: 0, display: "flex", justifyContent: "center", gap: "0.45rem" }}>
              {slides.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 22 : 7, height: 4, borderRadius: 2, background: i === slide ? p.accent : "rgba(255,255,255,0.3)", border: "none", padding: 0, transition: "all 0.35s", cursor: "pointer" }} />
              ))}
            </div>
          )}
        </div>
        <div style={{ padding: "2rem 2rem 2.5rem" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.6rem,4vw,2.4rem)", fontWeight: 300, marginBottom: "0.4rem" }}>{p.title}</h2>
          <div style={{ display: "flex", gap: "1.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.68rem", color: "var(--muted)" }}>📍 {p.location}</span>
            <span style={{ fontSize: "0.68rem", color: "var(--muted)" }}>⏱ {p.duration}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
            {slides.map(s => <span key={s.room} style={{ fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", border: "1px solid var(--border2)", color: "var(--muted2)", padding: "0.3rem 0.9rem" }}>{s.room}</span>)}
          </div>
          <div style={{ borderLeft: "2px solid var(--gold)", paddingLeft: "1.5rem" }}>
            <p style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontStyle: "italic", color: "rgba(240,235,228,0.65)", lineHeight: 1.7, marginBottom: "0.6rem" }}>"{p.testimonial}"</p>
            <span style={{ fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>— {p.client}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROJECTS PAGE ────────────────────────────────────────────────────────────

function ProjectsPage() {
  const [styleFilter, setStyleFilter] = useState("All");
  const [roomFilter, setRoomFilter] = useState("All Rooms");
  const [locFilter, setLocFilter] = useState("All Locations");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = PROJECTS.filter(p =>
    (styleFilter === "All" || p.style === styleFilter) &&
    (roomFilter === "All Rooms" || getRooms(p).includes(roomFilter)) &&
    (locFilter === "All Locations" || p.location === locFilter) &&
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const FilterBtn = ({ label, active, onClick }) => (
    <button onClick={onClick} style={{ fontFamily: "var(--sans)", fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.45rem 1rem", background: active ? "var(--gold)" : "transparent", color: active ? "#0a0a0a" : "var(--muted2)", border: `1px solid ${active ? "var(--gold)" : "var(--border)"}`, transition: "all 0.25s", fontWeight: active ? 400 : 300 }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor="var(--gold)"; e.currentTarget.style.color="var(--gold)"; }}}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--muted2)"; }}}
    >{label}</button>
  );

  return (
    <div style={{ paddingTop: 100 }}>
      <div className="projects-header" style={{ padding: "5rem 4rem 0", borderBottom: "1px solid var(--border)" }}>
        <Reveal>
          <div className="eyebrow">Our Work</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1.5rem" }}>
            <h1 className="sec-title">12 <em>Curated</em><br />Projects</h1>
            <p style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.9, maxWidth: 340 }}>A curated selection of interiors crafted with precision, elegance, and care across Hyderabad.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ paddingBottom: "2.5rem" }}>
            <div style={{ marginBottom: "1.5rem", position: "relative", maxWidth: 320 }}>
              <span style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--muted)", fontSize: "0.8rem" }}>⌕</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..."
                style={{ width: "100%", background: "transparent", border: "1px solid var(--border)", color: "var(--white)", fontFamily: "var(--sans)", fontSize: "0.72rem", padding: "0.65rem 1rem 0.65rem 2.5rem", outline: "none", letterSpacing: "0.06em" }}
                onFocus={e => e.target.style.borderColor="var(--gold-l)"} onBlur={e => e.target.style.borderColor="var(--border)"} />
            </div>
            <div className="filter-row" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
              {STYLES.map(s => <FilterBtn key={s} label={s} active={styleFilter === s} onClick={() => setStyleFilter(s)} />)}
            </div>
            <div className="filter-row" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.6rem" }}>
              {ROOM_TYPES.map(r => <FilterBtn key={r} label={r} active={roomFilter === r} onClick={() => setRoomFilter(r)} />)}
            </div>
            <div className="filter-row" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {LOCATIONS.slice(0,6).map(l => <FilterBtn key={l} label={l} active={locFilter === l} onClick={() => setLocFilter(l)} />)}
            </div>
          </div>
        </Reveal>
      </div>
      <div className="projects-grid-wrap" style={{ padding: "4rem" }}>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "2.5rem" }}>
          Showing {filtered.length} of {PROJECTS.length} projects
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "6rem 0", color: "var(--muted)" }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 300, marginBottom: "0.5rem" }}>No projects found</div>
            <p style={{ fontSize: "0.75rem" }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="projects-card-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.5px", background: "var(--border)" }}>
            {filtered.map((p,i) => (
              <Reveal key={p.id} delay={i * 0.04}><ProjectCard project={p} onClick={() => setSelected(p)} /></Reveal>
            ))}
          </div>
        )}
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

// ─── BOOKING PAGE ─────────────────────────────────────────────────────────────

function BookingPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", property: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "Valid email required";
    if (!/^\+?\d{10,15}$/.test(form.phone.replace(/\s/g,""))) e.phone = "Valid phone required";
    if (!form.service) e.service = "Please select a service";
    return e;
  };
  const submit = async () => {
    const e = validate(); setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSubmitting(true); setSubmitError("");
    try {
      const res = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.success) setSubmitted(true);
      else setSubmitError(data.error || "Something went wrong. Please try again.");
    } catch { setSubmitError("Unable to reach the server. Please contact us directly."); }
    finally { setSubmitting(false); }
  };

  const iStyle = (f) => ({ width: "100%", background: "transparent", border: `1px solid ${errors[f] ? "#c0603a" : "var(--border2)"}`, color: "var(--white)", fontFamily: "var(--sans)", fontSize: "0.8rem", padding: "0.9rem 1.1rem", outline: "none", transition: "border-color 0.3s", letterSpacing: "0.04em", fontWeight: 300 });
  const lStyle = { fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--muted2)", display: "block", marginBottom: "0.5rem" };

  if (submitted) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", paddingTop: 100 }}>
      <div style={{ textAlign: "center", maxWidth: 520, border: "1px solid var(--border2)", padding: "4rem 2.5rem", background: "var(--bg2)", animation: "fadeInUp 0.7s ease", width: "100%" }}>
        <div style={{ fontSize: "2.5rem", marginBottom: "1.5rem", color: "var(--gold)" }}>✦</div>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.8rem,5vw,2.5rem)", fontWeight: 300, marginBottom: "1rem" }}>Thank You, <em style={{ fontStyle: "italic", color: "var(--gold)" }}>{form.name.split(" ")[0]}</em></h2>
        <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.9 }}>Your consultation request has been received. Our team will reach out within 24 hours to confirm your appointment.</p>
        <div style={{ marginTop: "2.5rem", borderTop: "1px solid var(--border)", paddingTop: "2rem", fontSize: "0.68rem", color: "var(--muted)", letterSpacing: "0.1em" }}>LIVNEST INTERIOR — HYDERABAD</div>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 100 }}>
      <div className="booking-header" style={{ padding: "5rem 4rem 0" }}>
        <Reveal>
          <div className="eyebrow">Get in Touch</div>
          <h1 className="sec-title" style={{ marginBottom: "1rem" }}>Book a <em>Design</em><br />Consultation</h1>
          <p style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.9, maxWidth: 420, marginBottom: "4rem" }}>Tell us about your space and vision. Our design team will craft a tailored proposal just for you.</p>
        </Reveal>
      </div>
      <div className="booking-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "70vh" }}>
        <div className="booking-form-col" style={{ padding: "3rem 4rem 5rem", borderRight: "1px solid var(--border)" }}>
          <Reveal>
            <div className="booking-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
              <div>
                <label style={lStyle}>Full Name *</label>
                <input style={iStyle("name")} value={form.name} onChange={e => set("name",e.target.value)} placeholder="Your full name"
                  onFocus={e => e.target.style.borderColor="var(--gold)"} onBlur={e => e.target.style.borderColor=errors.name?"#c0603a":"var(--border2)"} />
                {errors.name && <span style={{ fontSize:"0.6rem",color:"#c0603a",marginTop:"0.3rem",display:"block" }}>{errors.name}</span>}
              </div>
              <div>
                <label style={lStyle}>Email *</label>
                <input style={iStyle("email")} value={form.email} onChange={e => set("email",e.target.value)} placeholder="your@email.com"
                  onFocus={e => e.target.style.borderColor="var(--gold)"} onBlur={e => e.target.style.borderColor=errors.email?"#c0603a":"var(--border2)"} />
                {errors.email && <span style={{ fontSize:"0.6rem",color:"#c0603a",marginTop:"0.3rem",display:"block" }}>{errors.email}</span>}
              </div>
            </div>
            <div className="booking-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
              <div>
                <label style={lStyle}>Phone *</label>
                <input style={iStyle("phone")} value={form.phone} onChange={e => set("phone",e.target.value)} placeholder="+91 XXXXX XXXXX"
                  onFocus={e => e.target.style.borderColor="var(--gold)"} onBlur={e => e.target.style.borderColor=errors.phone?"#c0603a":"var(--border2)"} />
                {errors.phone && <span style={{ fontSize:"0.6rem",color:"#c0603a",marginTop:"0.3rem",display:"block" }}>{errors.phone}</span>}
              </div>
              <div>
                <label style={lStyle}>Service *</label>
                <select style={{ ...iStyle("service"), appearance:"none" }} value={form.service} onChange={e => set("service",e.target.value)}
                  onFocus={e => e.target.style.borderColor="var(--gold)"} onBlur={e => e.target.style.borderColor=errors.service?"#c0603a":"var(--border2)"}>
                  <option value="" style={{ background:"#111" }}>Select service</option>
                  {["Interior Design Consultation","Renovation Planning","Space Optimization","Modular Kitchen","Bedroom Design","Office Interiors"].map(o => <option key={o} value={o} style={{ background:"#111" }}>{o}</option>)}
                </select>
                {errors.service && <span style={{ fontSize:"0.6rem",color:"#c0603a",marginTop:"0.3rem",display:"block" }}>{errors.service}</span>}
              </div>
            </div>
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={lStyle}>Property Type</label>
              <select style={{ ...iStyle("property"), appearance:"none" }} value={form.property} onChange={e => set("property",e.target.value)}
                onFocus={e => e.target.style.borderColor="var(--gold)"} onBlur={e => e.target.style.borderColor="var(--border2)"}>
                <option value="" style={{ background:"#111" }}>Select type</option>
                {["1BHK","2BHK","3BHK","Villa","Office"].map(o => <option key={o} value={o} style={{ background:"#111" }}>{o}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: "2rem" }}>
              <label style={lStyle}>Tell us about your project</label>
              <textarea style={{ ...iStyle("message"), height:130, resize:"vertical" }} value={form.message} onChange={e => set("message",e.target.value)} placeholder="Describe your vision, space size, preferred style..."
                onFocus={e => e.target.style.borderColor="var(--gold)"} onBlur={e => e.target.style.borderColor="var(--border2)"} />
            </div>
            {submitError && (
              <div style={{ background:"rgba(192,96,58,0.1)",border:"1px solid rgba(192,96,58,0.35)",padding:"0.9rem 1.2rem",marginBottom:"1rem",fontSize:"0.72rem",color:"#e08060",letterSpacing:"0.04em",lineHeight:1.6 }}>⚠ {submitError}</div>
            )}
            <button className="btn-gold" style={{ width:"100%",padding:"1.1rem",fontSize:"0.65rem",opacity:submitting?0.6:1,transition:"opacity 0.3s" }} onClick={submit} disabled={submitting}>
              {submitting ? "Submitting…" : "Submit Consultation Request"}
            </button>
          </Reveal>
        </div>
        <div className="booking-info-col" style={{ padding: "3rem 4rem 5rem", background: "var(--bg2)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "3rem" }}>
          {[
            { icon: "◈", t: "Free Initial Consultation", d: "Your first meeting with our design team is completely free — no obligations, just ideas." },
            { icon: "◇", t: "Response Within 24 Hours", d: "We confirm all consultation requests within one business day." },
            { icon: "◉", t: "Tailored Proposals", d: "Every quotation is custom-built for your space, style, and budget." },
            { icon: "◑", t: "Budget? Let's Talk", d: "We don't believe in one-size-fits-all pricing. Our team will personally discuss your budget, scope, and options — so you always know exactly where every rupee goes." },
          ].map((item,i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div style={{ display:"flex",gap:"1.5rem",alignItems:"flex-start" }}>
                <span style={{ fontSize:"1.4rem",color:"var(--gold)",flexShrink:0,marginTop:"0.15rem" }}>{item.icon}</span>
                <div>
                  <div style={{ fontFamily:"var(--serif)",fontSize:"1.2rem",fontWeight:400,marginBottom:"0.5rem" }}>{item.t}</div>
                  <p style={{ fontSize:"0.75rem",color:"var(--muted)",lineHeight:1.8 }}>{item.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.35}>
            <div style={{ borderTop:"1px solid var(--border)",paddingTop:"2.5rem" }}>
              <div style={{ fontSize:"0.58rem",letterSpacing:"0.28em",textTransform:"uppercase",color:"var(--gold)",marginBottom:"1rem" }}>Get in touch directly</div>
              <div style={{ fontSize:"0.78rem",color:"var(--muted2)",lineHeight:2 }}>
                livnestinteriors@gmail.com<br />+91 95151 65647<br />
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`} target="_blank" rel="noopener noreferrer"
                  style={{ color:"#25D366",textDecoration:"none",display:"inline-flex",alignItems:"center",gap:"0.35rem",marginTop:"0.3rem" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp us directly
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

// ─── FOUNDER PAGE ─────────────────────────────────────────────────────────────

function FounderPage() {
  return (
    <div style={{ paddingTop: 100 }}>
      <div className="founder-header" style={{ padding: "5rem 4rem 5rem", borderBottom: "1px solid var(--border)" }}>
        <Reveal><div className="eyebrow">The Visionaries</div><h1 className="sec-title">Meet the <em>Founders</em></h1></Reveal>
      </div>
      <div className="founder-hero" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 560 }}>
        <div className="founder-visual" style={{ background: "linear-gradient(135deg,#141210 0%,#1d1810 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "5rem" }}>
          <div style={{ position: "absolute", inset: "2.5rem", border: "1px solid var(--border)" }} />
          <div style={{ fontFamily: "var(--serif)", fontSize: "16rem", fontWeight: 300, color: "rgba(201,169,110,0.06)", position: "absolute", userSelect: "none", lineHeight: 1 }}>N</div>
          <div style={{ width: 180, height: 180, borderRadius: "50%", background: "linear-gradient(135deg,#2a2015,#1a1510)", border: "1px solid var(--border2)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: "3.5rem", color: "var(--gold)", fontWeight: 300 }}>NL</span>
          </div>
        </div>
        <div className="founder-bio" style={{ padding: "5rem", background: "var(--bg2)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Reveal>
            <div className="eyebrow">Founder & Head of Operations</div>
            <h2 className="founder-name" style={{ fontFamily: "var(--serif)", fontSize: "3.5rem", fontWeight: 300, lineHeight: 1.08, marginBottom: "0.15rem" }}>
              Nagendra
            </h2>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 300, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Laggisetti
            </h2>
            <div style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontStyle: "italic", color: "var(--muted2)", marginBottom: "2.5rem" }}>Leading Livnest Interior</div>
            <blockquote style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", fontStyle: "italic", color: "rgba(240,235,228,0.6)", lineHeight: 1.75, borderLeft: "2px solid var(--gold)", paddingLeft: "1.5rem", marginBottom: "2rem" }}>
              "Every space holds the potential to elevate everyday life — we simply help unlock it."
            </blockquote>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.95 }}>Nagendra Laggisetti leads Livnest Interior with a relentless focus on quality execution, client satisfaction, and seamless project delivery. With a philosophy rooted in purposeful design, he ensures every project reflects the unique story of those who live in it.</p>
          </Reveal>
        </div>
      </div>

      {/* ── GAP DIVIDER ── */}
      <div style={{ padding: "5rem 4rem", display: "flex", alignItems: "center", gap: "2rem", background: "var(--bg)" }}>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        <div style={{ fontFamily: "var(--serif)", fontSize: "0.7rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.6 }}>Co-Founder</div>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      {/* ── CO-FOUNDER ── */}
      <div className="founder-hero" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 560 }}>
        <div className="founder-bio" style={{ padding: "5rem", background: "var(--bg2)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Reveal>
            <div className="eyebrow">Co-Founder & Creative Director</div>
            <h2 className="founder-name" style={{ fontFamily: "var(--serif)", fontSize: "3.5rem", fontWeight: 300, lineHeight: 1.08, marginBottom: "0.15rem" }}>
              Krishna Teja
            </h2>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 300, color: "var(--gold)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Laggisetti
            </h2>
            <div style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontStyle: "italic", color: "var(--muted2)", marginBottom: "2.5rem" }}>Shaping the Livnest Vision</div>
            <blockquote style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", fontStyle: "italic", color: "rgba(240,235,228,0.6)", lineHeight: 1.75, borderLeft: "2px solid var(--gold)", paddingLeft: "1.5rem", marginBottom: "2rem" }}>
              "Good design is not just how it looks — it's how it makes you feel every single day."
            </blockquote>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.95 }}>Krishna Teja Laggisetti co-founded Livnest Interior alongside his brother, bringing a sharp creative vision and a deep understanding of space, material, and human experience. Together, they built a studio where artistry meets precision.</p>
          </Reveal>
        </div>
        <div className="founder-visual" style={{ background: "linear-gradient(135deg,#101418 0%,#141c20 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "5rem" }}>
          <div style={{ position: "absolute", inset: "2.5rem", border: "1px solid var(--border)" }} />
          <div style={{ fontFamily: "var(--serif)", fontSize: "16rem", fontWeight: 300, color: "rgba(201,169,110,0.06)", position: "absolute", userSelect: "none", lineHeight: 1 }}>K</div>
          <div style={{ width: 180, height: 180, borderRadius: "50%", background: "linear-gradient(135deg,#101c24,#0e1418)", border: "1px solid var(--border2)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: "3.5rem", color: "var(--gold)", fontWeight: 300 }}>KL</span>
          </div>
        </div>
      </div>

      <section className="section-pad" style={{ padding: "7rem 4rem" }}>
        <Reveal><div className="eyebrow">Our Philosophy</div><h2 className="sec-title" style={{ marginBottom: "4rem" }}>Values that <em>Guide</em> Us</h2></Reveal>
        <div className="values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5px", background: "var(--border)" }}>
          {[
            { n:"01", t:"Human-Centered Design", d:"Every design decision begins with understanding the people who will inhabit the space." },
            { n:"02", t:"Relentless Quality", d:"We never compromise on materials, craftsmanship, or execution — ever." },
            { n:"03", t:"Transparent Partnerships", d:"Our clients are our partners. Open communication is the foundation of every project." },
          ].map((v,i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div style={{ background:"var(--bg)",padding:"3rem",transition:"background 0.4s" }}
                onMouseEnter={e => e.currentTarget.style.background="#111"} onMouseLeave={e => e.currentTarget.style.background="var(--bg)"}>
                <div style={{ fontFamily:"var(--serif)",fontSize:"2.5rem",color:"rgba(201,169,110,0.2)",fontWeight:300,marginBottom:"1.2rem" }}>{v.n}</div>
                <div style={{ fontFamily:"var(--serif)",fontSize:"1.35rem",fontWeight:400,marginBottom:"0.8rem" }}>{v.t}</div>
                <p style={{ fontSize:"0.75rem",color:"var(--muted)",lineHeight:1.9 }}>{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 4rem 8rem" }}>
        <div className="about-grid" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5rem",alignItems:"center",borderTop:"1px solid var(--border)",paddingTop:"6rem" }}>
          <Reveal>
            <div className="eyebrow">About Livnest</div>
            <h2 className="sec-title" style={{ marginBottom:"1.8rem" }}>Founded on <em>Passion</em>,<br />Driven by Purpose</h2>
            <p style={{ fontSize:"0.8rem",color:"var(--muted)",lineHeight:2,marginBottom:"1.5rem" }}>Livnest Interior was founded by Raviraja with a singular mission: to make exceptional interior design accessible, transparent, and deeply personal. Starting in Hyderabad, we've grown into a studio trusted by homeowners, businesses, and developers alike.</p>
            <p style={{ fontSize:"0.8rem",color:"var(--muted)",lineHeight:2 }}>Today, with 60+ projects delivered and a team of passionate designers and craftspeople, Livnest continues to shape spaces that inspire and endure.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="about-stats-grid" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5px",background:"var(--border)" }}>
              {[{v:"2016",l:"Founded"},{v:"60+",l:"Projects"},{v:"50+",l:"Team Members"},{v:"8",l:"Cities Served"}].map((s,i) => (
                <div key={i} style={{ background:"var(--bg2)",padding:"2.5rem",textAlign:"center" }}>
                  <div style={{ fontFamily:"var(--serif)",fontSize:"2.5rem",fontWeight:300,color:"var(--gold)",lineHeight:1,marginBottom:"0.4rem" }}>{s.v}</div>
                  <div style={{ fontSize:"0.6rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--muted)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const changePage = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const PAGES = {
    home: <HomePage setPage={changePage} />,
    projects: <ProjectsPage />,
    booking: <BookingPage />,
    founder: <FounderPage />,
  };
  return <Layout page={page} setPage={changePage}>{PAGES[page] || PAGES.home}</Layout>;
}