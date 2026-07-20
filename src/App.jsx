import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Moon, Sun } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

// === Helpers
const cx = (...a) => a.filter(Boolean).join(" ");
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .6 } } };

// === Typewriter (smooth + deterministic)
function Typewriter({ text, className, speed = 60 }) {
  const [index, setIndex] = React.useState(0);
  const timerRef = React.useRef(null);
  React.useEffect(() => {
    setIndex(0);
    if (timerRef.current) clearTimeout(timerRef.current);
    let cancelled = false;
    const tick = () => {
      setIndex((prev) => {
        const next = prev + 1;
        if (next <= text.length && !cancelled) {
          timerRef.current = setTimeout(tick, speed);
        }
        return next;
      });
    };
    timerRef.current = setTimeout(tick, speed);
    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [text, speed]);
  const out = text.slice(0, index);
  const done = index >= text.length;
  return (
    <h1 className={className} aria-label={text} style={{ whiteSpace: "pre-wrap" }}>
      {out}
      {!done && (
        <>
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: "0.5ch",
              marginLeft: 2,
              background: "currentColor",
              height: "1em",
              transform: "translateY(0.2em)",
              opacity: 0.7,
              animation: "blink 1s steps(1,end) infinite",
            }}
          />
          <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
        </>
      )}
    </h1>
  );
}

