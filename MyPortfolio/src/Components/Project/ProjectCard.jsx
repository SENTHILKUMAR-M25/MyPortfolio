import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight, ExternalLink, Github,
  Code2, Globe, Layers, Sparkles,
  ChevronRight, Eye,
} from "lucide-react";
import axios from "axios";
import localProjects from "./Projectdata";

/* ── Constants ────────────────────────────────────────────────────────── */
const BASE_URL = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";
/* ── Helpers ──────────────────────────────────────────────────────────── */
function resolveImage(img) {
  if (!img) return null;
  if (typeof img === "object" && img?.default) img = img.default;
  if (typeof img === "object" && img?.src) img = img.src;
  if (typeof img !== "string") return null;

  if (img.startsWith("http")) return img;
  if (img.startsWith("/uploads")) return img;
  return img;
}

function getImageUrl(img) {
  return resolveImage(img);
}

function hasValidImages(projects) {
  return Array.isArray(projects) && projects.some(p => p.image);
}

function getTechTags(project) {
  if (!project.techStack) return [];
  return Object.values(project.techStack).flat().slice(0, 5);
}

function getShortCategory(cat = "") {
  return cat.split(/[/,(]/)[0].trim() || "Project";
}

/* ── Framer Motion Variants ──────────────────────────────────────────── */
const cardReveal = {
  hidden: { opacity: 0, y: 80, rotateX: 8, scale: 0.94 },
  visible: (i) => ({
    opacity: 1, y: 0, rotateX: 0, scale: 1,
    transition: {
      duration: 0.8,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/* ── 3D Tilt Card ─────────────────────────────────────────────────────── */
function TiltCard({ children, className = "", style = {} }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -12, y: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        perspective: "1200px",
        ...style,
      }}
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.8 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        {children}
        {/* Gradient border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: "linear-gradient(135deg, rgba(139,92,246,0.4), rgba(83,31,143,0.2), transparent 60%)",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
        />
      </motion.div>
    </div>
  );
}

/* ── Glass Project Card ────────────────────────────────────────────────── */
function GlassCard({ project, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const tags = getTechTags(project);
  const imgSrc = getImageUrl(project.image);
  const cat = getShortCategory(project.category);
  const cardRef = useRef(null);

  // Parallax scroll effect per card
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -3]);
  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.92, 1, 1, 0.95]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.5]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        y: cardY,
        rotateX: cardRotate,
        scale: cardScale,
        opacity: cardOpacity,
        perspective: "1200px",
      }}
      className="relative"
    >
      <TiltCard>
        <motion.article
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          custom={index}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={onClick}
          className="relative cursor-pointer flex flex-col overflow-hidden rounded-2xl transition-shadow duration-500"
          style={{
            background: "linear-gradient(145deg, rgba(13,13,23,0.85), rgba(10,10,15,0.9))",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.06)",
            boxShadow: hovered
              ? "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(83,31,143,0.1), inset 0 1px 0 rgba(255,255,255,0.06)"
              : "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* ── Glass highlight ── */}
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{
              background: hovered
                ? "radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(83,31,143,0.06), transparent 40%)"
                : "none",
            }}
          />

          {/* ── Image container ── */}
          <div className="relative overflow-hidden" style={{ height: 220 }}>
            {imgSrc && !imgError ? (
              <motion.img
                src={imgSrc}
                alt={project.title}
                className="w-full h-full object-cover"
                animate={{ scale: hovered ? 1.1 : 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center"
                style={{ background: "radial-gradient(ellipse at center, rgba(83,31,143,0.08), #0d0d17)" }}>
                <Code2 size={48} style={{ color: "rgba(83,31,143,0.2)" }} />
              </div>
            )}

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/20 to-transparent opacity-80" />
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: hovered ? 0.6 : 0,
                background: "linear-gradient(135deg, rgba(83,31,143,0.15) 0%, transparent 60%)",
              }}
            />

            {/* Category badge */}
            <div className="absolute top-3.5 left-3.5 z-10">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest"
                style={{
                  background: "rgba(13,13,23,0.6)",
                  border: "1px solid rgba(139,92,246,0.3)",
                  color: "#c4b5fd",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Sparkles size={9} />
                {cat}
              </span>
            </div>

            {/* Index */}
            <div className="absolute top-3.5 right-3.5 z-10">
              <span
                className="text-[10px] font-mono font-black px-2 py-1 rounded-lg"
                style={{
                  background: "rgba(13,13,23,0.5)",
                  backdropFilter: "blur(8px)",
                  color: "rgba(139,92,246,0.5)",
                }}
              >
                /{String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Hover overlay with actions */}
            <AnimatePresence>
              {hovered && (
                <motion.div
                  className="absolute inset-0 z-20 flex items-center justify-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
                >
                  <motion.button
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 10, opacity: 0 }}
                    transition={{ duration: 0.2, delay: 0.05 }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ background: "#531F8F" }}
                  >
                    <Eye size={12} />
                    Details
                  </motion.button>

                  {project.liveDemo && project.liveDemo !== "#" && (
                    <motion.a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 10, opacity: 0 }}
                      transition={{ duration: 0.2, delay: 0.1 }}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        color: "#fff",
                      }}
                    >
                      <Globe size={12} />
                      Live
                    </motion.a>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Content ── */}
          <div className="flex flex-col flex-1 p-5 relative z-10"
            style={{ transform: "translateZ(20px)" }}>
            {/* Title */}
            <h3
              className="text-base md:text-[17px] font-black leading-tight tracking-tight mb-2 transition-colors duration-300"
              style={{ color: hovered ? "#d8b4fe" : "#f4f4f5" }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-zinc-500 text-[13px] leading-relaxed mb-4 line-clamp-2 flex-1">
              {project.shortDesc}
            </p>

            {/* Tech badges */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {tags.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold"
                    style={{
                      background: "rgba(139,92,246,0.08)",
                      border: "1px solid rgba(139,92,246,0.15)",
                      color: "#a78bfa",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Action buttons row */}
            <div
              className="flex items-center gap-2 pt-3 flex-wrap"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200"
                style={{
                  background: "#531F8F",
                  color: "#fff",
                  boxShadow: hovered ? "0 0 20px rgba(83,31,143,0.4)" : "none",
                }}
              >
                View Details <ArrowUpRight size={11} />
              </motion.button>

              {project.github && project.github !== "#" && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#a1a1aa",
                  }}
                >
                  <Github size={11} />
                  Code
                </motion.a>
              )}

              {project.liveDemo && project.liveDemo !== "#" && (
                <motion.a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#a1a1aa",
                  }}
                >
                  <ExternalLink size={11} />
                  Live
                </motion.a>
              )}
            </div>
          </div>

          {/* Bottom gradient accent */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px]"
            animate={{ width: hovered ? "100%" : "0%" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              background: "linear-gradient(90deg, #531F8F, #8b5cf6, #c4b5fd, transparent)",
            }}
          />
        </motion.article>
      </TiltCard>
    </motion.div>
  );
}

