import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import ExperienceEducation from "./Education";
import resume from "../assets/Resume.pdf";
import {
  Download,
  MapPin,
  Briefcase,
  Zap,
  Play,
  Pause,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const PRIMARY = "#5F20C9";
const PRIMARY_DIM = "rgba(95,32,201,0.15)";
const PRIMARY_BORDER = "rgba(95,32,201,0.3)";

/* ── Counter */
function Counter({ target, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const val = useMotionValue(0);
  const spring = useSpring(val, { stiffness: 50, damping: 15 });
  const displayRef = useRef(null);
  useEffect(() => { if (inView) val.set(target); }, [inView, target, val]);
  useEffect(() => spring.on("change", (v) => {
    if (displayRef.current) displayRef.current.textContent = Math.round(v) + suffix;
  }), [spring, suffix]);
  return <span ref={ref}><span ref={displayRef} className="text-5xl font-black text-white">0{suffix}</span></span>;
}

/* ── Stat Card */
function StatCard({ value, suffix, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 180 }}
      className="relative rounded-2xl p-6 overflow-hidden group cursor-default"
      style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${PRIMARY_BORDER}` }}
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${PRIMARY_DIM}, transparent)` }}
      />
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
        style={{ background: `linear-gradient(to right, ${PRIMARY}, transparent)` }}
      />
      <Counter target={value} suffix={suffix} />
      <p className="text-[10px] text-zinc-500 font-mono font-bold uppercase tracking-[0.25em] mt-2 group-hover:text-purple-400 transition-colors">
        {label}
      </p>
    </motion.div>
  );
}

/* ── Tech Tag */
function TechTag({ name, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -3, scale: 1.06 }}
      viewport={{ once: true }}
      transition={{ delay, type: "spring", stiffness: 300, damping: 20 }}
      className="px-4 py-2 rounded-xl text-xs font-bold cursor-default select-none transition-colors"
      style={{
        background: PRIMARY_DIM,
        border: `1px solid ${PRIMARY_BORDER}`,
        color: "#a78bfa",
      }}
    >
      {name}
    </motion.span>
  );
}

