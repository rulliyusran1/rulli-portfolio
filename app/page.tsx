import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  Cloud,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Network,
  Phone,
  ShieldCheck,
  Workflow,
  X,
  BookOpen,
  Award,
  Layers3,
  Building2,
  Database,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "AI & AUTOMATION",
    title: "AI-Enabled Supply Chain Process Optimization",
    company: "ZTE · EPMS Manager · 2025–Present",
    description:
      "Leading a development team enhancing an enterprise supply chain management platform, while introducing AI and automation initiatives to support operational efficiency and process modernization.",
    tags: ["Python", "Java", "AI", "Process automation"],
    icon: BrainCircuit,
    tone: "cyan",
    href: "#contact",
    note: "Employment case study · Public-safe summary",
  },
  {
    number: "02",
    category: "SOLUTION ARCHITECTURE",
    title: "Telecommunications Mediation Modernization",
    company: "Ericsson · EMM Solution Architect · 2020–2025",
    description:
      "Designed and implemented mediation solutions for charging and network mediation replacement, legacy platform consolidation, enterprise integration, testing, and production rollout.",
    tags: ["Ericsson Mediation", "JSON", "Integration", "Migration"],
    icon: Network,
    tone: "violet",
    href: "#contact",
    note: "Employment case study · Conceptual architecture",
  },
  {
    number: "03",
    category: "ENTERPRISE INTEGRATION",
    title: "Telecom Mediation Customization",
    company: "Nokia · System Analyst · 2015–2020",
    description:
      "Translated business requirements into functional specifications and customized mediation solutions using enterprise application technologies.",
    tags: ["Java", "C", "Oracle", "Perl", "Unix"],
    icon: Database,
    tone: "blue",
    href: "#contact",
    note: "Employment case study · Public-safe summary",
  },
  {
    number: "04",
    category: "ENTERPRISE TRANSFORMATION",
    title: "Billing Migration & Online Charging Systems",
    company: "Amdocs · Senior Programming SME · 2010–2015",
    description:
      "Supported large-scale billing migration and transformation programs, centralized and multi-site Online Charging Systems, system optimization, and technical mentoring.",
    tags: ["Java", "Oracle", "WebLogic", "OCS"],
    icon: Layers3,
    tone: "amber",
    href: "#contact",
    note: "Employment case study · Public-safe summary",
  },
  {
    number: "05",
    category: "IT GOVERNANCE",
    title: "Enterprise AI & Automation Governance Framework",
    company: "Independent portfolio demonstration",
    description:
      "A proposed reference framework for evaluating AI use cases, assessing risk, reviewing architecture and controls, approving deployment, and monitoring operational performance.",
    tags: ["COBIT 2019", "ITIL", "ISO 27001", "AI risk"],
    icon: ShieldCheck,
    tone: "green",
    href: "#governance-lab",
    note: "Independent concept · Not an employer deployment",
  },
];

const expertise = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Artificial Intelligence",
    description:
      "Exploring practical enterprise applications of Generative AI, LLMs, AI-assisted workflows, and responsible AI adoption.",
    items: ["Generative AI & LLMs", "AI use-case assessment", "AI risk awareness", "Enterprise knowledge solutions"],
  },
  {
    icon: Workflow,
    number: "02",
    title: "Intelligent Automation",
    description:
      "Turning repetitive and fragmented processes into reliable workflows through software, integration, and process improvement.",
    items: ["Python & Java automation", "Workflow optimization", "Enterprise integration", "Operational automation"],
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "IT Governance & Risk",
    description:
      "Connecting technology delivery with accountability, service management, security controls, and continuous improvement.",
    items: ["COBIT 2019", "ITIL", "ISO 27001", "IT risk & control"],
  },
  {
    icon: Network,
    number: "04",
    title: "Solution Architecture",
    description:
      "Designing and modernizing enterprise platforms, mediation environments, integrations, and application ecosystems.",
    items: ["Enterprise architecture", "System analysis & design", "Legacy modernization", "Cloud fundamentals"],
  },
];