/* ── Featured Hero Card ────────────────────────────────────────────────── */
function FeaturedCard({ project, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const tags = getTechTags(project);
  const imgSrc = getImageUrl(project.image);
  const cat = getShortCategory(project.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "1200px" }}
    >
      <TiltCard>
        <motion.article
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={onClick}
          className="relative cursor-pointer overflow-hidden rounded-3xl grid md:grid-cols-2 transition-shadow duration-500"
          style={{
            background: "linear-gradient(135deg, rgba(14,14,26,0.9), rgba(10,10,15,0.95))",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: hovered
              ? "1px solid rgba(139,92,246,0.4)"
              : "1px solid rgba(255,255,255,0.06)",
            boxShadow: hovered
              ? "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(83,31,143,0.15)"
              : "0 10px 40px rgba(0,0,0,0.3)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* ── Image side ── */}
          <div className="relative overflow-hidden" style={{ minHeight: 340 }}>
            {imgSrc && !imgError ? (
              <motion.img
                src={imgSrc}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover"
                animate={{ scale: hovered ? 1.07 : 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center"
                style={{ background: "radial-gradient(ellipse at center, rgba(83,31,143,0.06), #0d0d17)" }}>
                <Code2 size={56} style={{ color: "rgba(83,31,143,0.2)" }} />
              </div>
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(to right, transparent 40%, rgba(10,10,15,0.9) 100%)" }} />
            <div className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(10,10,15,0.7) 0%, transparent 50%)" }} />

            {/* Featured badge */}
            <div className="absolute top-5 left-5 z-20">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest"
                style={{
                  background: "rgba(13,13,23,0.6)",
                  border: "1px solid rgba(139,92,246,0.5)",
                  color: "#c4b5fd",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Sparkles size={10} /> Featured
              </span>
            </div>

            {/* Ambient glow */}
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none"
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              style={{
                background: "radial-gradient(circle at 25% 50%, rgba(83,31,143,0.18) 0%, transparent 65%)",
              }}
            />
          </div>

          {/* ── Content side ── */}
          <div className="relative z-10 flex flex-col justify-center p-8 md:p-10 lg:p-12"
            style={{ transform: "translateZ(30px)" }}>
            {/* Category */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8"
                style={{ background: "linear-gradient(90deg, #531F8F, transparent)" }} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest"
                style={{ color: "#8b5cf6" }}>
                {cat}
              </span>
            </div>

            <h3
              className="text-2xl md:text-3xl lg:text-4xl font-black leading-tight tracking-tighter mb-3 transition-colors duration-300"
              style={{ color: hovered ? "#e9d5ff" : "#f4f4f5" }}
            >
              {project.title}
            </h3>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-7 line-clamp-3">
              {project.shortDesc}
            </p>

            {/* Tech tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {tags.map((tech, i) => (
                  <span key={i}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold"
                    style={{
                      background: "rgba(83,31,143,0.1)",
                      border: "1px solid rgba(83,31,143,0.2)",
                      color: "#a78bfa",
                    }}>
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex items-center gap-3 flex-wrap">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(83,31,143,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                style={{
                  background: "#531F8F",
                  color: "#fff",
                }}
              >
                View Details <ArrowUpRight size={15} />
              </motion.button>

              {project.liveDemo && project.liveDemo !== "#" && (
                <motion.a
                  href={project.liveDemo} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#a1a1aa",
                  }}
                >
                  <Globe size={13} /> Live Demo
                </motion.a>
              )}

              {project.github && project.github !== "#" && (
                <motion.a
                  href={project.github} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "#71717a",
                  }}
                >
                  <Github size={15} />
                </motion.a>
              )}
            </div>
          </div>

          {/* Bottom accent */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px]"
            animate={{ width: hovered ? "100%" : "0%" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              background: "linear-gradient(90deg, #531F8F, #8b5cf6, #c4b5fd, transparent)",
            }}
          />
        </motion.article>
      </TiltCard>
    </motion.div>
  );
}

/* ── Loading Skeleton ──────────────────────────────────────────────────── */
function Skeleton() {
  return (
    <div className="overflow-hidden rounded-2xl animate-pulse"
      style={{ background: "rgba(13,13,23,0.6)", border: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="h-52" style={{ background: "rgba(255,255,255,0.03)" }} />
      <div className="p-5 space-y-3">
        <div className="h-4 rounded" style={{ background: "rgba(255,255,255,0.05)", width: "70%" }} />
        <div className="h-3 rounded" style={{ background: "rgba(255,255,255,0.03)", width: "90%" }} />
        <div className="h-3 rounded" style={{ background: "rgba(255,255,255,0.03)", width: "60%" }} />
      </div>
    </div>
  );
}

/* ── Main Section ──────────────────────────────────────────────────────── */
export default function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  // Parallax background
  const { scrollYProgress: bgProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const bgY = useTransform(bgProgress, [0, 1], ["0%", "30%"]);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/projects`)
      .then((res) => {
        const apiData = res.data;
        setProjects(apiData?.length && hasValidImages(apiData) ? apiData : localProjects);
      })
      .catch(() => setProjects(localProjects))
      .finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...new Set(projects.map((p) => getShortCategory(p.category)))];

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => getShortCategory(p.category) === activeFilter);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  const liveCount = projects.filter((p) => p.liveDemo && p.liveDemo !== "#").length;

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-24 md:py-32"
      style={{ background: "#030308" }}
    >
      {/* ── Animated background layers ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(83,31,143,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(83,31,143,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Orbital glows */}
        <motion.div
          style={{ y: bgY, background: "radial-gradient(circle, rgba(83,31,143,0.06) 0%, transparent 70%)" }}
          className="absolute -top-40 left-1/4 w-[700px] h-[700px] rounded-full"
        />
        <motion.div
          style={{ y: bgY, background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)" }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full"
        />
        <div
          className="absolute top-1/3 -right-40 w-[400px] h-[400px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.03) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
              style={{
                background: "rgba(83,31,143,0.1)",
                border: "1px solid rgba(83,31,143,0.2)",
                color: "#8b5cf6",
              }}
            >
              <Layers size={11} />
              Portfolio Showcase
            </div>
            <div
              className="h-px flex-1 max-w-xs"
              style={{ background: "linear-gradient(90deg, rgba(83,31,143,0.3), transparent)" }}
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter text-white mb-4">
                CRAFT{" "}
                <span
                  className="italic"
                  style={{
                    background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 50%, #531F8F 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  &amp; CODE
                </span>
              </h2>
              <p className="text-zinc-500 text-sm md:text-base max-w-md leading-relaxed">
                A curated selection of projects spanning AI, dashboards, e-commerce &amp; more —
                each built with precision and shipped with pride.
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 flex-shrink-0">
              {[
                { label: "Projects",   value: projects.length },
                { label: "Categories", value: Math.max(0, categories.length - 1) },
                { label: "Live",       value: liveCount },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-center"
                >
                  <div
                    className="text-3xl md:text-4xl font-black"
                    style={{
                      background: "linear-gradient(135deg, #a78bfa, #531F8F)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 mt-0.5">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Category Filters ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10 md:mb-14"
        >
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300"
                style={
                  isActive
                    ? {
                        background: "#531F8F",
                        color: "#fff",
                        boxShadow: "0 0 20px rgba(83,31,143,0.4)",
                        border: "1px solid rgba(139,92,246,0.5)",
                      }
                    : {
                        background: "rgba(255,255,255,0.03)",
                        color: "#71717a",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }
                }
              >
                {cat}
              </motion.button>
            );
          })}
        </motion.div>

        {/* ── Project Grid ──────────────────────────────────────────── */}
        {loading ? (
          <div className="space-y-6">
            <div className="h-80 rounded-3xl animate-pulse"
              style={{ background: "rgba(13,13,23,0.6)", border: "1px solid rgba(255,255,255,0.04)" }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {[1, 2, 3].map((i) => <Skeleton key={i} />)}
            </div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              variants={staggerContainer}
            >
              {/* Featured card */}
              {featured && (
                <motion.div variants={fadeInUp} className="mb-6 md:mb-8">
                  <FeaturedCard
                    project={featured}
                    onClick={() => navigate(`/projects/${featured.id}`)}
                  />
                </motion.div>
              )}

              {/* Grid cards */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                  {rest.map((project, i) => (
                    <GlassCard
                      key={project._id || project.id}
                      project={project}
                      index={i + 1}
                      onClick={() => navigate(`/projects/${project.id}`)}
                    />
                  ))}
                </div>
              )}

              {/* Empty state */}
              {filtered.length === 0 && (
                <motion.div
                  variants={fadeInUp}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{ background: "rgba(83,31,143,0.08)" }}
                  >
                    <Code2 size={32} style={{ color: "rgba(83,31,143,0.3)" }} />
                  </div>
                  <p className="text-zinc-500 text-sm mb-1">No projects found</p>
                  <p className="text-zinc-600 text-xs">Try selecting a different category.</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* ── Footer CTA ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div>
            <p className="text-zinc-300 text-sm font-semibold mb-1">More on GitHub</p>
            <p className="text-zinc-600 text-xs">Continuously building and shipping new things</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#71717a",
              }}
            >
              + Add Project
            </Link>
            <motion.a
              href="https://github.com/SENTHILKUMAR-M25"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(83,31,143,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
              style={{
                background: "#531F8F",
                color: "#fff",
                boxShadow: "0 0 25px rgba(83,31,143,0.25)",
              }}
            >
              <Github size={14} />
              GitHub Profile <ChevronRight size={14} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
