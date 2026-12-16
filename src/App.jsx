import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { profile, skills, projects, repoUrls } from './data.js';

const Hero3D = lazy(() => import('./Hero3D.jsx'));
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;

const GitHubIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>);
const LinkedInIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>);

const links = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact']];

function Reveal({ children, delay = 0, className }) {
  return (<motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>);
}

function Portrait() {
  const [ok, setOk] = useState(true);
  return (
    <div className="portrait">
      {ok ? <img src="/profile.jpeg" alt="Portrait of Naveen Lakdinu Rathnayaka" width="520" height="650" fetchpriority="high" onError={() => setOk(false)} />
        : <div className="portrait-fallback" role="img" aria-label="Portrait placeholder: add public/profile.jpeg"><span>NR</span></div>}
    </div>
  );
}

function RaftVisual() {
  return (
    <svg viewBox="0 0 300 170" role="img" aria-label="Diagram: one Raft leader replicating its log to two followers" className="viz">
      <g stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" fill="none"><path d="M150 45 L60 120" /><path d="M150 45 L240 120" /><path d="M60 128 L240 128" strokeOpacity=".35" /></g>
      {[[150, 40, 'Leader', '#2563eb'], [60, 125, 'Follower', '#0f172a'], [240, 125, 'Follower', '#0f172a']].map(([x, y, l, f]) => (
        <g key={x + l}><circle cx={x} cy={y} r="26" fill={f} stroke="#38bdf8" strokeWidth="1.5" /><text x={x} y={y + 4} textAnchor="middle" fill="#e2e8f0" fontSize="11">{l}</text></g>))}
      <text x="150" y="160" textAnchor="middle" fill="#94a3b8" fontSize="10">heartbeats and log replication</text>
    </svg>
  );
}
function IncidentVisual() {
  return (
    <div className="viz tenant" role="img" aria-label="Diagram: tenant isolation with row-level security in PostgreSQL">
      <div className="row"><span>Tenant A</span><i /><span>RLS policy</span><i /><b>rows A only</b></div>
      <div className="row"><span>Tenant B</span><i /><span>RLS policy</span><i /><b>rows B only</b></div>
      <div className="row dim"><span>Alert</span><i /><span>Triage</span><i /><b>Runbook</b></div>
    </div>
  );
}
function TerminalVisual() {
  return (
    <pre className="viz term" aria-label="Illustrative terminal output">{`$ mvn test
[INFO] Running form validation flows
[INFO] Running pagination flows
[INFO] BUILD SUCCESS

$ xxd -l 64 -s 446 disk.img
# MBR partition table entries`}</pre>
  );
}
const visuals = { raft: <RaftVisual />, incident: <IncidentVisual />, qa: <TerminalVisual /> };

function Project({ p, i }) {
  const repo = repoUrls[p.id];
  return (
    <Reveal>
      <article className={`project ${i % 2 ? 'flip' : ''}`}>
        <div className="project-text">
          <p className="meta">{p.kind}, {p.type}</p>
          <h3>{p.title}</h3>
          <p className="role">{p.role}</p>
          <p>{p.overview}</p>
          <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <ul className="chips" aria-label="Technologies">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <a className="link" href={repo || profile.github} target="_blank" rel="noreferrer">{repo ? 'View repository' : 'See my GitHub profile'}</a>
        </div>
        <div className="project-viz">{visuals[p.id]}</div>
      </article>
    </Reveal>
  );
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (!FORM_ID) { setStatus('error'); setErr('The contact form is not configured yet. Please email me directly using the address above.'); return; }
    setStatus('sending'); setErr('');
    try {
      const r = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) });
      if (!r.ok) throw new Error('Request failed');
      setStatus('ok'); setF({ name: '', email: '', subject: '', message: '' });
    } catch { setStatus('error'); setErr('Your message could not be sent. Please try again or email me directly.'); }
  }
  return (
    <form onSubmit={submit} className="form" noValidate={false}>
      <label>Full name<input required minLength={2} value={f.name} onChange={set('name')} autoComplete="name" /></label>
      <label>Email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
      <label>Subject<input required minLength={3} value={f.subject} onChange={set('subject')} /></label>
      <label>Message<textarea required minLength={10} rows="5" value={f.message} onChange={set('message')} /></label>
      <button className="btn primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status" aria-live="polite" className={`note ${status}`}>
        {status === 'ok' && 'Message sent. I will reply by email.'}{status === 'error' && err}
      </p>
    </form>
  );
}