const experience = [
  {
    period: "JUN 2025 — PRESENT",
    company: "ZTE",
    role: "EPMS Manager",
    location: "Jakarta, Indonesia",
    description:
      "Managing a developer team enhancing the EPMS Supply Chain Management System using Python and Java. Supporting AI, automation, process optimization, and enterprise modernization initiatives.",
  },
  {
    period: "AUG 2020 — MAY 2025",
    company: "ERICSSON",
    role: "EMM Solution Architect",
    location: "Jakarta, Indonesia",
    description:
      "Designed and implemented Ericsson Mediation solutions for charging and network mediation transformation, legacy platform consolidation, JSON integration, SIT/UAT, and production rollout.",
  },
  {
    period: "FEB 2015 — AUG 2020",
    company: "NOKIA",
    role: "System Analyst",
    location: "Jakarta, Indonesia",
    description:
      "Analyzed business requirements, customized Nokia Convergent Mediation solutions, developed enterprise applications, and supported root-cause analysis and deployment.",
  },
  {
    period: "APR 2010 — JAN 2015",
    company: "AMDOCS",
    role: "Senior Programming Subject Matter Expert",
    location: "Jakarta, Indonesia",
    description:
      "Supported Telkomsel application development, provisioning and replenishment systems, billing migration, Online Charging Systems, performance analysis, and technical mentoring.",
  },
  {
    period: "APR 2008 — MAR 2010",
    company: "PT ASIA QUATTRO NET",
    role: "Business Application Analyst",
    location: "Jakarta, Indonesia",
    description:
      "Gathered requirements, designed and customized OTA Device Management solutions, supported SS7-to-IP/SIGTRAN migration, and delivered third-level support.",
  },
  {
    period: "NOV 2005 — MAR 2008",
    company: "OCEANLAKE PTE LTD",
    role: "Software Engineer",
    location: "Singapore",
    description:
      "Designed and developed Integrated Mobile Mail Solutions and contributed to solution architecture, capacity planning, and Java/MySQL application development.",
  },
  {
    period: "DEC 2003 — SEP 2005",
    company: "PT IKONSULTAN INOVATAMA",
    role: "CRM Developer",
    location: "Jakarta, Indonesia",
    description:
      "Developed web-based CRM systems for banking projects, contributing to application development, testing, documentation, and implementation.",
  },
];

const certifications = [
  { name: "ITIL® Version 5", year: "2026", type: "Service management" },
  { name: "COBIT® 2019", year: "2026", type: "IT governance" },
  { name: "OCI AI Foundations Associate", year: "2025", type: "Artificial intelligence" },
  { name: "Google Cloud Associate Cloud Engineer", year: "2024", type: "Cloud" },
  { name: "Google Cloud Digital Leader", year: "2024", type: "Cloud & digital transformation" },
];

