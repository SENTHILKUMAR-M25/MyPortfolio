import React, { useState, useEffect, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import OrbitBackground from "./OrbitBackground";

import axios from "axios";
import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  ChevronRight,
  ArrowUpRight,
  Code2,
} from "lucide-react";

const BASE = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

const techStack = ["React", "Node.js", "TypeScript", "MongoDB", "Tailwind"];

/* ===================================================
   TYPEWRITER
=================================================== */
const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "React Architect",
  "UI/UX Enthusiast",
];

function Typewriter() {
  const [idx, setIdx]       = useState(0);
  const [sub, setSub]       = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    const word = roles[idx];
    if (sub === word.length + 1 && !reverse) {
      const t = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(t);
    }
    if (sub === 0 && reverse) {
      setReverse(false);
      setIdx((p) => (p + 1) % roles.length);
      return;
    }
    const t = setTimeout(
      () => setSub((p) => p + (reverse ? -1 : 1)),
      reverse ? 28 : 70
    );
    return () => clearTimeout(t);
  }, [sub, reverse, idx]);

  return (
    <span className="relative inline-flex items-center">
      <span className="gradient-text font-black">
        {roles[idx].substring(0, sub)}
      </span>
      <span className="typing-cursor" />
    </span>
  );
}

/* ===================================================
   MAIN HERO
=================================================== */
export default function PortfolioHero() {
  const [projectCount, setProjectCount] = useState(0);
  const mouseX = useSpring(0, { stiffness: 50, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 25 });

  useEffect(() => {
    axios.get(`${BASE}/api/projects`).then((r) => setProjectCount(r.data.length)).catch(() => {});
  }, []);

  const handleMouse = (e) => {
    mouseX.set(e.clientX / window.innerWidth  - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section onMouseMove={handleMouse} className="hero overflow-hidden" style={{ perspective: "1500px" }}>
      {/* ── Orbit solar system background ── */}
      <OrbitBackground mouseX={mouseX} mouseY={mouseY} />

      <div className="hero-inner relative h-full">
        <div className="hero-grid h-full">
          {/* Left — copy */}
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="hero-badge">
                <span className="hero-badge-dot" />
                Available for freelance & full-time
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="hero-greeting"
            >
              Hi, I&apos;m <strong>Senthil Kumar M</strong>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="hero-headline"
            >
              Building{" "}
              <span className="glow-text-purple gradient-text">Digital</span>
              <br />
              Experiences
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="hero-typewriter"
            >
              <Typewriter />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.65 }}
              className="hero-bio"
            >
              Software engineer crafting{" "}
              <strong>high-performance, scalable web apps</strong> with modern
              React, Node.js, and clean UI — from idea to production.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.6 }}
              className="hero-tech"
            >
              {techStack.map((tech) => (
                <span key={tech} className="hero-tech-pill">
                  {tech}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.6 }}
              className="hero-ctas"
            >
              <Link to="/project" className="btn-primary group">
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <ChevronRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
              <Link to="/hireme" className="btn-secondary group">
                <span className="relative z-10 flex items-center gap-2">
                  <Code2 size={16} />
                  Hire Me
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="hero-stats"
            >
              {[
  { value: "1+", label: "Years Exp" },
  { value: `${projectCount}+`, label: "Projects" },
  { value: "MERN", label: "Stack" },
].map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <span className="hero-stat-value">
                    {stat.value.endsWith("+") ? (
                      <>
                        {stat.value.slice(0, -1)}
                        <span>+</span>
                      </>
                    ) : (
                      stat.value
                    )}
                  </span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.68, duration: 0.6 }}
              className="hero-socials"
            >
              {[
                {
                  icon: Github,
                  href: "https://github.com/SENTHILKUMAR-M25",
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/senthil-kumar-m-04048a2b0/",
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: "mailto:senthil.kumar.m25@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="social-icon"
                >
                  <Icon size={18} />
                </a>
              ))}
             
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}