// === Projects (with your new VQA project)
// === Projects — updated to match resume (2 new projects added)
// Added: Bangladesh Multi-City AQI Forecasting System, Hireline AI Assistant
const projects = [
  {
    title: "Transformer-Based CCTV Anomaly Understanding",
    description:
      "Built a query-based CCTV analysis pipeline that answers natural-language questions over surveillance video using multimodal retrieval and spatio-temporal modeling. Integrated TimeSformer, OpenCLIP, FAISS, Qwen2.5-VL, and BART for question answering and evidence-linked summaries.",
    tags: ["VQA", "TimeSformer", "OpenCLIP", "FAISS", "Qwen2.5-VL", "BART"],
    repo: "https://github.com/Tashin2098/Hierarchical-Transformer-CCTV-Anomaly-Understanding.git",
    image: "/VQAjpg.jpg",
  },
  // ✅ NEW — from resume
  {
    title: "Bangladesh Multi-City AQI Forecasting System",
    description:
      "End-to-end air quality forecasting platform predicting future AQI for multiple cities in Bangladesh through an interactive web interface. Trained and evaluated ARIMA, SARIMA, LSTM, and BiLSTM models, deploying city-specific SARIMA models via FastAPI and a Streamlit frontend.",
    tags: ["Python", "FastAPI", "Streamlit", "SARIMA", "LSTM", "BiLSTM"],
    repo: "https://github.com/Tashin2098/air-quality-forecast-bd.git",
    link: "https://air-quality-forecast-bd-kz6b9jiqqnqcfwxyxvqcnn.streamlit.app",
    image: "/aqi.png",
  },
  // ✅ NEW — from resume (real client project)
  {
    title: "Hireline AI Assistant: Conversational Chatbot",
    description:
      "Built and deployed a production-ready AI chatbot for a real client's startup website, enabling visitors to ask questions about the product and receive accurate, natural responses in real time. Configured the LLM with deep product knowledge and a custom prompt, turning passive visitors into engaged leads automatically.",
    tags: ["Python", "FastAPI", "Groq LLaMA-3.3-70B", "Prompt Engineering", "HTML/CSS/JS"],
    repo: "https://github.com/Tashin2098/talent-bridge-global.git",
    link: "https://talent-bridge-global-rosy.vercel.app",
    image: "/hireline.png",
  },
  {
    title: "Bilingual Healthcare RAG Backend",
    description:
      "Multilingual Retrieval-Augmented Generation backend enabling ingestion, chunking, embedding, and semantic vector search for English/Japanese clinical guidelines with bilingual query handling and translation.",
    tags: ["Python", "FastAPI", "FAISS", "Sentence-Transformers"],
    repo: "https://github.com/Tashin2098/bilingual-rag-fastapi",
    image: "/bilingual.png",
  },
  {
    title: "Bangla RAG QA System",
    description:
      "End-to-end Bangla question-answering with chunking, embeddings, FAISS retrieval, and grounded generation; 85% answer accuracy on held-out queries.",
    tags: ["Python", "FastAPI", "HuggingFace", "FAISS"],
    repo: "https://github.com/Tashin2098/BanglaRAG.git",
    image: "/rag-qa.jpeg",
  },
  {
    title: "Customer Segmentation and Retention Analysis",
    description:
      "Developed a customer analytics platform to identify churn risks and segment customer behavior using machine learning. Built data processing and feature engineering pipelines, applied XGBoost classification and K-Means clustering, and exposed insights through containerized APIs for business decision-making.",
    tags: ["Python", "XGBoost", "K-Means", "FastAPI", "Docker", "Machine Learning"],
    repo: "https://github.com/Tashin2098/customer-segmentation-and-retention-analysis.git",
    link: "https://customer-segmentation-and-retention-analysis-9dq84qjkmnewxdirr.streamlit.app",
    image: "/Gemini_Generated_Image_wt5k99wt5k99wt5k.png",
  },
  {
    title: "DealBook Platform",
    description:
      "Secure role-based platform connecting startups and investors: intake workflows, due-diligence notes, analytics dashboards, and notifications.",
    tags: ["Next.js", "Node.js", "TypeScript", "MongoDB"],
    repo: "https://github.com/Tashin2098/DealBook.git",
    link: "https://diamondai-deal-book.vercel.app",
    image: "/dealbook.png",
  },
  {
    title: "Easy Edu Educational Platform",
    description:
      "Django + MySQL LMS with role-based access (instructor/student), admin CMS, and indexed data models for faster lookups.",
    tags: ["Django", "Python", "MySQL"],
    repo: "https://github.com/Tashin2098/Easy-Edu-Platform",
    image: "/easy-edu.webp",
  },
  {
    title: "Named-Entity Recognition",
    description:
      "Compared LSTM/GRU/BiLSTM for NER with weighted loss and early stopping; best 88.4% accuracy with ablation logs.",
    tags: ["Python", "NLP", "PyTorch"],
    repo: "https://github.com/Tashin2098/Named-Entity-Recognition",
    image: "/NER.jpeg",
  },
  {
    title: "Plant Disease Segmentation",
    description:
      "U-Net segmentation on 3k+ images with color jitter and mixup; achieved 85%+ IoU.",
    tags: ["Image Processing", "U-Net", "PyTorch"],
    repo: "https://github.com/Tashin2098/Plant-Disease-Segmentation-Image-Processing",
    image: "/plant.jpeg",
  },
  {
    title: "Healthcare System",
    description:
      "Laravel + MySQL app with encrypted auth, billing, and audit logs; supports 100+ patient records.",
    tags: ["Laravel", "PHP", "MySQL"],
    repo: "https://github.com/Yasir2521/Healthcare-Management-System",
    image: "/healthcare.jpg",
  },
  {
    title: "OpenGL 3D Renderer",
    description:
      "Real-time renderer with camera, lighting, and shader pipeline for visualization demos.",
    tags: ["C++", "OpenGL"],
    repo: "https://github.com/Tashin2098/Computer-Graphics",
    image: "/opengl.jpg",
  },
];

