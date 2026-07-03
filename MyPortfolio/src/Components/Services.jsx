import React from "react";
import { motion } from "framer-motion";
import {
  Globe, Code2, Palette, Smartphone, Zap,
  ArrowUpRight, CheckCircle2,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "End-to-end full-stack web applications built with modern frameworks, clean architecture, and optimal performance.",
    features: ["React & Next.js", "Node.js & Express", "REST API Design"],
    accent: "#531F8F",
    gradient: "from-purple-600/15 to-purple-900/5",
    border: "border-red-600/20 hover:border-red-500/50",
    glow: "rgba(220,38,38,0.15)",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Pixel-perfect, high-performance UIs with buttery smooth interactions and meticulous attention to detail.",
    features: ["React.js / TypeScript", "Framer Motion", "Tailwind CSS"],
    accent: "#7c3aed",
    gradient: "from-violet-600/15 to-violet-900/5",
    border: "border-violet-600/20 hover:border-violet-500/50",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centric design systems and interfaces that balance beauty with usability and accessibility.",
    features: ["Design Systems", "Figma Prototyping", "WCAG Compliance"],
    accent: "#06b6d4",
    gradient: "from-cyan-600/15 to-cyan-900/5",
    border: "border-cyan-600/20 hover:border-cyan-500/50",
    glow: "rgba(6,182,212,0.15)",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Mobile-first, fluid layouts that deliver a flawless experience across all screen sizes and devices.",
    features: ["Mobile-first CSS", "Cross-browser", "Performance Tuned"],
    accent: "#10b981",
    gradient: "from-emerald-600/15 to-emerald-900/5",
    border: "border-emerald-600/20 hover:border-emerald-500/50",
    glow: "rgba(16,185,129,0.15)",
  },
  {
    icon: Zap,
    title: "API Integration",
    desc: "Seamless third-party integrations, RESTful API connections, and real-time data consumption.",
    features: ["REST & GraphQL", "Firebase / MongoDB", "Real-time Updates"],
    accent: "#f59e0b",
    gradient: "from-amber-600/15 to-amber-900/5",
    border: "border-amber-600/20 hover:border-amber-500/50",
    glow: "rgba(245,158,11,0.15)",
  },
];

export default function Services() {
  return (
    <section className="relative bg-[#050508] py-28 px-6 overflow-hidden">
      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />

      {/* Glows */}
      <div className="absolute top-0 left-1/3 w-[800px] h-[400px] bg-red-600/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-violet-600/4 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="section-eyebrow block mb-3">What I offer</span>
          <h2 className="section-title text-6xl md:text-8xl text-white">
            My <span className="gradient-text">Services</span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mt-4" />
          <p className="mt-6 text-zinc-500 max-w-xl mx-auto text-base leading-relaxed">
            Specialized services designed to bring your digital vision to life with precision, speed, and creativity.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className={`relative group glass rounded-3xl p-7 border ${svc.border} transition-all duration-400 cursor-default overflow-hidden`}
              >
                {/* Gradient bg fill */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${svc.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Inner glow */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10"
                  style={{ background: svc.glow }}
                />

                {/* Icon */}
                <div className="relative z-10 mb-5">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${svc.accent}15`,
                      boxShadow: `0 0 24px ${svc.accent}25`,
                      border: `1px solid ${svc.accent}25`,
                    }}
                  >
                    <Icon size={24} style={{ color: svc.accent }} />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-white transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-5 group-hover:text-zinc-400 transition-colors">
                    {svc.desc}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors">
                        <CheckCircle2 size={13} style={{ color: svc.accent }} className="shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover arrow */}
                <div className="relative z-10 mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">
                    Learn more
                  </span>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${svc.accent}15` }}
                  >
                    <ArrowUpRight
                      size={15}
                      style={{ color: svc.accent }}
                      className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                    />
                  </div>
                </div>

                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                  style={{ background: svc.accent, transform: "translate(30%, -30%)" }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
