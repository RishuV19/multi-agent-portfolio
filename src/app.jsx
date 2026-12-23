import React, { useState, useEffect, useRef, useContext, createContext } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useReducedMotion, useMotionValueEvent, useAnimationFrame, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight, Play, X, Menu, Mail, Phone, MapPin, Github, Linkedin, Pause, Search, Plus, Minus, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import archive from './data/projects.json';
import brands from './data/brands.json';
import './styles.css';

const MotionContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];
const categories = ['All', 'AI / LLM', 'Full-Stack', 'Deep Learning', 'Patents'];
const featured = ['CapAble', 'Bharat Intelligence', 'CogniFlow AI'].map(key => archive.find(p => p.media === key || p.title === key)).filter(Boolean);
const experiences = [
  { date: 'MAY – JUN 2026', title: 'Java & Full Stack Development Intern', place: 'Chandigarh University, Mohali · 6-Week Training', text: 'Completed industrial training "Elevating Java: From Concepts to Code (Full Stack Development)", covering Java, object-oriented programming and full-stack fundamentals through hands-on labs, coding assignments and project-based development.' },
  { date: '2026 · NATIONAL', title: 'Hackathon Builder & Winner', place: 'IIT Ropar & Chandigarh University', text: 'Won 3 first-prize and 2 runner-up positions across national and university hackathons, shipping AI pipelines for underwater vision, 3D MRI Alzheimer\'s classification, email triage and enterprise decision intelligence.' },
  { date: '2026 · 10 FILINGS', title: 'Patent Applicant', place: 'Bio-Signal AI, Smart Hardware & Sustainability', text: 'Applicant on 10 patent filings covering circadian sleep wearables (NeuroSync, Smart Photonic Sleep Mask), passive atmospheric water cooling (AquaCool Skin), self-healing smart windows (ENERGIVIEW), SafeLift, DevoidX and ThermaVent.' },
  { date: 'JUL – OCT 2026', title: 'Cyber Security & Privacy', place: 'NPTEL · IIT Madras (12 Weeks)', text: 'Completed the 12-week NPTEL certification in Cyber Security and Privacy alongside 30+ certifications in Python, Java, Data Science, Full Stack Development, Cybersecurity and Creative Problem Solving.' },
  { date: '2024 – 2028', title: 'B.E. Computer Science Engineering', place: 'Chandigarh University, Mohali, Punjab', text: 'Strong foundations in Data Structures, Algorithms, Object-Oriented Programming, SQL, Python, Java and System Design. Active participant in technical events, project expos and hackathons.' },
];
const certificates = [
  { title: 'NeuroSync Patent', year: '2026 · App 202611092906', image: './Asset/img/projects/patent-neurosync.svg', description: 'AI-Assisted Wearable Circadian Sleep and Cognitive Optimization System Using Bio-Signal Feedback and Adaptive Light Regulation.' },
  { title: 'AquaCool Skin Patent', year: '2026 · App 202611114827', image: './Asset/img/projects/patent-aquacool.svg', description: 'Dual-Function Surface for Atmospheric Water Harvesting and Passive Cooling without pumps.' },
  { title: 'ENERGIVIEW Patent', year: '2026 · App 202611114830', image: './Asset/img/projects/patent-energiview.svg', description: 'Self-Healing, Energy-Generating, Sensor-Controlled Electrochromic Smart Window System.' },
  { title: 'NPTEL Cyber Security', year: '2026 · IIT Madras', image: './Asset/img/projects/cert-nptel.svg', description: 'Cyber Security and Privacy — 12-week certification from NPTEL, IIT Madras (Jul – Oct 2026).' },
];
const awards = [
  { year: '2026', title: 'First Prize — Build for Bharat', event: 'National · Chandigarh University (Oct 2026)' },
  { year: '2026', title: 'Second Position — Vibe Coding', event: 'National Hackathon · CogniFlow AI (Jun 2026)' },
  { year: '2026', title: 'Excellence Achievers Award', event: 'Chandigarh University · University Level (May 2026)' },
  { year: '2026', title: 'First Prize — STACK SPRINT 1.0', event: 'Chandigarh University · MailIQ (Mar 2026)' },
  { year: '2026', title: 'Second Prize — Peace of Code', event: 'National · IIT Ropar · 3D MRI Classifier (Mar 2026)' },
  { year: '2026', title: 'First Prize — Pre AI Summit', event: 'National · IIT Ropar · Underwater AI (Feb 2026)' },
];