// === Experience
const experience = [
  {
    role: "Junior AI Developer",
    org: "SparkTech IT Limited",
    period: "Nov 2025 – May 2026",
    location: "Dhaka, Bangladesh",
    logo: "/sparktech.jpg",
    bullets: [
      "Developed AI-powered applications and backend services using Python and FastAPI, integrating LLM APIs, NLP pipelines, and intelligent automation workflows.",
      "Designed reusable APIs and automation pipelines that streamlined information retrieval and improved operational efficiency for end users.",
      "Collaborated with cross-functional teams to deliver scalable AI solutions while strengthening expertise in software architecture, deployment, and Agile development.",
    ],
  },
  {
    role: "Student Tutor / Teaching Assistant",
    org: "BRAC University",
    period: "Jun 2024 – Jun 2025",
    location: "Dhaka, Bangladesh",
    logo: "/brac.png",
    bullets: [
      "Mentored 80+ undergraduate students in Data Structures, Object-Oriented Programming, and Algorithms through structured problem-solving sessions and coding guidance.",
      "Designed learning materials and programming exercises that contributed to reducing course failure rates by 22%.",
      "Strengthened technical communication and software engineering fundamentals by reviewing code implementations and evaluating 300+ assignments with accuracy and consistency.",
    ],
  },
  {
    role: "Research Intern",
    org: "Bangladesh Council of Scientific and Industrial Research (BCSIR)",
    period: "Feb 2025 – Apr 2025",
    location: "Dhaka, Bangladesh",
    logo: "/BCSIR.png",
    bullets: [
      "Designed end-to-end data pipelines for Air Quality Index forecasting by collecting, cleaning, validating, and transforming 50,000+ environmental records into analysis-ready datasets.",
      "Built and evaluated ARIMA, SARIMA, LSTM, and BiLSTM models to identify the most effective approach for environmental time-series prediction.",
      "Developed reproducible experimentation workflows involving feature engineering, model evaluation, and technical reporting, strengthening expertise in ETL processes and machine learning research.",
    ],
  },
];

// === Skills (Refined)
const skills = [
  {
    group: "Programming",
    items: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 80 },
      { name: "Java", level: 75 },
      { name: "JavaScript", level: 70 },
    ],
  },
  {
    group: "AI & Machine Learning",
    items: [
      { name: "PyTorch / Transformers", level: 85 },
      { name: "TensorFlow / Scikit-Learn", level: 80 },
      { name: "Computer Vision", level: 80 },
      { name: "Time-Series Forecasting", level: 75 },
      { name: "Statistical Modeling", level: 75 },
    ],
  },
  {
    group: "Generative AI & NLP",
    items: [
      { name: "LLM APIs", level: 85 },
      { name: "RAG Systems", level: 90 },
      { name: "Semantic Search", level: 85 },
      { name: "AI Agents & Automation", level: 80 },
      { name: "FAISS & Vector Search", level: 85 },
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      { name: "FastAPI", level: 85 },
      { name: "Django", level: 75 },
      { name: "REST API Design", level: 80 },
      { name: "Microservices", level: 70 },
    ],
  },
  {
    group: "Data Engineering",
    items: [
      { name: "ETL Pipelines", level: 80 },
      { name: "Data Preprocessing", level: 85 },
      { name: "Feature Engineering", level: 80 },
      { name: "Document Processing Pipelines", level: 80 },
    ],
  },
  {
    group: "Databases & DevOps",
    items: [
      { name: "PostgreSQL / MySQL", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "Docker / Linux", level: 75 },
      { name: "Git / GitHub", level: 85 },
    ],
  },
  {
    group: "Cloud & Tooling",
    items: [
      { name: "AWS (Learning)", level: 60 },
      { name: "Kubernetes (Learning)", level: 50 },
      { name: "n8n Workflow Automation", level: 80 },
      { name: "Streamlit", level: 75 },
    ],
  },
];

const skillData = [
  { skill: "Python", score: 90 },
  { skill: "RAG", score: 90 },
  { skill: "LLM APIs", score: 85 },
  { skill: "FastAPI", score: 85 },
  { skill: "PyTorch", score: 85 },
  { skill: "Data Engineering", score: 80 },
];

// === (Keep rest of your Hero, About, Skills, Projects, Experience, Contact, Footer components same as before)


function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(id); });
      }, { threshold: .35 });
      obs.observe(el); observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, [ids]);
  return active;
}

