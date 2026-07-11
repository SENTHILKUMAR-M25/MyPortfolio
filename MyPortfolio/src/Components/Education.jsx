import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  CalendarDays,
  Building2,
  Sparkles,
} from "lucide-react";

const data = {
  experience: [
    {
      year: "2025 — Present",
      title: "UI Developer",
      company: "Yaaraa Technologies",
      type: "Full-time",
      desc: "Building scalable React applications, modern design systems and high-performance frontend architectures for SaaS platforms.",
    },
    {
      year: "2025 — Present",
      title: "Product Designer",
      company: "Yaaraa Technologies",
      type: "Full-time",
      desc: "Creating intuitive user experiences, accessibility-first interfaces and enterprise-grade design systems.",
    },
  ],

  education: [
    {
      year: "2021 — 2025",
      title: "B.Tech Information Technology",
      company: "Sethu Institute of Technology",
      type: "Degree",
      desc: "Focused on software engineering, algorithms, web technologies and modern application development.",
    },
    {
      year: "2018 — 2021",
      title: "Diploma Electrical & Electronics Engineering",
      company: "Sri Sowdambika Polytechnic College",
      type: "Diploma",
      desc: "Strong foundation in electrical systems, electronics and industrial automation.",
    },
    {
      year: "2017 — 2018",
      title: "Higher Secondary Education",
      company: "Government Higher Secondary School",
      type: "HSC",
      desc: "Mathematics and Science stream with strong analytical and problem-solving foundation.",
    },
  ],
};

function TimelineItem({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="relative pl-12 pb-10 last:pb-0 group"
    >
      {/* Timeline line */}
      <div className="absolute left-[7px] top-5 bottom-0 w-px bg-gradient-to-b from-purple-500/60 via-purple-700/30 to-transparent" />

      {/* Timeline node */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.12 + 0.2, type: "spring", stiffness: 300 }}
        className="absolute left-0 top-3 w-[15px] h-[15px] rounded-full bg-purple-500 border-[3px] border-[#050508] shadow-[0_0_16px_rgba(168,85,247,0.7)]"
      />

      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-6 md:p-8"
      >
        {/* Hover glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/[0.07] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Top meta row */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-purple-400 font-semibold uppercase tracking-wider">
            <CalendarDays size={12} />
            {item.year}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-bold uppercase tracking-widest">
            {item.type}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-snug">
          {item.title}
        </h3>

        <div className="inline-flex items-center gap-1.5 text-purple-400/80 text-sm mb-4">
          <Building2 size={13} />
          <span className="font-medium">{item.company}</span>
        </div>

        <p className="text-zinc-400 text-sm leading-relaxed">
          {item.desc}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function EnhancedCV() {
  const [activeTab, setActiveTab] = useState("experience");

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: "#030308" }}>
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/8 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 mb-5">
            <Sparkles className="text-purple-400" size={14} />
            <span className="uppercase tracking-[0.3em] text-[11px] text-purple-400 font-bold">
              Career Journey
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-500 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>

          <p className="text-zinc-500 mt-5 max-w-xl mx-auto text-base leading-relaxed">
            Professional growth, academic achievements and technical journey.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.03]">
            {[
              { key: "experience", label: "Experience", icon: Briefcase },
              { key: "education",  label: "Education",  icon: GraduationCap },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`relative px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${
                  activeTab === key ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {activeTab === key && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-700 to-purple-500 shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon size={15} />
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="max-w-3xl mx-auto"
          >
            {data[activeTab].map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}