function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const enabled = useContext(MotionContext);
  const Component = motion[as];
  return <Component className={className} initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.12 }} transition={{ duration: enabled ? 0.75 : 0, delay, ease: EASE }}>{children}</Component>;
}

function MediaImage({ src, alt, className = '', priority = false, ...props }) {
  const [state, setState] = useState('loading');
  const imgRef = useRef(null);
  useEffect(() => {
    const img = imgRef.current;
    // Cached images can finish before React attaches onLoad.
    setState(img?.complete ? (img.naturalWidth ? 'loaded' : 'error') : 'loading');
  }, [src]);
  return <span className={`media-image ${state} ${className}`}>
    {state === 'error' && <span className="image-fallback"><span className="display">D.</span><span>Preview unavailable</span></span>}
    <img ref={imgRef} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} width="960" height="600" onLoad={() => setState('loaded')} onError={e => {
      if (e.currentTarget.src.includes('maxresdefault.jpg')) e.currentTarget.src = e.currentTarget.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
      else setState('error');
    }} {...props} />
  </span>;
}

function Magnetic({ children, className = '', ...props }) {
  const enabled = useContext(MotionContext);
  const x = useSpring(0, { stiffness: 220, damping: 20 });
  const y = useSpring(0, { stiffness: 220, damping: 20 });
  return <motion.a className={className} style={{ x, y }} onPointerMove={e => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.12); y.set((e.clientY - r.top - r.height / 2) * 0.2);
  }} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

function Header({ enabled, onToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label="Divya Verma, home">DIVYA<span>®</span></a>
    <nav className="desktop-nav" aria-label="Primary navigation">{[['portfolio', 'Work'], ['awards', 'Awards'], ['about', 'About'], ['experience', 'Journey'], ['contact', 'Contact']].map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav>
    <div className="header-actions"><button className="motion-toggle" onClick={onToggle} aria-label={enabled ? 'Pause animations' : 'Enable animations'} aria-pressed={!enabled}>{enabled ? <Pause size={13} /> : <Play size={13} />}<span>Motion {enabled ? 'on' : 'off'}</span></button><a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a><button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button></div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{[['home', 'Home'], ['portfolio', 'Work'], ['awards', 'Awards'], ['about', 'About'], ['experience', 'Journey'], ['contact', 'Contact']].map(([id, label], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} /></a>)}</motion.nav>}</AnimatePresence>
  </header>;
}

function Hero({ onProject }) {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  return <section id="home" className="hero" ref={ref}>
    <div className="hero-top"><span>AI &amp; FULL-STACK DEVELOPER<br/><span className="muted">COMPUTER SCIENCE ENGINEER</span></span><span className="availability"><i />OPEN FOR SWE TRAINEE ROLES</span></div>
    <motion.div className="hero-title display" aria-hidden="true" style={enabled ? { y: titleY } : {}} initial={enabled ? { clipPath: 'inset(0 0 100% 0)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.4, ease: EASE }}>PORTFOLIO</motion.div>
    <motion.div className="hero-portrait" style={enabled ? { y: portraitY, scale: portraitScale } : {}} initial={enabled ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}><img src="./Asset/img/divya-portrait.png" alt="Divya Verma wearing a black blazer with subtle crimson rim light" width="1024" height="1536" fetchPriority="high" /></motion.div>
    <motion.div className="hero-intro" style={enabled ? { y: copyY } : {}} initial={enabled ? { opacity: 0, x: -35 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }}>
      <p className="handwriting">Hello, I’m</p><h1 className="display">DIVYA<span>.</span></h1><p className="hero-role">AI &amp; FULL-STACK <br />DEVELOPER</p><p className="hero-description">Engineering intelligence. Building what matters.<br />From multi-LLM platforms and ML services to patent-filed hardware systems.</p>
      <Magnetic href="#portfolio" className="primary-link">Explore my work <ArrowDown size={17}/></Magnetic>
      <span className="hero-location"><MapPin size={12} /> MOHALI, PUNJAB, INDIA</span>
    </motion.div>
    <motion.div className="hero-side" initial={enabled ? { opacity: 0, x: 30 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.55, ease: EASE }}>
      <div className="hero-manifesto"><span className="crosshair" aria-hidden="true">✳</span><p>Every system.<br />Built to think.</p></div>
      <div className="hero-stats"><div><span className="display">5</span><p>HACKATHON<br/>PODIUM WINS</p></div><div><span className="display">10</span><p>PATENT<br/>FILINGS</p></div><div className="hero-award-stat"><span className="display">30<span>+</span></span><a href="#awards" aria-label="View Divya Verma's awards and certifications">CERTIFICATIONS<ArrowUpRight size={12}/></a></div><a href="https://github.com/Divyav19" target="_blank" rel="noopener noreferrer"><Github size={16}/><span>GITHUB PROFILE</span></a></div>
    </motion.div>
    <div className="hero-bottom"><button className="reel-button" onClick={() => onProject(featured[0])}><span className="play-circle"><Play size={12} fill="currentColor" /></span>EXPLORE CAPABLE<span className="muted">AI / ML</span></button><span className="hero-scroll">SCROLL TO DISCOVER <ArrowDown size={13}/></span><span className="edition">SELECTED WORK / 2024–2026</span></div>
  </section>;
}

function ProjectCard({ project, index, onOpen }) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const video = ['youtube', 'drive'].includes(project.type);
  return <motion.article ref={ref} className="project-card" layout initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.08 }} transition={{ duration: enabled ? 0.6 : 0, delay: (index % 3) * 0.06, ease: EASE }} exit={{ opacity: 0, scale: 0.96 }}>
    <button className="project-open" onClick={() => onOpen(project)} aria-label={`View ${project.title}`}><motion.div className="project-picture" style={enabled ? { y } : {}}><MediaImage src={project.image} alt={project.title}/></motion.div><span className="project-type">{project.type === 'render' ? 'ARCHITECTURE' : video ? 'FILM / VIDEO' : project.category === 'Patents' ? 'PATENT FILING' : 'PROJECT'}</span><span className="project-hover">{video ? <Play fill="currentColor" size={18}/> : <ArrowUpRight size={22}/>}</span><span className="project-frame" aria-hidden="true" /></button>
    <button className="project-caption" onClick={() => onOpen(project)}><span className="project-number display">{String(index + 1).padStart(2, '0')}</span><span><h3>{project.title}</h3><span className="project-category">{project.category}{project.year ? ` / ${project.year}` : ''}</span></span><ArrowUpRight size={20}/></button>
  </motion.article>;
}