function ThemeToggle({ theme, setTheme }) {
  const Icon = theme === "dark" ? Sun : Moon;
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button className="btn" onClick={() => setTheme(next)} aria-label="Toggle theme">
      <Icon size={18} /> {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}

function Nav({ sections, active }) {
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <a href="#home" className="brand">TashinRahman.dev</a>
        <div className="links">
          {sections.map(s => (
            <a key={s.id} href={`#${s.id}`} className={cx(active === s.id && "active")}>{s.label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero({ theme, setTheme }) {
  return (
    <header id="home" className="hero">
      <div className="blob" />
      <div className="container grid-2">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          {/* Whole phrase types letter-by-letter */}
          <Typewriter text={"Hi, I’m Md. Tashin Rahman"} className="title" speed={60} />
          <p className="mb-6 text-muted" style={{ maxWidth: 560 }}>
            AI Engineer and Software Developer passionate about turning data and AI capabilities into practical products. I build LLM-powered applications, AI agents, and automation systems that enable users to interact with information naturally and solve real-world problems efficiently.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <a href="#projects" className="btn btn-primary">View Projects <ArrowRight size={18} /></a>
            <a href="/MD. Tashin Rahman_Resume.pdf" className="btn btn-ghost"><Download size={18} /> Resume</a>
            <a className="icon-btn" href="https://github.com/Tashin2098" aria-label="GitHub"><Github size={18} /></a>
            <a className="icon-btn" href="https://www.linkedin.com/in/tashinrahman2000/" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className="icon-btn" href="mailto:tashinrahman86@gmail.com" aria-label="Email"><Mail size={18} /></a>
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6 }}>
          <div className="card" style={{ maxWidth: 420, margin: '0 auto' }}>
            {/* Use a file in /public for Vercel */}
            <img alt="Portrait" src="/portrait.png" />
          </div>
        </motion.div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-6"
          style={{ fontSize: 28, fontWeight: 700 }}
        >
          About
        </motion.h2>
        <div className="grid-2">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-muted"
          >
            I’m <b>Md. Tashin Rahman</b> — a passionate <b>Full-Stack Developer</b> and
            <b> AI Engineer</b> driven by the goal of building intelligent, scalable, and
            user-focused systems. I specialize in crafting solutions that merge modern web
            technologies with applied machine learning to solve meaningful real-world problems.
            <br /><br />
            My technical stack spans <b>React, Next.js, Node.js, FastAPI, and Django</b> on the
            software side, and <b>PyTorch, TensorFlow, Transformers, and FAISS</b> for deep learning
            and retrieval systems. From multilingual RAG backends to end-to-end analytics platforms,
            I design with clarity, performance, and purpose in mind.
            <br /><br />
            As an engineer, I believe in clean architecture, thoughtful problem-solving, and a
            growth mindset — bridging creativity and precision. I bring value through innovation,
            collaboration, and a balance between AI research and production-ready development,
            making me an ideal candidate for teams that value both <b>technical depth</b> and
            <b> product vision</b>.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="card">
              <div className="card-inner">
                <h3 style={{ margin: '0 0 12px', fontWeight: 600 }}>
                  Core Competencies
                </h3>
                <div style={{ height: 200 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={skillData}
                      margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeOpacity={0.15} />
                      <XAxis dataKey="skill" tickMargin={6} fontSize={12} />
                      <YAxis domain={[0, 100]} tickMargin={6} fontSize={12} />
                      <Tooltip />
                      <Line type="monotone" dataKey="score" strokeWidth={3} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// === Small progress bar component (inline styles to match theme vars)
function SkillBar({ name, level }) {
  const trackStyle = {
    height: 10,
    width: "100%",
    borderRadius: 999,
    background: "color-mix(in oklab, var(--bg) 70%, var(--card) 30%)",
    border: "1px solid var(--card-border)",
    overflow: "hidden",
  };
  const fillStyle = {
    height: "100%",
    width: `${level}%`,
    background: "linear-gradient(90deg, var(--accent), color-mix(in oklab, var(--accent) 60%, white 40%))",
  };
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--muted)" }}>
        <span>{name}</span><span>{level}%</span>
      </div>
      <div style={trackStyle} aria-label={`${name} proficiency`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={level}>
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: .7, ease: "easeOut" }} style={fillStyle} />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-6" style={{ fontSize: 28, fontWeight: 700 }}>
          Skills
        </motion.h2>
        <div className="grid-3">
          {skills.map((g) => (
            <motion.div key={g.group} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="card">
              <div className="card-inner">
                <h3 style={{ margin: 0, fontWeight: 700 }}>{g.group}</h3>
                <div style={{ marginTop: 12 }}>
                  {g.items.map((it) => <SkillBar key={it.name} name={it.name} level={it.level} />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  return (
    <motion.article variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="card">
      <div className="project-thumb"><img src={p.image} alt={p.title} /></div>
      <div className="card-inner">
        <h3 style={{ margin: "4px 0 6px", fontWeight: 700 }}>{p.title}</h3>
        <p className="text-muted" style={{ fontSize: 14 }}>{p.description}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          {p.tags && p.tags.map(t => <span key={t} className="pill">{t}</span>)}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          {p.link ? <a className="btn btn-ghost" href={p.link} target="_blank" rel="noreferrer">Live <ExternalLink size={16} /></a> : null}
          {p.repo ? <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noreferrer">Repo <Github size={16} /></a> : null}
        </div>
      </div>
    </motion.article>
  );
}

// Helper for logo fallback initials
function initialsOf(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-6" style={{ fontSize: 28, fontWeight: 700 }}>Experience</motion.h2>
        <div style={{ display: 'grid', gap: 16 }}>
          {experience.map(e => (
            <motion.div key={e.role + e.org} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="card">
              <div className="card-inner">
                {/* Header with logo on the left */}
                <div style={{ display: 'flex', alignItems: "center", gap: 14, marginBottom: 6, flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    {/* Logo avatar with fallback to initials */}
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        overflow: "hidden",
                        border: "1px solid var(--card-border)",
                        background: "color-mix(in oklab, var(--bg) 85%, white 15%)",
                        display: "grid",
                        placeItems: "center",
                        flex: "0 0 auto",
                      }}
                    >
                      {e.logo ? (
                        <img
                          src={e.logo}
                          alt={`${e.org} logo`}
                          onError={(ev) => {
                            ev.currentTarget.style.display = "none";
                            ev.currentTarget.nextSibling.style.display = "grid";
                          }}
                          style={{ width: "100%", height: "100%", objectFit: "contain", padding: 6 }}
                        />
                      ) : null}
                      <span
                        style={{
                          display: e.logo ? "none" : "grid",
                          placeItems: "center",
                          width: "100%",
                          height: "100%",
                          fontWeight: 700,
                          color: "var(--text)",
                          opacity: 0.8,
                          fontSize: 14,
                        }}
                      >
                        {initialsOf(e.org)}
                      </span>
                    </div>

                    <div>
                      <h3 style={{ margin: 0, fontWeight: 700 }}>{e.role} · {e.org}</h3>
                      <div className="text-muted" style={{ display: 'flex', gap: 16, fontSize: 14, marginTop: 6, flexWrap: 'wrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Calendar size={16} /> {e.period}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><MapPin size={16} /> {e.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <ul style={{ marginTop: 10, paddingLeft: 18, color: 'var(--muted)', fontSize: 14 }}>
                  {e.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-6" style={{ fontSize: 28, fontWeight: 700 }}>Projects</motion.h2>
        <div className="grid-3">
          {projects.map(p => <ProjectCard key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-6" style={{ fontSize: 28, fontWeight: 700 }}>Contact</motion.h2>
        <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-muted" style={{ maxWidth: 720 }}>
          I’m open to full-time roles, consulting, and collaborations. The fastest way to reach me is by email. I reply within a day.
        </motion.p>
        <div className="mt-8" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="mailto:tashinrahman86@gmail.com" className="btn btn-primary"><Mail size={18} /> tashinrahman86@gmail.com</a>
          <a href="https://www.linkedin.com/in/tashinrahman2000/" className="btn btn-ghost"><Linkedin size={18} /> Connect</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return <footer className="footer">© {year} Md. Tashin Rahman. Built with React, Framer Motion & Recharts.</footer>;
}

export default function App() {
  const sections = useMemo(() => [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ], []);
  const active = useActiveSection(sections.map(s => s.id));
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark"); else root.classList.remove("dark");
  }, [theme]);

  return (
    <div>
      <Nav sections={sections} active={active} />
      <Hero theme={theme} setTheme={setTheme} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
