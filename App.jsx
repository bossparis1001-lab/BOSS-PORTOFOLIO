import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

const SKILLS = [
  "Kali Linux",
  "Penetration Testing",
  "Wireshark",
  "Metasploit",
  "OSINT",
  "Python Scripting",
  "Digital Forensics",
  "Network Security",
  "Incident Response",
  "Active Directory",
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

/* NAVBAR */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      width: "100%",
      zIndex: 100,
      background: scrolled ? "rgba(5,5,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(15px)" : "none",
      padding: "0 2rem",
    }}>
      <div style={{
        maxWidth: 1100,
        margin: "auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: 64
      }}>
        <h2 style={{ color: "#22d3ee", fontFamily: "monospace" }}>
          ABDELHAKIM BOSS
        </h2>

        <div className="nav-links" style={{ display: "flex", gap: 25 }}>
          {NAV_LINKS.map(n => (
            <button key={n} onClick={() => scrollTo(n)}
              style={{
                background: "none",
                border: "none",
                color: "#fff",
                cursor: "pointer"
              }}>
              {n}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* HERO */
function Hero() {
  return (
    <section id="home" style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      background: "#05050f"
    }}>
      <div>
        <h1 style={{ fontSize: "3rem", color: "#fff" }}>
          ABDELHAKIM FARAH BOSS
        </h1>

        <p style={{ color: "#22d3ee", marginTop: 10 }}>
          Cybersecurity Engineer & AI Security Enthusiast
        </p>

        <div style={{ marginTop: 25, display: "flex", gap: 15, justifyContent: "center" }}>
          <a href="#projects" style={{ color: "#22d3ee" }}>View Work</a>
          <a href="#contact" style={{ color: "#fff" }}>Contact</a>
          <a href="/cv.pdf" download style={{
            background: "#22d3ee",
            padding: "8px 15px",
            color: "#000",
            borderRadius: 6,
            textDecoration: "none"
          }}>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}

/* ABOUT */
function About() {
  const [ref, visible] = useInView();

  return (
    <section id="about" ref={ref} style={{ padding: 80, color: "#fff" }}>
      <h2 style={{ color: "#22d3ee" }}>About Me</h2>
      <p>
        Cybersecurity engineer focused on penetration testing, digital forensics,
        and AI security automation. Passionate about defending systems and analyzing threats.
      </p>
    </section>
  );
}

/* SKILLS */
function Skills() {
  return (
    <section id="skills" style={{ padding: 80 }}>
      <h2 style={{ color: "#22d3ee", textAlign: "center" }}>Skills</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
        gap: 15,
        marginTop: 30
      }}>
        {SKILLS.map(s => (
          <div key={s} style={{
            background: "#111",
            padding: 15,
            color: "#fff",
            border: "1px solid #22d3ee",
            textAlign: "center"
          }}>
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}

/* PROJECTS */
function Projects() {
  const projects = [
    {
      title: "AI Security Analyzer",
      desc: "AI-powered tool for detecting vulnerabilities in systems."
    },
    {
      title: "Network PenTest Lab",
      desc: "Kali Linux based penetration testing environment."
    }
  ];

  return (
    <section id="projects" style={{ padding: 80, color: "#fff" }}>
      <h2 style={{ color: "#22d3ee", textAlign: "center" }}>Projects</h2>

      {projects.map(p => (
        <div key={p.title} style={{
          marginTop: 20,
          padding: 20,
          border: "1px solid #22d3ee"
        }}>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
        </div>
      ))}
    </section>
  );
}

/* CONTACT */
function Contact() {
  return (
    <section id="contact" style={{ padding: 80, color: "#fff" }}>
      <h2 style={{ color: "#22d3ee" }}>Contact</h2>

      <p>Email: abdelhakim@example.com</p>
      <p>GitHub: github.com/bossparis1001-lab</p>
    </section>
  );
}

/* APP */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
