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
    border: "hover:border-purple-500/50",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Pixel-perfect, high-performance UIs with buttery smooth interactions and meticulous attention to detail.",
    features: ["React.js / TypeScript", "Framer Motion", "Tailwind CSS"],
    accent: "#7c3aed",
    border: "hover:border-purple-500/50",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centric design systems and interfaces that balance beauty with usability and accessibility.",
    features: ["Design Systems", "Figma Prototyping", "WCAG Compliance"],
    accent: "#8b5cf6",
    border: "hover:border-purple-500/50",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Mobile-first, fluid layouts that deliver a flawless experience across all screen sizes and devices.",
    features: ["Mobile-first CSS", "Cross-browser", "Performance Tuned"],
    accent: "#a78bfa",
    border: "hover:border-purple-500/50",
  },
  {
    icon: Zap,
    title: "API Integration",
    desc: "Seamless third-party integrations, RESTful API connections, and real-time data consumption.",
    features: ["REST & GraphQL", "Firebase / MongoDB", "Real-time Updates"],
    accent: "#c084fc",
    border: "hover:border-purple-500/50",
  },
];

export default function Services() {
  return (
    <section className="relative py-28 px-6 overflow-hidden" style={{ background: "#030308" }}>
      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />

      {/* Glows */}
      <div className="absolute top-0 left-1/3 w-[800px] h-[400px] rounded-full blur-[160px] pointer-events-none" style={{ background: "rgba(83,31,143,0.08)" }} />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full blur-[130px] pointer-events-none" style={{ background: "rgba(139,92,246,0.06)" }} />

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
          <div className="h-px w-24 mx-auto mt-4" style={{ background: "linear-gradient(to right, transparent, #531F8F, transparent)" }} />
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
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${svc.accent}15, transparent)` }} />

                {/* Inner glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10"
                  style={{ background: `${svc.accent}20` }} />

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
