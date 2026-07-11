import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiHtml5, SiCss3, SiJavascript, SiReact, SiNodedotjs,
  SiExpress, SiMongodb, SiMysql, SiFirebase,
  SiTailwindcss, SiGithub, SiTypescript, SiNextdotjs, SiRedux,
} from "react-icons/si";
import { FaGitAlt } from "react-icons/fa";

/* =============================================
   DATA
============================================= */
const categories = {
  Frontend: [
    { name: "HTML5",       icon: SiHtml5,       color: "#e34f26", level: 96 },
    { name: "CSS3",        icon: SiCss3,        color: "#1572b6", level: 94 },
    { name: "JavaScript",  icon: SiJavascript,  color: "#f7df1e", level: 92 },
    { name: "React.js",    icon: SiReact,       color: "#61dafb", level: 95 },
    { name: "TypeScript",  icon: SiTypescript,  color: "#3178c6", level: 85 },
    { name: "Next.js",     icon: SiNextdotjs,   color: "#ffffff", level: 78 },
    { name: "Tailwind CSS",icon: SiTailwindcss, color: "#06b6d4", level: 98 },
    { name: "Redux",       icon: SiRedux,       color: "#764abc", level: 82 },
  ],
  Backend: [
    { name: "Node.js",    icon: SiNodedotjs, color: "#339933", level: 82 },
    { name: "Express.js", icon: SiExpress,   color: "#ffffff", level: 80 },
  ],
  Database: [
    { name: "MongoDB",  icon: SiMongodb,  color: "#47a248", level: 78 },
    { name: "MySQL",    icon: SiMysql,    color: "#4479a1", level: 72 },
    { name: "Firebase", icon: SiFirebase, color: "#ffca28", level: 76 },
  ],
  Tools: [
    { name: "GitHub", icon: SiGithub, color: "#ffffff", level: 92 },
    { name: "Git",    icon: FaGitAlt, color: "#f05032", level: 90 },
  ],
};

const tabList = Object.keys(categories);

/* =============================================
   SKILL CARD (with tilt)
============================================= */
function SkillCard({ skill, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const x  = ((e.clientY - cy) / (rect.height / 2)) * 10;
    const y  = -((e.clientX - cx) / (rect.width  / 2)) * 10;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease",
      }}
      className="relative group glass rounded-2xl p-5 hover:border-white/15 cursor-default"
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
        style={{ background: `${skill.color}18` }}
      />

      {/* Top row */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
          style={{ background: `${skill.color}15`, boxShadow: `0 0 20px ${skill.color}25` }}
        >
          <Icon style={{ color: skill.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm truncate">{skill.name}</p>
          <p className="text-zinc-500 text-[11px] font-mono">{skill.level}%</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-zinc-800/80 rounded-full overflow-hidden h-1.25">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${skill.color}aa, ${skill.color})`,
            boxShadow: `0 0 12px ${skill.color}60`,
          }}
        >
          {/* Spark tip */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full blur-sm"
            style={{ background: skill.color }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* =============================================
   MAIN SKILLS SECTION
============================================= */
export default function FrontendSkills() {
  const [activeTab, setActiveTab] = useState("Frontend");
  const currentSkills = categories[activeTab];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: "#030308" }}>
      {/* Grid bg */}
      <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />

      {/* Glows */}
      <div className="absolute top-1/2 right-0 w-125 h-125 rounded-full blur-[140px] pointer-events-none" style={{ background: "rgba(83,31,143,0.08)" }} />
      <div className="absolute bottom-0 left-0 w-100 h-100 rounded-full blur-[120px] pointer-events-none" style={{ background: "rgba(139,92,246,0.06)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="section-eyebrow block mb-3" style={{ color: "#8b5cf6" }}>My Arsenal</span>
            <h2 className="section-title text-5xl md:text-7xl text-white">
              Tech <span className="gradient-text">Stack</span>
            </h2>
            <div className="h-px w-20 mt-4" style={{ background: "linear-gradient(to right, #531F8F, transparent)" }} />
          </div>

          <p className="max-w-xs text-sm text-zinc-500 leading-relaxed pl-4"
            style={{ borderLeft: "2px solid rgba(83,31,143,0.3)" }}>
            Engineered for speed. Developed for impact. A high-performance stack for modern web.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabList.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 ${
                activeTab === tab
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="skill-tab-bg"
                  className="absolute inset-0 rounded-xl shadow-[0_0_20px_rgba(83,31,143,0.25)]"
                  style={{ background: "linear-gradient(to right, rgba(83,31,143,0.8), rgba(106,47,184,0.8))" }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
              <span className={`relative z-10 ml-1.5 text-[10px] font-mono opacity-60 ${
                activeTab === tab ? "text-red-200" : "text-zinc-600"
              }`}>
                ({categories[tab].length})
              </span>
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4"
          >
            {currentSkills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex items-center gap-3"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.4em]">Always learning</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}