/* ── Sound Wave */
function SoundWave() {
  return (
    <div className="flex items-end gap-[3px] h-5">
      {[0.5, 0.9, 1.2, 0.7, 1.1, 0.6, 1.0].map((h, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full"
          style={{ background: PRIMARY }}
          animate={{ height: [`${h * 5}px`, `${h * 18}px`, `${h * 5}px`], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.7 + i * 0.05, repeat: Infinity, delay: i * 0.07, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

const techStack = [
  "React.js", "Next.js", "TypeScript", "Tailwind CSS",
  "Node.js", "Express.js", "MongoDB", "Framer Motion",
  "Firebase", "Redux Toolkit", "REST APIs", "Git & GitHub",
];

const BIO_TEXT = `I'm a passionate Frontend Developer and UI UX Enthusiast obsessed with building high performance design centric web systems. Specializing in the React ecosystem, I architect low latency interactions and scalable frontends. Currently working at Yaaraa Technologies as a UI Developer and Product Designer.`;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function About() {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const utterRef = useRef(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const togglePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      const u = new SpeechSynthesisUtterance(BIO_TEXT);
      u.rate = 0.95; u.pitch = 1; u.volume = 1;
      const voices = window.speechSynthesis.getVoices();
      u.voice = voices.find(v => v.lang.startsWith("en") && v.name.includes("Google"))
             || voices.find(v => v.lang.startsWith("en")) || voices[0];
      u.onend = () => setIsPlaying(false);
      u.onerror = () => setIsPlaying(false);
      utterRef.current = u;
      window.speechSynthesis.speak(u);
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative w-full bg-black overflow-hidden text-white">

      {/* ── Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[160px]"
          style={{ background: "rgba(95,32,201,0.12)" }} />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{ background: "rgba(95,32,201,0.07)" }} />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(${PRIMARY} 1px, transparent 1px), linear-gradient(90deg, ${PRIMARY} 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }} />
      </div>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <div className="relative z-10 pt-32 pb-20">
        <div className="w-full max-w-5xl mx-auto px-10 sm:px-16 lg:px-20 flex flex-col items-center text-center">

          {/* Eyebrow */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-8">
            <div className="h-px w-16" style={{ background: PRIMARY }} />
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.35em]"
              style={{ color: PRIMARY }}>
              Get to know me
            </span>
            <div className="h-px w-16" style={{ background: PRIMARY }} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            {...fadeUp(0.1)}
            className="font-black leading-none tracking-tighter mb-6"
            style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)", fontFamily: "'Outfit', sans-serif" }}
          >
            About{" "}
            <span
              className="relative inline-block"
              style={{
                background: `linear-gradient(135deg, ${PRIMARY}, #9b59f5, #c084fc)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Me
              {/* underline accent */}
              <motion.span
                className="absolute -bottom-2 left-0 h-[4px] rounded-full"
                style={{ background: `linear-gradient(to right, ${PRIMARY}, transparent)` }}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </motion.h2>

          {/* Lead */}
          <motion.p {...fadeUp(0.2)} className="text-lg text-zinc-400 leading-relaxed max-w-2xl mb-12">
            A{" "}
            <span className="text-white font-semibold">Frontend Developer & UI/UX Enthusiast</span>{" "}
            crafting high-performance, design-centric digital experiences with{" "}
            <span className="font-semibold" style={{ color: "#a78bfa" }}>
              React & modern web technologies
            </span>.
          </motion.p>

          {/* Pills */}
          <motion.div {...fadeUp(0.3)} className="flex items-center justify-center gap-3 flex-wrap">

            {/* Listen Bio */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={togglePlay}
              className="relative flex items-center gap-2.5 px-6 py-3 rounded-full font-mono font-bold text-xs tracking-widest uppercase overflow-hidden transition-all duration-300"
              style={{
                background: isPlaying ? PRIMARY_DIM : "rgba(255,255,255,0.04)",
                border: `1px solid ${isPlaying ? PRIMARY : "rgba(255,255,255,0.1)"}`,
                color: isPlaying ? "#a78bfa" : "#d4d4d8",
                boxShadow: isPlaying ? `0 0 24px rgba(95,32,201,0.25)` : "none",
              }}
            >
              {isPlaying && (
                <motion.div className="absolute inset-0 rounded-full"
                  style={{ background: `radial-gradient(circle, ${PRIMARY_DIM}, transparent)` }}
                  animate={{ opacity: [0.4, 0.9, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }} />
              )}
              <span className="relative z-10 flex items-center">
                {isPlaying && <span className="absolute -inset-1 rounded-full animate-ping opacity-30" style={{ background: PRIMARY }} />}
                {isPlaying
                  ? <Pause size={13} fill="currentColor" className="relative z-10" />
                  : <Play size={13} fill="currentColor" className="relative z-10" />}
              </span>
              <span className="relative z-10">{isPlaying ? "Stop" : "Listen Bio"}</span>
            </motion.button>

            <AnimatePresence>
              {isPlaying && (
                <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                  <SoundWave />
                </motion.div>
              )}
            </AnimatePresence>

            {[
              { icon: MapPin,    text: "India, Remote",         color: "#a78bfa" },
              { icon: Briefcase, text: "Yaaraa Technologies",   color: "#c084fc" },
              { icon: Zap,       text: "Open to Opportunities", color: "#4ade80", pulse: true },
            ].map(({ icon: Icon, text, color, pulse }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm text-zinc-400"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <Icon size={12} className={pulse ? "animate-pulse" : ""} style={{ color }} />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          DIVIDER
      ══════════════════════════════════════ */}
      <div className="w-full max-w-6xl mx-auto px-10 sm:px-16 lg:px-20">
        <div className="h-px w-full" style={{ background: `linear-gradient(to right, transparent, ${PRIMARY_BORDER}, transparent)` }} />
      </div>

      {/* ══════════════════════════════════════
          MAIN GRID
      ══════════════════════════════════════ */}
      <div className="relative z-10 py-24">
        <div className="w-full max-w-6xl mx-auto px-10 sm:px-16 lg:px-20 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-20 items-start">

          {/* ── LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-12"
          >
            {/* Bio */}
            <div className="space-y-6">
              {[
                <>I'm a passionate <span className="text-white font-semibold">Frontend Developer & UI/UX Enthusiast</span> obsessed with building high-performance, design-centric web systems. I engineer seamless digital experiences that blend aesthetics with functionality.</>,
                <>Specializing in the <span className="font-semibold" style={{ color: "#a78bfa" }}>React ecosystem</span>, I architect low-latency interactions and scalable frontends. I don't just build apps — I craft the digital core of modern user experiences with pixel-perfect precision.</>,
                <>Currently working at <span className="text-white font-semibold">Yaaraa Technologies</span> as a UI Developer & Product Designer, driving motion-driven interfaces and modular design architecture.</>,
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className={`text-lg leading-[1.9] ${isPlaying ? "text-zinc-100" : "text-zinc-400"} transition-colors duration-500`}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Tech Stack */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Code2 size={14} style={{ color: PRIMARY }} />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.3em]" style={{ color: PRIMARY }}>
                  Tech Stack
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {techStack.map((t, i) => <TechTag key={t} name={t} delay={i * 0.04} />)}
              </div>
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="pt-8 border-t"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <p className="text-[9px] text-zinc-600 uppercase font-mono tracking-[0.45em] mb-3">Signature</p>
              <span
                style={{
                  fontFamily: "'Dancing Script', 'Brush Script MT', cursive",
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  background: `linear-gradient(135deg, ${PRIMARY}, #9b59f5, #c084fc)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 20px rgba(95,32,201,0.4))",
                  lineHeight: 1.2,
                  display: "block",
                }}
              >
                Senthil Kumar
              </span>
              <span className="text-[9px] text-zinc-600 uppercase font-mono tracking-[0.4em] mt-2 block">
                Lead Frontend Engineer
              </span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:sticky lg:top-28"
          >
            {/* Profile Card */}
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="relative group rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(160deg, rgba(95,32,201,0.08), rgba(0,0,0,0.6))",
                border: `1px solid ${PRIMARY_BORDER}`,
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Hover glow border */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ boxShadow: `inset 0 0 40px rgba(95,32,201,0.15), 0 0 40px rgba(95,32,201,0.1)` }}
              />

              {/* Top accent bar */}
              <div className="h-[3px]" style={{ background: `linear-gradient(to right, ${PRIMARY}, #9b59f5, transparent)` }} />

              <div className="p-8">
                {/* Status */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="relative w-2.5 h-2.5">
                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-60" />
                    <div className="relative bg-green-400 rounded-full w-full h-full" />
                  </div>
                  <span className="text-[11px] text-green-400 font-mono font-bold uppercase tracking-[0.25em]">
                    Open to Opportunities
                  </span>
                </div>

                {/* Info rows */}
                <div className="space-y-0 mb-8">
                  {[
                    { label: "Location",     value: "India, Remote"       },
                    { label: "Role",         value: "Frontend Developer"  },
                    { label: "Experience",   value: "1+ Year"             },
                    { label: "Availability", value: "Active for Projects" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      className="flex items-center justify-between py-3.5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <span className="text-[10px] font-mono font-bold text-zinc-600 uppercase tracking-[0.2em]">
                        {item.label}
                      </span>
                      <span className="text-sm font-semibold text-white">{item.value}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Resume button */}
                <motion.a
                  href={resume}
                  download="Senthil_Kumar_Resume.pdf"
                  whileHover={{ scale: 1.03, boxShadow: `0 12px 40px rgba(95,32,201,0.5)` }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-bold text-sm tracking-wide transition-all"
                  style={{
                    background: `linear-gradient(135deg, ${PRIMARY}, #4a18a0)`,
                    boxShadow: `0 4px 24px rgba(95,32,201,0.35)`,
                  }}
                >
                  <Download size={16} />
                  Download Resume
                  <ArrowUpRight size={14} className="opacity-70" />
                </motion.a>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard value={1}  suffix="+" label="Years Exp"      delay={0.05} />
              <StatCard value={10} suffix="+" label="Projects Built" delay={0.10} />
              <StatCard value={5}  suffix="+" label="Tech Mastered"  delay={0.15} />
              <StatCard value={2}  suffix=""  label="Active Roles"   delay={0.20} />
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Bottom divider */}
      <div className="w-full max-w-6xl mx-auto px-10 sm:px-16 lg:px-20">
        <div className="h-px w-full" style={{ background: `linear-gradient(to right, transparent, ${PRIMARY_BORDER}, transparent)` }} />
      </div>

      <ExperienceEducation />
    </section>
  );
}