export default function App() {
  const reduce = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  useEffect(() => scrollY.on('change', (v) => setTop(v > 700)), [scrollY]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <header className="nav">
        <a href="#home" className="brand">Naveen Rathnayaka</a>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="links" aria-label="Primary" className={open ? 'open' : ''}>
          {links.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-3d"><Suspense fallback={null}><Hero3D still={!!reduce} /></Suspense></div>
          <div className="hero-inner">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              <p className="meta">{profile.title}, {profile.location}</p>
              <h1>Engineering scalable software and reliable distributed systems.</h1>
              <p className="lede">I am {profile.name}, a Software Engineering undergraduate passionate about full-stack architecture, distributed systems, backend engineering and building reliable software solutions.</p>
              <div className="cta">
                <a className="btn primary" href="#projects">Explore my work</a>
                <a className="btn" href="/Naveen_Lakdinu_Rathnayaka_CV.pdf" download>Download my CV</a>
                <a className="btn" href="#contact">Contact me</a>
              </div>
              <div className="social">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><GitHubIcon /> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /> LinkedIn</a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}><Portrait /></motion.div>
          </div>
        </section>

        <section id="about" className="sec">
          <Reveal><h2>About</h2></Reveal>
          <div className="about">
            <Reveal><p className="big">Software engineering undergraduate specializing in full-stack architecture, distributed systems and low-level backend engineering.</p></Reveal>
            <Reveal delay={0.1}>
              <p>I have built fault-tolerant distributed consensus implementations (Raft), cloud-native incident management engines and automated regression testing pipelines. I am proficient in Go, Java, TypeScript and transactional database design using PostgreSQL.</p>
              <ul className="chips">{['Full-stack development', 'Backend architecture', 'Distributed systems', 'Database engineering', 'Testing & automation', 'System-level engineering'].map((x) => <li key={x}>{x}</li>)}</ul>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="sec">
          <Reveal><h2>Technical skills</h2></Reveal>
          <div className="skills">
            {skills.map(([cat, items]) => (
              <Reveal key={cat}><div className="skill"><h3>{cat}</h3><ul>{items.map((s) => <li key={s}>{s}</li>)}</ul></div></Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="sec">
          <Reveal><h2>Featured projects</h2></Reveal>
          {projects.map((p, i) => <Project key={p.id} p={p} i={i} />)}
        </section>

        <section id="experience" className="sec two">
          <div>
            <Reveal><h2>Experience</h2></Reveal>
            <Reveal><div className="tl"><h3>Systems & Testing Assistant</h3><p className="meta">Academic / project engagements, 2025–2026. Not formal commercial employment.</p>
              <ul><li>Wrote automated browser regression test suites for internal web applications using Java and Selenium WebDriver.</li><li>Identified and documented functional UI anomalies and boundary-condition defects prior to build milestones.</li></ul></div></Reveal>
          </div>
          <div>
            <Reveal><h2>Education</h2></Reveal>
            <Reveal><div className="tl"><h3>BSc (Hons) in Software Engineering</h3><p className="meta">Lanka Nippon BizTech Institute (LNBTI), expected 2028</p></div></Reveal>
            <Reveal><div className="tl"><h3>Bachelor of Software Engineering (Honours)</h3><p className="meta">Open University of Sri Lanka (OUSL), undergraduate</p></div></Reveal>
            <Reveal><p className="course">Coursework: Distributed Systems, Data Structures & Algorithms, Database Management Systems, Enterprise Application Development.</p></Reveal>
          </div>
        </section>

        <section id="contact" className="sec two">
          <div>
            <Reveal><h2>Contact</h2></Reveal>
            <Reveal><p>Open to conversations about software engineering opportunities and projects.</p>
              <p><a className="link" href={`mailto:${profile.email}`}>{profile.email}</a></p>
              <p><a className="link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></p>
              <div className="social"><a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a></div></Reveal>
          </div>
          <Reveal><Contact /></Reveal>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
      {top && <a href="#home" className="totop" aria-label="Back to top">↑</a>}
    </>
  );
}