function BrandStrip() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const loopWidth = useRef(0);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (!ref.current || showAll) return;
    const update = () => { loopWidth.current = ref.current?.querySelector('.brand-set')?.getBoundingClientRect().width || 0; };
    const observer = new ResizeObserver(update);
    observer.observe(ref.current); update();
    return () => observer.disconnect();
  }, [showAll]);
  useAnimationFrame((time, delta) => {
    if (!enabled || paused || interacting || !inView || showAll || !ref.current || !loopWidth.current) return;
    const el = ref.current;
    el.scrollLeft += Math.min(delta, 40) * 0.038;
    if (el.scrollLeft >= loopWidth.current) el.scrollLeft -= loopWidth.current;
  });
  const move = direction => { setPaused(true); ref.current?.scrollBy({ left: direction * ref.current.clientWidth * .7, behavior: enabled ? 'smooth' : 'instant' }); };
  return <Reveal className="brand-section"><div className="brand-heading"><p>BEEN PART OF<br/><strong>THE BIGGER PICTURE.</strong></p><div><button className="brand-all" onClick={() => setShowAll(v => !v)} aria-expanded={showAll} aria-controls="brand-collection">{showAll ? 'SHOW RAIL' : `VIEW ALL (${brands.length})`}{showAll ? <Minus size={14}/> : <Plus size={14}/>}</button>{!showAll && <><button className="icon-button brand-pause" aria-label={paused ? 'Play logo animation' : 'Pause logo animation'} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button><button className="icon-button" onClick={() => move(-1)} aria-label="Previous logo"><ChevronLeft size={17}/></button><button className="icon-button" onClick={() => move(1)} aria-label="Next logo"><ChevronRight size={17}/></button></>}</div></div><div id="brand-collection" className={showAll ? 'brand-full-grid' : 'brand-viewport'} ref={ref} onPointerEnter={e => { if(e.pointerType==='mouse') setInteracting(true); }} onPointerLeave={() => setInteracting(false)} onPointerDown={() => setPaused(true)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }} tabIndex={showAll ? undefined : 0} role={showAll ? 'list' : 'region'} aria-label="Logos, swipe to view all">
      {showAll ? brands.map(b => <div className="brand-logo" key={b.file} role="listitem"><img src={`./Asset/svg/brand/${b.file}`} alt={b.name} title={b.name} width="150" height="60" loading="lazy"/><span>{b.name}</span></div>) : <div className="brand-rail">{[0,1].map(copy => <div className="brand-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>{brands.map(b => <div className="brand-logo" key={b.file}><img src={`./Asset/svg/brand/${b.file}`} alt={copy ? '' : b.name} title={b.name} width="150" height="60" loading="lazy" draggable="false"/></div>)}</div>)}</div>}
    </div></Reveal>;
}

function Portfolio({ onProject }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [limit, setLimit] = useState(9);
  const results = archive.filter(p => (category === 'All' || p.category === category) && `${p.title} ${p.category} ${p.role}`.toLowerCase().includes(query.toLowerCase()));
  const projects = expanded || category !== 'All' || query ? results.slice(0, limit) : featured;
  return <section id="portfolio" className="portfolio section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>SYSTEMS THAT SHIP<span className="accent">.</span></h2></div><button className="text-link" onClick={() => { if (expanded) { setExpanded(false); setCategory('All'); setQuery(''); } else { setExpanded(true); setLimit(9); } }}>{expanded ? 'FEATURED WORK' : 'ALL WORK & PATENTS'}<ArrowRight size={21}/></button></Reveal>
    <Reveal className="portfolio-toolbar">
      <div className="filters" role="group" aria-label="Project categories">
        {categories.map(c => <button key={c} className={category === c ? 'selected' : ''} aria-pressed={category === c} onClick={() => { setCategory(c); setExpanded(true); setLimit(9); }}>{c}{c === category && <motion.span className="filter-line" layoutId="filter-line"/>}</button>)}
      </div>
      <label className="search-box"><Search size={15}/><span>Search</span><input name="search" aria-label="Search projects" type="search" placeholder="Title or tag…" value={query} onChange={e => { setQuery(e.target.value); setExpanded(true); setLimit(9); }}/></label>
    </Reveal>
    <motion.div className="project-grid" layout><AnimatePresence mode="popLayout">{projects.map((p, i) => <ProjectCard key={p.category + p.title + p.media} project={p} index={i} onOpen={onProject}/>)}</AnimatePresence></motion.div>
    {projects.length === 0 && <div className="empty-state"><p>No projects found for “{query}”.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All'); }}>Reset search <X size={15}/></button></div>}
    {expanded && results.length > limit && <div className="load-more"><button className="outline-button" onClick={() => setLimit(v => v + 9)}>Load more projects <Plus size={16}/></button><span>{projects.length} of {results.length} entries</span></div>}
  </section>;
}

const processSteps = [
  ['01', 'THE PROBLEM', 'Deconstruct the real-world bottleneck, define measurable constraints and frame the core engineering goal.'],
  ['02', 'THE ARCHITECTURE', 'Design clean schemas, multi-LLM fallbacks, API contracts and modular full-stack boundaries before writing code.'],
  ['03', 'THE BUILD', 'Implement fast, maintainable services in Python, FastAPI, React, Next.js and PostgreSQL / Supabase.'],
  ['04', 'THE EVALUATION', 'Validate with drift monitoring (PSI, KS), explainability, edge-case testing and real-time telemetry.'],
  ['05', 'THE SHIP', 'Polish UX, document decisions clearly and deliver reliable software ready for users and teams.'],
];

function Awards({ onProject }) {
  const [expanded, setExpanded] = useState(false);
  const laurelPath = 'M48 94C8 68 9 30 35 5M22 61C8 60 3 49 3 44c12 0 19 6 19 17zm-5-19C5 35 6 23 8 19c11 5 13 14 9 23zm7-20C15 12 20 3 24 0c7 8 6 16 0 22zM31 79C17 79 8 70 7 64c13-2 22 4 24 15zm-3-18c-5-10-2-19 7-25 5 11 1 20-7 25zm10 24c-6-11-4-20 5-27 6 9 5 20-5 27z';
  const iitWin = archive.find(p => p.title === 'Underwater Perception Pipeline');
  return <section id="awards" className={`recognition section-wrap ${expanded ? 'awards-expanded' : ''}`}>
    <Reveal className="recognition-intro">
      <span className="eyebrow">RECOGNITION &amp; AWARDS</span>
      <h2 className="display">THE WORK.<br/><span className="accent">THE RECOGNITION.</span></h2>
      <div className="award-total">
        <svg viewBox="0 0 60 100" aria-hidden="true"><path d={laurelPath} fill="currentColor"/></svg>
        <span className="display">6</span>
        <svg viewBox="0 0 60 100" aria-hidden="true"><g transform="translate(60 0) scale(-1 1)"><path d={laurelPath} fill="currentColor"/></g></svg>
        <span className="award-total-label">AWARDS &amp; WINS</span>
      </div>
      <p>3 first-prize and 2 runner-up hackathon finishes,<br/>including national-level events at IIT Ropar.</p>
      {iitWin && <button className="text-link award-proof" onClick={() => onProject(iitWin)}>VIEW IIT ROPAR WIN<ArrowUpRight size={18}/></button>}
    </Reveal>
    <div className="recognition-list">
      <div className="recognition-list-head"><span>SELECTED RECOGNITION</span><span>FEB – OCT 2026</span></div>
      <ol id="recognition-list">{awards.map((award, i) => <Reveal as="li" className={`recognition-row ${i > 2 ? 'additional-award' : ''}`} key={award.title} delay={i * .045}>
        <span className="award-index">0{i + 1}</span>
        <div><h3>{award.title}</h3><p>{award.event}</p></div>
        <span className="award-year display">{award.year}</span>
      </Reveal>)}</ol>
      <button className="award-expand" aria-expanded={expanded} aria-controls="recognition-list" onClick={() => setExpanded(v => !v)}>{expanded ? 'Show fewer awards' : 'Show more awards'}{expanded ? <Minus size={16}/> : <Plus size={16}/>}</button>
    </div>
  </section>;
}

function Breakdown() {
  const scene = featured.find(p => p.type === 'render');
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const [manual, setManual] = useState(false);
  const [cut, setCut] = useState(65);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', v => { if (!manual && enabled) setCut(Math.round(90 - v * 80)); });
  const titleX = useTransform(scrollYProgress, [0, 1], [30, -30]);
  if (!scene) return null;
  return <section className="breakdown section-wrap" ref={ref} aria-labelledby="breakdown-title"><Reveal className="breakdown-copy"><span className="eyebrow">UNDER THE ARCHITECTURE</span><motion.h2 id="breakdown-title" className="display" style={enabled ? { x: titleX } : {}}>FROM BLUEPRINT.<br/><span className="accent">TO LIVE AI.</span></motion.h2><p>One platform. Multi-LLM orchestration.<br/>Slide to inspect how the system architecture blueprint transforms into the final geospatial intelligence interface.</p><span className="breakdown-credit">BHARAT INTELLIGENCE / APR 2026<br/>NEXT.JS 16 · SUPABASE · GROQ · GEMINI · D3.JS</span></Reveal><Reveal className="comparison"><div className="comparison-stage" style={{'--cut': `${enabled || manual ? cut : 50}%`}}><MediaImage src={scene.renders[0].solid} alt="Bharat Intelligence architecture blueprint view"/><div className="comparison-final"><MediaImage src={scene.renders[0].final} alt="Bharat Intelligence final geospatial decision interface"/></div><span className="comparison-label raw-label">BLUEPRINT VIEW</span><span className="comparison-label final-label">FINAL INTERFACE</span><div className="comparison-divider"><span><ChevronLeft size={14}/><ChevronRight size={14}/></span></div><input aria-label="Before and after architecture comparison" aria-valuetext={`${cut}% blueprint, ${100-cut}% final interface`} type="range" min="0" max="100" value={cut} onChange={e => { setManual(true); setCut(Number(e.target.value)); }}/></div><div className="comparison-caption"><span>SLIDE TO INSPECT THE TRANSFORMATION</span><span>DRAG / SCROLL</span></div></Reveal></section>;
}

function About() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });
  return <section id="about" className="about section-wrap" ref={ref}>
    <Reveal className="about-lead"><div><span className="eyebrow">02 / BEHIND THE CODE</span><h2 className="display">NOT JUST SOFTWARE.<br/>BUT SYSTEMS <span className="accent">THAT THINK.</span></h2></div><p>I’m Divya Verma, a Computer Science Engineering student at Chandigarh University. I build AI-driven applications using LLMs, machine learning and modern full-stack frameworks, seeking a Software Engineer Trainee role.</p></Reveal>
    <div className="studio-grid">
      <Reveal className="education-panel"><h3 className="panel-heading">EDUCATION &amp; SKILLS</h3><p className="eyebrow accent">EDUCATION</p><div className="education-row"><strong>Chandigarh University</strong><span>2024 – 2028</span><p>Bachelor of Engineering in Computer Science.</p></div><div className="education-row"><strong>P.A. Mishra School</strong><span>2023 – 2024</span><p>Senior Secondary (Class XII).</p></div><div className="education-row"><strong>E.C.S. Public School</strong><span>2021 – 2022</span><p>Secondary (Class X).</p></div><p className="eyebrow accent skills-heading">TECHNICAL TOOLKIT</p><div className="skill-tags">{['Python', 'Java', 'C / C++', 'SQL', 'TypeScript', 'React / Next.js', 'Node.js / Express', 'FastAPI', 'PostgreSQL', 'Supabase', 'Firebase', 'scikit-learn', 'CNN / YOLO', 'LangGraph', 'D3.js / Three.js', 'System Design'].map(s => <span key={s}>{s}</span>)}</div></Reveal>
      <div className="process-panel"><Reveal><h3 className="panel-heading">FROM IDEA TO SHIPPED SYSTEM</h3></Reveal><div className="process-list"><div className="process-track"><motion.div style={{ scaleY: enabled ? scrollYProgress : 1 }}/></div>{processSteps.map(([num, title, text], i) => <Reveal key={num} className="process-row" delay={i * 0.035}><span className="process-num display">{num}</span><span className="process-node"/><div><h4>{title}</h4><p>{text}</p></div></Reveal>)}</div></div>
      <Reveal className="quote-panel"><span className="quote-mark display">“</span><blockquote>From algorithms<br/>and full-stack craft,<br/><em>to AI systems<br/>that solve real problems.</em></blockquote><span className="handwriting">Divya</span><div className="quote-bottom">LET’S BUILD<br/>WHAT MATTERS NEXT.<span className="quote-symbol" aria-hidden="true">✳</span></div></Reveal>
    </div>
  </section>;
}

