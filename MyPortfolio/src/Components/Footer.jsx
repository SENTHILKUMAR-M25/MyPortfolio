import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Github, Mail, ArrowUp, Code2, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo1.png";

const navLinks = [
  { label: "Home",     path: "/"        },
  { label: "About",    path: "/about"   },
  { label: "Projects", path: "/project" },
  { label: "Contact",  path: "/contact" },
  { label: "Hire Me",  path: "/hireme"  },
];

  const socials = [
    { icon: Github,   href: "https://github.com/SENTHILKUMAR-M25",                      label: "GitHub",   color: "#a78bfa" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/senthil-kumar-m-04048a2b0/",   label: "LinkedIn", color: "#8b5cf6" },
    { icon: Mail,     href: "mailto:senthilkumar393946@mail.com",                         label: "Email",    color: "#531F8F" },
  ];

export default function Footer() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    const handleScroll = () => setAtTop(window.scrollY < 200);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => { clearInterval(timer); window.removeEventListener("scroll", handleScroll); };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative w-full pt-16 pb-8 px-6 overflow-hidden" style={{ background: "#030308", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      {/* Grid bg */}
      <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />

      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full blur-[140px] translate-x-1/4 translate-y-1/4 pointer-events-none" style={{ background: "rgba(83,31,143,0.06)" }} />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.05]">

          {/* Brand */}
          <div className="md:col-span-5 space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl blur-md group-hover:opacity-60 transition-all duration-300" style={{ background: "rgba(83,31,143,0.25)" }} />
                <img src={logo} alt="SK" className="relative h-9 w-auto object-contain" />
              </div>
              <div>
                <span className="text-lg font-black tracking-widest text-white uppercase">
                  SK<span className="text-purple-500">.</span>DEV
                </span>
                <br />
                <span className="text-[9px] text-zinc-600 font-mono tracking-[0.4em] uppercase">
                  Portfolio 2024
                </span>
              </div>
            </Link>

            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
              Building high-performance digital experiences with precision, creativity, and modern web technologies.
            </p>

            {/* Live status */}
            <div className="flex flex-wrap gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] font-black" style={{ color: "#8b5cf6" }}>
                  System_Clock
                </span>
                <span className="text-white font-mono text-sm font-bold">{time}</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] font-black" style={{ color: "#8b5cf6" }}>
                  Status
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 font-mono text-sm font-bold">Available</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-2.5">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="social-icon"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.5em] font-black pl-3" style={{ borderLeft: "2px solid #531F8F" }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="flex items-center gap-2 text-zinc-400 hover:text-red-400 text-xs font-semibold uppercase tracking-widest transition-all duration-300 group"
                  >
                    <span className="w-0 group-hover:w-4 transition-all duration-300 overflow-hidden text-purple-600 text-sm font-black">
                      /
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact quick */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.5em] font-black pl-3" style={{ borderLeft: "2px solid #531F8F" }}>
              Get In Touch
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:senthilkumar393946@mail.com"
                className="flex items-center gap-3 group"
              >
                <Mail size={14} style={{ color: "#8b5cf6" }} className="shrink-0" />
                <span className="text-zinc-400 hover:text-white text-xs transition-colors group-hover:text-white">
                  senthilkumar393946@mail.com
                </span>
              </a>
              <a
                href="tel:+918925393946"
                className="flex items-center gap-3 group"
              >
                <Code2 size={14} style={{ color: "#8b5cf6" }} className="shrink-0" />
                <span className="text-zinc-400 hover:text-white text-xs transition-colors group-hover:text-white">
                  +91 8925393946
                </span>
              </a>
            </div>

            {/* Hire now CTA */}
            <Link
              to="/hireme"
              className="inline-flex items-center gap-2 mt-2 px-5 py-3 rounded-xl text-white font-bold text-xs transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #531F8F, #6a2fb8)",
                boxShadow: "0 0 20px rgba(83,31,143,0.3)",
              }}
            >
              <Heart size={12} />
              Hire Me
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-zinc-600 text-xs font-mono">
            © {new Date().getFullYear()}{" "}
            <span className="text-zinc-400 font-bold">Senthil Kumar M</span>
            {" "}— All rights reserved.
          </p>
          <p className="text-zinc-700 text-xs font-mono flex items-center gap-1.5">
            Built with <Heart size={10} className="text-purple-600" fill="#531F8F" /> using React & Three.js
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <AnimatePresence>
        {!atTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl flex items-center justify-center text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #531F8F, #6a2fb8)",
              boxShadow: "0 0 20px rgba(83,31,143,0.4)",
            }}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}