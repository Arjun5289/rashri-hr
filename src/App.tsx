import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import {
  IconArrowRight, IconArrowUpRight, IconBriefcase, IconBuilding, IconCheck,
  IconClipboardCheck, IconDeviceDesktop, IconFileCertificate, IconMail,
  IconMenu2, IconShieldCheck, IconUsersGroup, IconX,
} from "@tabler/icons-react";
import logo from "./assets/rashri-logo.png";
import MotionSystem from "./MotionSystem";
import { seoForPath, SITE_NAME, SHARE_IMAGE, organizationData } from "./seo";
import "./premium.css";

const emailAddress = "Anusha.ganapathy@rashri-hr.com";

const services = [
  { icon: IconUsersGroup, title: "Talent acquisition", description: "Find the right people for permanent, contract and temporary roles, with recruitment support aligned to your business needs.", detail: "Recruitment · staffing · RPO" },
  { icon: IconBriefcase, title: "HR operations", description: "Build dependable day-to-day people processes, from onboarding and workforce administration to leave and attendance.", detail: "Onboarding · employee lifecycle" },
  { icon: IconClipboardCheck, title: "Payroll & compensation", description: "Support accurate payroll processing, compensation administration and employee benefits with clear, consistent processes.", detail: "Payroll · benefits · compensation" },
  { icon: IconShieldCheck, title: "Statutory compliance", description: "Navigate the complexities of Indian employment requirements, including PF, ESI and statutory reporting.", detail: "PF · ESI · statutory support" },
  { icon: IconFileCertificate, title: "HR advisory & policies", description: "Create tailored HR policies, improve governance and develop people practices that support your culture and growth.", detail: "Policy design · HR advisory · audits" },
  { icon: IconDeviceDesktop, title: "HR technology", description: "Explore how digital HR tools can simplify workflows and connect people operations. Get to know our FORA HR initiative.", detail: "FORA HR · workflow automation" },
];

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/fora-hr", label: "Technology" },
  { to: "/careers", label: "Careers" },
];