function Journey({ onProject }) {
  const [open, setOpen] = useState(0);
  return <section id="experience" className="journey section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">03 / THE JOURNEY</span><h2>ALWAYS BUILDING. ALWAYS LEARNING<span className="accent">.</span></h2></div><a className="text-link" href="https://linkedin.com/in/divyaverma16" target="_blank" rel="noopener noreferrer">LINKEDIN<ArrowUpRight size={16}/></a></Reveal>
    <div className="journey-grid"><div className="experience-list">{experiences.map((job, i) => <Reveal className={`experience-row ${open === i ? 'is-open' : ''}`} key={job.title}><button aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)}><span className="experience-date">{job.date}</span><span><h3>{job.title}</h3><span className="experience-place">{job.place}</span></span>{open === i ? <Minus size={18}/> : <Plus size={18}/>}</button><AnimatePresence initial={false}>{open === i && <motion.div id={`job-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}><p>{job.text}</p></motion.div>}</AnimatePresence></Reveal>)}</div>
    <Reveal className="awards-panel"><p className="eyebrow">PATENTS &amp; CREDENTIALS</p><h3 className="display">10 FILINGS.<br/><span className="accent">BIG IMPACT.</span></h3><div className="award-list">{certificates.map((cert, i) => <button key={cert.title} onClick={() => onProject({ ...cert, type: 'image', media: cert.image, category: 'Patent / Cert' })}><span>{String(i + 1).padStart(2, '0')}</span><span>{cert.title}<small>{cert.year}</small></span><ArrowUpRight size={19}/></button>)}</div></Reveal></div>
  </section>;
}

function Contact({ onProject }) {
  const [sent, setSent] = useState(false);
  const send = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `Hi Divya, I'm ${data.get('name')}.\n\nTopic: ${data.get('type')}\n${data.get('message')}`;
    window.open(`https://wa.me/917857880269?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  return <section id="contact" className="contact section-wrap">
    <div className="contact-grid"><Reveal className="contact-intro"><span className="eyebrow">04 / YOUR NEXT HIRE</span><h2 className="display">LET’S WORK<br/>TOGETHER<span className="accent">.</span></h2><p>Hiring for a Software Engineer Trainee role<br/>or collaborating on an AI build? Let’s talk.</p><Magnetic href="https://wa.me/917857880269" target="_blank" rel="noopener noreferrer" className="contact-cta"><span className="round-arrow"><ArrowUpRight size={21}/></span>START A CONVERSATION</Magnetic></Reveal>
    <Reveal className="contact-links" delay={0.1}><a href="mailto:divya.verma1619@gmail.com"><Mail/><span><small>EMAIL</small>divya.verma1619@gmail.com</span><ArrowUpRight size={16}/></a><a href="https://linkedin.com/in/divyaverma16" target="_blank" rel="noopener noreferrer"><Linkedin/><span><small>LINKEDIN</small>linkedin.com/in/divyaverma16</span><ArrowUpRight size={16}/></a><a href="https://github.com/Divyav19" target="_blank" rel="noopener noreferrer"><Github/><span><small>GITHUB</small>github.com/Divyav19</span><ArrowUpRight size={16}/></a><a href="tel:+917857880269"><Phone/><span><small>PHONE / WHATSAPP</small>+91 78578 80269</span><ArrowUpRight size={16}/></a><div><MapPin/><span><small>BASED IN</small>Mohali, Punjab, India</span></div></Reveal>
    <Reveal className="contact-reel" delay={0.2}><button onClick={() => onProject(featured[0])} aria-label="Explore CapAble featured project"><div className="reel-screen"><span className="reel-screen-top">DIVYA®<span>FEATURED / AI</span></span><MediaImage src={featured[0]?.image} alt="CapAble featured project"/><span className="reel-screen-title display">BUILD IT<br/><span>TO SCALE.</span></span><span className="play-circle"><ArrowUpRight size={18}/></span></div><span className="reel-caption">OPEN CASE STUDY. EXPLORE THE STACK.</span></button></Reveal></div>
    <Reveal><details className="project-brief"><summary>Send a quick brief <Plus size={19}/></summary><form onSubmit={send}><label>Your name<input name="name" required placeholder="Name or company" autoComplete="name" maxLength="100"/></label><label>Topic<select name="type"><option>Software Engineer Trainee Role</option><option>AI / LLM Engineering</option><option>Full-Stack Development</option><option>Hackathon Collaboration</option><option>Research / Patent Inquiry</option></select></label><label className="brief-message">Message<textarea name="message" required rows="3" placeholder="Tell me about the role, team or project…" maxLength="3000"/></label><button className="solid-button" type="submit">Continue to WhatsApp <ArrowUpRight size={18}/></button><p className="form-note" role="status">{sent ? 'Message draft opened in WhatsApp. Press Send there to start the conversation.' : 'Your brief opens as a pre-filled draft in WhatsApp.'}</p></form></details></Reveal>
  </section>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [renderMode, setRenderMode] = useState('final');
  const [shot, setShot] = useState(0);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const [retried, setRetried] = useState(0);
  const enabled = useContext(MotionContext);
  const activeShot = project.type === 'render' ? project.renders[shot] : null;
  const embedType = activeShot?.video ? 'youtube' : activeShot?.drive ? 'drive' : project.type;
  const embedMedia = activeShot?.video || activeShot?.drive?.match(/\/d\/([^/]+)/)?.[1] || project.media;
  const isVideo = ['youtube', 'drive'].includes(embedType);
  const availableModes = [['layout', 'Layout'], ['solid', 'Blueprint'], ['material', 'Material'], ['lighting', 'Lighting'], ['final', 'Final interface']].filter(([mode]) => activeShot?.[mode] && !(mode === 'solid' && activeShot.hideSolidMode));
  const effectiveMode = activeShot?.[renderMode] ? renderMode : availableModes[0]?.[0];
  const rendered = activeShot?.[effectiveMode] || activeShot?.image || project.image;
  const sourceUrl = embedType === 'youtube' ? `https://www.youtube.com/watch?v=${embedMedia}` : embedType === 'drive' ? `https://drive.google.com/file/d/${embedMedia}/view` : project.type === 'render' ? rendered : project.media || project.image;
  const changeShot = next => { setMediaLoaded(false); setMediaFailed(false); setShot(next); };
  useEffect(() => {
    const previous = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    const listener = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const nodes = [...ref.current.querySelectorAll('button, a[href], input, select, textarea, iframe')].filter(n => !n.disabled && n.getClientRects().length);
        const first = nodes[0]; const last = nodes.at(-1);
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', listener);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', listener); previous?.focus(); };
  }, [onClose]);
  useEffect(() => {
    if (!isVideo) return;
    const timer = setTimeout(() => { if (!mediaLoaded) setMediaFailed(true); }, 14000);
    return () => clearTimeout(timer);
  }, [mediaLoaded, retried, isVideo, embedMedia]);
  return <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex="-1" initial={enabled ? { y: 45, scale: 0.97 } : false} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="dialog-heading"><span className="eyebrow">{project.category} {project.year && ` / ${project.year}`}</span><button onClick={onClose} className="icon-button" aria-label="Close dialog"><X/></button></div>
      <div className={`dialog-media ${!isVideo ? 'still' : ''}`}>
        {isVideo ? <>{!mediaLoaded && <div className="media-loading" role="status">{mediaFailed ? <><p>Preview could not be loaded. Open the original source to watch.</p><button className="outline-button" onClick={() => { setMediaFailed(false); setMediaLoaded(false); setRetried(v => v + 1); }}>Retry</button></> : <><span className={enabled ? 'loading-ring' : 'loading-ring paused'}/><p>Loading…</p></>}</div>}<iframe key={`${embedMedia}-${retried}`} src={embedType === 'youtube' ? `https://www.youtube-nocookie.com/embed/${embedMedia}?autoplay=1&rel=0` : `https://drive.google.com/file/d/${embedMedia}/preview`} title={project.title} width="1280" height="720" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen onLoad={() => { setMediaLoaded(true); setMediaFailed(false); }} onError={() => setMediaFailed(true)}/></> : <MediaImage src={rendered} alt={project.title} priority/>}
      </div>
      {project.type === 'render' && (availableModes.length > 0 || project.renders.length > 1) && <div className="render-controls"><div role="group" aria-label="View stage">{availableModes.map(([mode, label]) => <button key={mode} className={effectiveMode === mode ? 'selected' : ''} onClick={() => setRenderMode(mode)} aria-pressed={effectiveMode === mode}>{label}</button>)}</div>{project.renders.length > 1 && <div className="shot-controls"><button className="icon-button" aria-label="Previous shot" onClick={() => changeShot((shot - 1 + project.renders.length) % project.renders.length)}><ChevronLeft/></button><span>SHOT {shot + 1} / {project.renders.length}</span><button className="icon-button" aria-label="Next shot" onClick={() => changeShot((shot + 1) % project.renders.length)}><ChevronRight/></button></div>}</div>}
      <div className="dialog-description"><div><h2 id="dialog-title">{project.title}</h2>{project.role && <span className="accent">{project.role}</span>}<p>{project.description}</p></div>{sourceUrl && <a className="outline-button" href={sourceUrl} target="_blank" rel="noopener noreferrer">Open image<ExternalLink size={15}/></a>}</div>
    </motion.div>
  </motion.div>;
}

function App() {
  const reduced = useReducedMotion();
  const [motionOn, setMotionOn] = useState(() => { try { return localStorage.getItem('divya-motion') !== 'off'; } catch { return true; } });
  const enabled = motionOn && !reduced;
  const [project, setProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off'; }, [enabled]);
  const toggle = () => { setMotionOn(!motionOn); try { localStorage.setItem('divya-motion', motionOn ? 'off' : 'on'); } catch {} };
  const close = React.useCallback(() => setProject(null), []);
  return <MotionContext.Provider value={enabled}>
    <MotionConfig reducedMotion={enabled ? 'user' : 'always'} transition={{ ease: EASE }}>
      <a className="skip-link" href="#portfolio">Skip to work</a>
      <motion.div className="reading-progress" style={{ scaleX: enabled ? progress : scrollYProgress }}/>
      <Header enabled={enabled} onToggle={toggle}/>
      <main>
        <Hero onProject={setProject}/>
        <Portfolio onProject={setProject}/>
        <Awards onProject={setProject}/>
        <Breakdown/>
        <About/>
        <Journey onProject={setProject}/>
        <Contact onProject={setProject}/>
      </main>
      <footer className="footer">
        <a className="wordmark" href="#home">DIVYA<span>®</span></a>
        <span>© {new Date().getFullYear()} DIVYA VERMA. ENGINEERED WITH PURPOSE. · <button type="button" onClick={() => window.replaySwarmIntro?.()} style={{ textDecoration: 'underline', color: '#ef4151', fontSize: 'inherit' }}>Replay AI Build</button></span>
        <div>
          <a href="https://github.com/Divyav19" target="_blank" rel="noopener noreferrer" aria-label="GitHub Divyav19"><Github size={17}/></a>
          <a href="https://linkedin.com/in/divyaverma16" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn divyaverma16"><Linkedin size={17}/></a>
          <a href="#home" aria-label="Back to top"><ArrowUpRight size={18}/></a>
        </div>
      </footer>
      <AnimatePresence>{project && <ProjectDialog key={project.title} project={project} onClose={close}/>}</AnimatePresence>
    </MotionConfig>
  </MotionContext.Provider>;
}

createRoot(document.getElementById('root')).render(<App/>);