const skillGroups = [
  { title: "AI & AUTOMATION", skills: ["Artificial Intelligence", "Generative AI", "Large Language Models", "Automation Solutions"] },
  { title: "CLOUD & INFRASTRUCTURE", skills: ["Google Cloud Platform", "Oracle Cloud Infrastructure", "Kubernetes", "Linux"] },
  { title: "PROGRAMMING", skills: ["Python", "Java", ".NET", "C / C++", "Perl", "Bash / Shell", "JavaScript"] },
  { title: "DATABASES", skills: ["Oracle", "MySQL", "Microsoft SQL Server", "DB2"] },
  { title: "ENTERPRISE PLATFORMS", skills: ["Ericsson Mediation", "Ericsson CMM", "Ericsson CX-OCH", "Nokia Convergent Mediation", "Amdocs OCS", "WebLogic"] },
  { title: "GOVERNANCE & DELIVERY", skills: ["COBIT", "ITIL", "ISO 27001", "IT Risk Management", "SDLC", "Agile / Scrum", "Project Management"] },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Rulli Yusran home">
        <span className="brand-mark">RY</span>
        <span>RULLI YUSRAN<span className="brand-dot">.</span></span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#expertise">Expertise</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#credentials">Credentials</a>
      </nav>
      <a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
      <details className="mobile-menu">
        <summary aria-label="Open navigation"><Menu size={22} /></summary>
        <nav>
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </nav>
      </details>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> SENIOR IT PROFESSIONAL · SOLUTION ARCHITECT</div>
            <h1>Architecting<br /><span>intelligent</span> enterprises.</h1>
            <p className="hero-subtitle">Automating processes. Governing technology.</p>
            <p className="hero-description">
              I connect enterprise architecture, AI-driven automation, and IT governance to help organizations modernize technology and improve the way business gets done.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore selected work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="/Rulli-Yusran-CV.pdf" target="_blank" rel="noreferrer">View résumé <FileText size={16} /></a>
            </div>
            <div className="hero-proof">
              <div><strong>20+</strong><span>Years in IT</span></div>
              <div><strong>7</strong><span>Organizations</span></div>
              <div><strong>5</strong><span>Certifications</span></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Illustration of connected enterprise technology domains">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-core"><Network size={48} strokeWidth={1.2} /><span>INTELLIGENT<br />ENTERPRISE</span></div>
            <div className="orbit-node node-ai"><BrainCircuit size={20} /><span>AI</span></div>
            <div className="orbit-node node-auto"><Workflow size={20} /><span>AUTOMATION</span></div>
            <div className="orbit-node node-gov"><ShieldCheck size={20} /><span>GOVERNANCE</span></div>
            <div className="orbit-node node-cloud"><Cloud size={20} /><span>CLOUD</span></div>
            <div className="visual-caption">STRATEGY <i /> ARCHITECTURE <i /> EXECUTION</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDownRight size={16} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="trust-strip">
          <div className="section-shell trust-inner">
            <span>EXPERIENCE ACROSS ENTERPRISE TECHNOLOGY</span>
            <div className="company-list"><b>ZTE</b><b>ERICSSON</b><b>NOKIA</b><b>AMDOCS</b><b>OCEANLAKE</b></div>
          </div>
        </section>

        <section className="section section-shell about-section" id="about">
          <div className="about-intro">
            <span className="eyebrow">01 / ABOUT</span>
            <h2>Technology experience.<br /><span>Business perspective.</span></h2>
          </div>
          <div className="about-content">
            <p className="lead">I&apos;m Rulli Yusran — a technology professional with 20+ years of experience across enterprise software, telecommunications, solution architecture, and digital transformation.</p>
            <p>My career has taken me from hands-on software engineering to system analysis, solution architecture, and development team leadership. I have worked with complex mediation, charging, billing, provisioning, and enterprise integration environments.</p>
            <p>My current focus is bringing together AI, intelligent automation, and strong IT governance — helping organizations adopt new capabilities while keeping systems secure, reliable, and accountable.</p>
            <a className="text-link" href="#experience">Explore my career <ArrowRight size={16} /></a>
          </div>
          <div className="about-facts">
            <div><span>01</span><strong>Enterprise<br />technology</strong><small>Telecom · Software · Integration</small></div>
            <div><span>02</span><strong>Architecture &<br />modernization</strong><small>Design · Migration · Delivery</small></div>
            <div><span>03</span><strong>AI & responsible<br />automation</strong><small>Innovation · Efficiency · Control</small></div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="section-shell">
            <SectionHeading
              eyebrow="02 / CORE EXPERTISE"
              title="Four disciplines. One connected perspective."
              description="My work sits at the intersection of enterprise technology, operational improvement, and responsible innovation."
            />
            <div className="expertise-grid">
              {expertise.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="expertise-card" key={item.number}>
                    <div className="card-topline"><span>{item.number}</span><Icon size={24} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul>{item.items.map((entry) => <li key={entry}><CheckCircle2 size={14} />{entry}</li>)}</ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-shell projects-section" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Experience, translated into impact."
            description="A selection of enterprise programs and independent reference work. Employer-related descriptions are intentionally high-level and exclude confidential implementation details."
          />
          <div className="projects-list">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className={`project-card ${project.tone}`} key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <div className="project-company">{project.company}</div>
                    <p>{project.description}</p>
                    <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <small className="project-note">{project.note}</small>
                  </div>
                  <div className="project-art"><div className="project-art-orbit" /><Icon size={54} strokeWidth={1.1} /><span>CASE STUDY<br />{project.number}</span></div>
                  <a className="project-arrow" href={project.href} aria-label={`Explore ${project.title}`}><ArrowUpRight size={20} /></a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section governance-section" id="governance-lab">
          <div className="section-shell governance-layout">
            <div>
              <span className="eyebrow">04 / GOVERNANCE LAB</span>
              <h2>Innovation needs<br /><span>guardrails.</span></h2>
              <p className="lead">A practical point of view on introducing AI and automation into enterprise environments — with accountability, risk awareness, and operational discipline built in.</p>
              <p>This independent reference model illustrates how AI use cases can move from business intake through risk review, architecture assessment, approval, deployment, and continuous monitoring.</p>
              <a className="button button-primary" href="mailto:rulli.yusran@gmail.com?subject=AI%20Governance%20Framework">Discuss governance <ArrowUpRight size={16} /></a>
            </div>
            <div className="governance-flow">
              {[
                ["01", "Use case intake", "Value · Owner · Data"],
                ["02", "Risk assessment", "Privacy · Security · Impact"],
                ["03", "Architecture & controls", "Access · Logging · Oversight"],
                ["04", "Test & approve", "Evaluation · Sign-off"],
                ["05", "Deploy & monitor", "Change · Incidents · Performance"],
                ["06", "Review & improve", "Evidence · Reassessment"],
              ].map((step, index) => (
                <div className="flow-step" key={step[0]}>
                  <span className="flow-index">{step[0]}</span>
                  <div><strong>{step[1]}</strong><small>{step[2]}</small></div>
                  {index < 5 && <ChevronRight className="flow-chevron" size={17} />}
                </div>
              ))}
              <div className="governance-frameworks"><span>COBIT 2019</span><span>ITIL</span><span>ISO 27001</span><span>AI RISK</span></div>
              <small className="disclaimer">Independent portfolio concept — not an employer-approved framework or formal certification assessment.</small>
            </div>
          </div>
        </section>

        <section className="section section-shell experience-section" id="experience">
          <SectionHeading
            eyebrow="05 / CAREER JOURNEY"
            title="Two decades of building and transforming technology."
            description="From software engineering foundations to enterprise architecture and development leadership."
          />
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-period">{job.period}</div>
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-company">{job.company} <span>· {job.location}</span></div>
                  <h3>{job.role}</h3>
                  <p>{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-shell">
            <SectionHeading eyebrow="06 / TECHNOLOGY LANDSCAPE" title="A broad technical foundation." description="A selection of platforms, tools, and methods across my professional experience." />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tag-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-shell credentials-section" id="credentials">
          <SectionHeading eyebrow="07 / CREDENTIALS & LEARNING" title="Learning as a professional discipline." description="Certifications, academic foundations, and continuous development across cloud, service management, governance, and AI." />
          <div className="credentials-layout">
            <div className="cert-list">
              {certifications.map((cert) => (
                <div className="cert-item" key={cert.name}>
                  <div className="cert-icon"><Award size={20} /></div>
                  <div><strong>{cert.name}</strong><span>{cert.type}</span></div>
                  <time>{cert.year}</time>
                </div>
              ))}
            </div>
            <div className="education-card">
              <GraduationCap size={27} />
              <span className="eyebrow">EDUCATION</span>
              <h3>Master of Information Technology</h3>
              <p>University of Indonesia</p>
              <strong>2010 — 2011 <span>· GPA 3.66 / 4.00</span></strong>
              <div className="education-divider" />
              <h3>Bachelor of Computer Science</h3>
              <p>University of Indonesia</p>
              <strong>1999 — 2003 <span>· GPA 3.22 / 4.00</span></strong>
            </div>
          </div>
          <div className="publications">
            <div><BookOpen size={20} /><strong>Selected publications</strong></div>
            <p>“A Study of the Impact of Knowledge Management on Organizational Performance” <span>· 2011</span></p>
            <p>“Performance Analysis on the Implementation of Various Symbol Table Structures on Java-Based Compiler” <span>· 2003</span></p>
          </div>
          <div className="training-note">
            <strong>Additional professional training</strong>
            <p>Google Cloud Platform · Kubernetes · Ericsson Dynamic Activation · Red Hat System Administration · Comptel Operations · Couchbase · OTA Device Management · Mobile Mail Solutions · Microsoft SQL Server Reporting Services.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-inner">
            <span className="eyebrow">08 / GET IN TOUCH</span>
            <h2>Let&apos;s build technology<br />that <span>moves business forward.</span></h2>
            <p>Open to professional conversations around solution architecture, AI adoption, intelligent automation, digital transformation, and IT governance.</p>
            <a className="button button-primary contact-button" href="mailto:rulli.yusran@gmail.com?subject=Professional%20Inquiry">Start a conversation <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href="mailto:rulli.yusran@gmail.com"><Mail size={17} />rulli.yusran@gmail.com</a>
              <a href="https://www.linkedin.com/in/rulliyusran" target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn profile <ExternalLink size={13} /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">RY</span><span>RULLI YUSRAN<span className="brand-dot">.</span></span></a>
          <span>© {new Date().getFullYear()} Rulli Yusran. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
        <div className="section-shell footer-disclaimer">This portfolio summarizes professional experience. Project descriptions are intentionally generalized; no confidential employer or client information is disclosed.</div>
      </footer>
    </>
  );
}