function Brand({ footer = false, onClick }: { footer?: boolean; onClick?: () => void }) {
  return (
    <Link to="/" className={`brand ${footer ? "brand--footer" : ""}`} aria-label="Rashri HR home" onClick={onClick}>
      <img src={logo} alt="" width={54} height={54} />
      <span className="brand-text"><strong>RASHRI<span> HR</span></strong><small>CONSULTANCY &amp; SERVICES</small></span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand onClick={() => setOpen(false)} />
        <nav aria-label="Main navigation" className="desktop-nav">
          {nav.map(({ to, label }) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
        </nav>
        <Link className="button button--small header-cta" to="/contact">Let's talk <IconArrowUpRight size={17} /></Link>
        <button type="button" className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(v => !v)}>{open ? <IconX /> : <IconMenu2 />}</button>
      </div>
      {open && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
        {nav.map(({ to, label }) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link className="button" to="/contact" onClick={() => setOpen(false)}>Let's talk <IconArrowUpRight size={17} /></Link>
      </nav>}
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <span className="sr-only" aria-live="polite">{location.pathname === "/" ? "Home" : location.pathname.slice(1).replace(/-/g, " ")}</span>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-intro">
          <Brand footer />
          <p>A people-first approach to HR consulting, workforce operations and technology.</p>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/about">About Rashri</Link><Link to="/services">Our services</Link><Link to="/fora-hr">FORA HR</Link><Link to="/careers">Careers</Link>
        </div>
        <div className="footer-column">
          <h3>Connect</h3>
          <Link to="/contact">Contact us</Link><a href={`mailto:${emailAddress}`}>Email our team <IconArrowUpRight size={14}/></a><a href="https://www.forahr.com" target="_blank" rel="noreferrer">Visit FORA HR <IconArrowUpRight size={14}/></a>
        </div>
      </div>
      <div className="shell footer-bottom"><span suppressHydrationWarning>© {new Date().getFullYear()} Rashri HR Consultancy &amp; Services Pvt. Ltd.</span><span>India · Human Resources &amp; Technology</span></div>
    </footer>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`eyebrow ${light ? "eyebrow--light" : ""}`}><span />{children}</div>;
}

function HeroArt() {
  return (
    <div className="hero-art" data-enter="art" aria-label="Illustration representing connected people, processes and technology" role="img">
      <div className="hero-art-grid" />
      <span className="art-kicker"><i /> THE RASHRI APPROACH</span>
      <svg className="orbit-art" viewBox="0 0 520 450" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="orb-glow"><stop stopColor="#b42b39" stopOpacity=".36" /><stop offset="1" stopColor="#b42b39" stopOpacity="0" /></radialGradient>
          <linearGradient id="orbit-lines" x1="67" y1="47" x2="455" y2="404" gradientUnits="userSpaceOnUse"><stop stopColor="#eaa8af"/><stop offset=".45" stopColor="#b13b4a"/><stop offset="1" stopColor="#5c687d"/></linearGradient>
        </defs>
        <circle cx="260" cy="221" r="223" fill="url(#orb-glow)"/>
        <circle cx="260" cy="221" r="187" stroke="#a8b1c4" strokeOpacity=".12" strokeDasharray="3 8"/>
        <circle cx="260" cy="221" r="160" stroke="url(#orbit-lines)" strokeOpacity=".8"/>
        <circle cx="260" cy="221" r="130" stroke="#f1a3ab" strokeOpacity=".14"/>
        <ellipse cx="260" cy="221" rx="160" ry="65" transform="rotate(-33 260 221)" stroke="#d76b78" strokeOpacity=".8"/>
        <ellipse cx="260" cy="221" rx="160" ry="65" transform="rotate(32 260 221)" stroke="#8b9aae" strokeOpacity=".66"/>
        <ellipse cx="260" cy="221" rx="66" ry="160" transform="rotate(15 260 221)" stroke="#d76b78" strokeOpacity=".53"/>
        <ellipse cx="260" cy="221" rx="66" ry="160" transform="rotate(-38 260 221)" stroke="#9eabba" strokeOpacity=".45"/>
        <circle cx="260" cy="221" r="49" fill="#192638" stroke="#e18c97" strokeOpacity=".68"/>
        <circle cx="260" cy="221" r="7" fill="#f4c1b5"/>
        <path d="M260 221 120 151M260 221 406 153M260 221 354 352" stroke="#e0a6ac" strokeOpacity=".62" strokeDasharray="4 7"/>
        <g><circle cx="120" cy="151" r="15" fill="#192638" stroke="#eea1ac"/><circle cx="120" cy="151" r="5" fill="#f3a5ab"/></g>
        <g><circle cx="406" cy="153" r="15" fill="#192638" stroke="#bfc9d9"/><circle cx="406" cy="153" r="5" fill="#bfc9d9"/></g>
        <g><circle cx="354" cy="352" r="15" fill="#192638" stroke="#e09d9e"/><circle cx="354" cy="352" r="5" fill="#f4b9ac"/></g>
      </svg>
      <div className="art-tag art-tag--one"><b>01</b> Talent</div><div className="art-tag art-tag--two"><b>02</b> Operations</div><div className="art-tag art-tag--three"><b>03</b> Technology</div>
      <div className="art-caption"><span>People. Process. Progress.</span><small>Three connected foundations for a stronger workplace.</small></div>
    </div>
  );
}

function CTABand() {
  return <section className="cta-section"><div className="shell cta-inner" data-reveal><div><Eyebrow light>LET'S GET STARTED</Eyebrow><h2>Let's build a stronger<br />{" "}people function.</h2><p>Tell us what your business needs. We'll start with a conversation.</p></div><Link className="button button--light" to="/contact">Talk to our team <IconArrowUpRight size={19}/></Link></div></section>;
}

function ServiceGrid() {
  return <div className="service-grid">{services.map((service, i) => {
    const Icon = service.icon;
    return <article className="service-card" key={service.title} data-reveal>
      <div className="service-card-top"><span className="service-icon"><Icon size={27} stroke={1.65}/></span><span className="service-number">0{i + 1}</span></div>
      <h3>{service.title}</h3><p>{service.description}</p><span className="service-detail">{service.detail}</span>
    </article>;
  })}</div>;
}

function Home() {
  return <>
    <section className="hero"><div className="shell hero-layout"><div className="hero-content" data-enter="group">
      <Eyebrow>HR CONSULTING · PEOPLE OPERATIONS · TECHNOLOGY</Eyebrow>
      <h1>Build a better<br/>{" "}business around<br/>{" "}<em>your people.</em></h1>
      <p>Rashri HR brings together hands-on human resources expertise and technology to help businesses hire thoughtfully, operate confidently and grow sustainably.</p>
      <div className="hero-actions"><Link className="button" to="/contact">Talk to our team <IconArrowUpRight size={18}/></Link><Link className="text-link" to="/services">Explore services <IconArrowRight size={18}/></Link></div>
      <div className="hero-proof"><span><IconCheck size={16}/> Tailored to your business</span><span><IconCheck size={16}/> Built around people</span></div>
    </div><HeroArt /></div></section>
    <div className="signature-strip"><div className="shell signature-inner"><div><IconBuilding size={25} stroke={1.5}/><strong>Consulting</strong><small>Expert guidance</small></div><div><IconUsersGroup size={25} stroke={1.5}/><strong>People operations</strong><small>Everyday support</small></div><div><IconDeviceDesktop size={25} stroke={1.5}/><strong>Technology</strong><small>Connected workflows</small></div></div></div>
    <section className="section services-section"><div className="shell"><div className="section-intro" data-reveal><div><Eyebrow>OUR EXPERTISE</Eyebrow><h2>HR support across<br/>{" "}the employee lifecycle.</h2></div><p>From finding the right people to building the processes that help them thrive, we bring the right mix of expertise to your organization.</p></div><ServiceGrid/><div className="section-bottom"><Link className="text-link" to="/services">Discover all our services <IconArrowRight size={18}/></Link></div></div></section>
    <section className="section philosophy"><div className="shell philosophy-layout"><div data-reveal><Eyebrow>WHY RASHRI</Eyebrow><h2>Expertise that feels<br/>{" "}like an extension<br/>{" "}of your team.</h2><Link className="text-link" to="/about">Get to know us <IconArrowRight size={18}/></Link></div><div className="principles">{[
      ["01","People-centric","Practical solutions rooted in the needs of your employees, your culture and your business goals."],
      ["02","Operational clarity","An emphasis on consistent processes, documentation and sound HR practices."],
      ["03","Technology-enabled","A thoughtful approach to digital tools that reduce manual work and improve visibility."],
    ].map(([n,t,d])=><article key={n} data-reveal><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></div></section>
    <section className="section technology-section"><div className="shell tech-panel" data-reveal><div><Eyebrow light>OUR TECHNOLOGY INITIATIVE</Eyebrow><h2>Introducing <span>FORA HR.</span></h2><p>Explore our vision for connected HR workflows, helping organizations simplify the work behind people management.</p><Link className="button button--light" to="/fora-hr">Explore FORA HR <IconArrowUpRight size={18}/></Link></div><div className="tech-visual" aria-hidden="true"><div className="tech-top"><span className="tech-badge">F</span><div><strong>FORA HR</strong><small>Connected people operations</small></div><i/></div><div className="tech-lines">{["Hiring & onboarding","Leave & attendance","Payroll & compliance"].map((v,i)=><div key={v}><span className="tech-line-icon">{i===0?<IconUsersGroup/>:i===1?<IconClipboardCheck/>:<IconShieldCheck/>}</span><span>{v}</span><IconArrowUpRight size={16}/></div>)}</div><div className="tech-foot"><span>ONE CONNECTED VISION</span><span>Illustrative concept</span></div></div></div></section>
    <CTABand/>
  </>;
}

function PageHero({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="page-hero"><div className="shell" data-enter="group"><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>{label}</span></div><Eyebrow>{label.toUpperCase()}</Eyebrow><h1>{title}</h1><p>{description}</p></div></section>;
}

function Services() {
  return <><PageHero label="Services" title="People solutions built for your business." description="Practical, end-to-end HR support that helps your organization manage talent, operations, payroll and compliance with greater clarity."/><section className="section"><div className="shell"><ServiceGrid/></div></section><CTABand/></>;
}

function About({ founder = false, team = false }: { founder?: boolean; team?: boolean }) {
  return <><PageHero label={founder ? "Our founder" : team ? "Our team" : "About us"} title={founder ? "Meet the expertise behind Rashri." : team ? "A culture built around people." : "Human resources. Human at heart."} description="Rashri HR Consultancy and Services Pvt. Ltd. was founded to help organizations navigate HR with precision, technology and a people-centric approach."/>
    <section className="section"><div className="shell about-layout"><div className="founder-panel" data-reveal><Eyebrow light>LEADERSHIP</Eyebrow><div className="initials" aria-hidden="true">AG</div><h2>Anusha Ganapathy</h2><p>Founder · HR professional</p><span>15+ years of HR experience</span></div><div className="about-copy" data-reveal><Eyebrow>OUR FOUNDER</Eyebrow><h2>Grounded in real HR experience.</h2><p>Anusha Ganapathy brings over 15 years of experience across multinational firms and startups, with expertise in talent acquisition, people management, payroll design, HR policies and compliance.</p><p>Her approach combines strategic thinking with hands-on HR experience to help businesses create productive, compliant and people-focused workplaces.</p><Link className="text-link" to="/careers">Explore career opportunities <IconArrowRight size={18}/></Link></div></div></section><CTABand/></>;
}

function Technology() {
  return <><PageHero label="Technology" title="A more connected approach to HR." description="FORA HR is our technology initiative for simplifying workforce management and helping businesses connect HR workflows."/><section className="section"><div className="shell about-layout"><div className="founder-panel tech-lead" data-reveal><Eyebrow light>FORA HR</Eyebrow><IconDeviceDesktop size={84} stroke={1.2}/><h2>People management, connected.</h2><p>Explore our technology vision.</p></div><div className="about-copy" data-reveal><Eyebrow>OUR VISION</Eyebrow><h2>Less manual work. More human focus.</h2><p>Our ambition is to make HR easier to manage, from recruitment and onboarding to attendance, payroll and compliance workflows.</p><p>Visit the FORA HR website for the latest information on the platform and its capabilities.</p><a className="button" href="https://www.forahr.com" target="_blank" rel="noreferrer">Visit FORA HR <IconArrowUpRight size={18}/></a></div></div></section><CTABand/></>;
}

function Careers() {
  return <><PageHero label="Careers" title="Do meaningful work with people." description="We're interested in connecting with HR professionals and technologists who are passionate about building better workplaces."/><section className="section"><div className="shell about-layout"><div className="about-copy" data-reveal><Eyebrow>WORK WITH US</Eyebrow><h2>Introduce yourself.</h2><p>Share your experience, what you're looking for and how you could contribute to Rashri HR.</p><p>Use the email link to send your CV directly. Please attach your resume in your email app before sending.</p><a className="button" href={`mailto:${emailAddress}?subject=Careers%20at%20Rashri%20HR`}>Email your CV <IconMail size={18}/></a></div><div className="founder-panel careers-panel" data-reveal><Eyebrow light>OUR PEOPLE</Eyebrow><IconUsersGroup size={84} stroke={1.2}/><h2>Curiosity. Expertise. Integrity.</h2><p>Help us shape people-focused workplaces.</p></div></div></section></>;
}

function Contact() {
  const [status, setStatus] = useState<{ message: string; success: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true); setStatus(null);
    try {
      const res = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(data))});
      const result = await res.json().catch(() => ({}));
      if (!res.ok || typeof result.message !== "string") {
        setStatus({message:typeof result.error === "string" ? result.error : "Unable to send your message. Please try again.",success:false});
      } else {
        setStatus({message:result.message,success:true});
        form.reset();
      }
    } catch { setStatus({message:"Unable to send your message. Please try again later.",success:false}); }
    finally { setSubmitting(false); }
  }
  return <><PageHero label="Contact" title="Let's talk about your people." description="Whether you need recruitment, HR operations, payroll or guidance on technology, tell us what you have in mind."/>
    <section className="section contact-section"><div className="shell contact-layout"><div className="about-copy" data-reveal><Eyebrow>REACH OUT</Eyebrow><h2>Every partnership starts with a conversation.</h2><p>Send us a message about your requirements and how Rashri HR can support your organization.</p><a className="contact-email" href={`mailto:${emailAddress}`}><IconMail size={24}/><span><small>EMAIL OUR TEAM</small><strong>{emailAddress}</strong></span><IconArrowUpRight size={19}/></a></div>
    <div className="contact-card" data-reveal><h2>Send a message</h2><p>All fields are required.</p>
    {status && <div className={`form-status ${status.success ? "form-status--success" : "form-status--error"}`} role={status.success ? "status" : "alert"}>{status.message}</div>}
    <form onSubmit={submit} aria-busy={submitting}><label htmlFor="contact-name">Full name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Your name" maxLength={120} required/><label htmlFor="contact-email">Work email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required/><label htmlFor="contact-message">How can we help?</label><textarea id="contact-message" name="message" rows={5} maxLength={5000} placeholder="Tell us a little about your requirements…" required/><button className="button form-button" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send message"}<IconArrowUpRight size={18}/></button></form></div></div></section></>;
}

function NotFound() {
  return <PageHero label="Page not found" title="Let's get you back on track." description="This page is not available. Use the navigation above to explore Rashri HR." />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = seoForPath(pathname);
    document.title = meta.title;
    const updateMeta = (key: "name" | "property", value: string, content: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${value}"]`);
      if (!tag) { tag = document.createElement("meta"); tag.setAttribute(key, value); document.head.append(tag); }
      tag.content = content;
    };
    updateMeta("name", "description", meta.description);
    updateMeta("name", "robots", meta.indexable ? "index, follow" : "noindex, follow");
    updateMeta("property", "og:title", meta.title);
    updateMeta("property", "og:description", meta.description);
    updateMeta("property", "og:url", meta.canonical);
    updateMeta("property", "og:site_name", SITE_NAME);
    updateMeta("property", "og:image", SHARE_IMAGE);
    updateMeta("name", "twitter:title", meta.title);
    updateMeta("name", "twitter:description", meta.description);
    updateMeta("name", "twitter:image", SHARE_IMAGE);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.append(canonical); }
    canonical.href = meta.canonical;
    const existing = document.getElementById("rashri-structured-data");
    if (pathname === "/") {
      const script = existing ?? document.createElement("script");
      script.id = "rashri-structured-data";
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(organizationData);
      if (!existing) document.head.append(script);
    } else existing?.remove();
  }, [pathname]);
  return null;
}

export default function App() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><ScrollToTop/><MotionSystem/><Header/><main id="main-content"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/about-owner" element={<About founder/>}/><Route path="/team" element={<About team/>}/><Route path="/services" element={<Services/>}/><Route path="/fora-hr" element={<Technology/>}/><Route path="/careers" element={<Careers/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></>;
}
