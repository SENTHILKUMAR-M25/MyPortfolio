import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft, ChevronRight, ArrowUpRight,
  ExternalLink, Github, Layers, Sparkles, ImageIcon,
} from "lucide-react";
import axios from "axios";
import localProjects from "./Projectdata";

const BASE_URL = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

function getProjectThumbnail(project) {
  if (!project) return null;
  if (project.thumbnail?.url) return project.thumbnail.url;
  if (project.image) {
    const img = project.image;
    if (typeof img === "object" && img?.default) return img.default;
    if (typeof img === "object" && img?.src) return img.src;
    if (typeof img === "string") {
      if (img.startsWith("http")) return img;
      if (img.startsWith("/uploads")) return img;
      return img;
    }
  }
  return null;
}

function getShortCategory(cat = "") {
  return cat.split(/[/,(]/)[0].trim() || "Project";
}

function getTechTags(project) {
  if (!project.techStack) return [];
  return Object.values(project.techStack).flat().slice(0, 6);
}

const FEATURED_COUNT = 5;

const radiusX = 380;
const radiusZ = 220;
const tiltAngle = 0.18;

function getCardTransform(index, activeIndex, total) {
  const offset = index - activeIndex;
  const angle = (offset / total) * Math.PI * 2;
  const x = Math.sin(angle) * radiusX;
  const z = -Math.cos(angle) * radiusZ + radiusZ;
  const rotateY = -angle * (180 / Math.PI);
  return { x, z, rotateY };
}

export default function FeaturedCarousel() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const dragX = useMotionValue(0);
  const dragXSpring = useSpring(dragX, { stiffness: 200, damping: 30 });
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef(null);
  const dragStartX = useRef(0);
  const dragDelta = useRef(0);
  const isTransitioning = useRef(false);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/projects`)
      .then((res) => {
        const d = res.data;
        setProjects(
          d?.length && Array.isArray(d) && d.some((p) => p.thumbnail?.url || p.image)
            ? d.slice(0, FEATURED_COUNT)
            : localProjects.slice(0, FEATURED_COUNT)
        );
      })
      .catch(() => setProjects(localProjects.slice(0, FEATURED_COUNT)))
      .finally(() => setLoading(false));
  }, []);

  const total = projects.length;

  const goTo = useCallback(
    (i) => {
      if (isTransitioning.current) return;
      isTransitioning.current = true;
      setActiveIndex(((i % total) + total) % total);
      setTimeout(() => { isTransitioning.current = false; }, 400);
    },
    [total]
  );

  const next = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);
  const prev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);

  useEffect(() => {
    if (isHovered) { clearInterval(autoPlayRef.current); return; }
    autoPlayRef.current = setInterval(next, 4000);
    return () => clearInterval(autoPlayRef.current);
  }, [isHovered, next]);

  const handleWheel = useCallback(
    (e) => {
      if (Math.abs(e.deltaX) > 20) {
        e.deltaX > 0 ? next() : prev();
      }
    },
    [next, prev]
  );

  const handleDragStart = () => {
    dragStartX.current = dragX.get();
    dragDelta.current = 0;
    setIsDragging(true);
  };

  const handleDrag = (_, info) => {
    dragDelta.current = info.offset.x - dragStartX.current;
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    if (Math.abs(dragDelta.current) > 50) {
      dragDelta.current > 0 ? prev() : next();
    }
  };

  if (loading) {
    return (
      <section className="w-full flex items-center justify-center py-32" style={{ background: "#030308" }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 rounded-full"
          style={{ border: "2px solid rgba(83,31,143,0.15)", borderTopColor: "#531F8F" }}
        />
      </section>
    );
  }

  if (!total) return null;

  return (
    <section
      className="relative w-full overflow-hidden py-20 md:py-28"
      style={{ background: "#030308" }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(83,31,143,0.06) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(rgba(83,31,143,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(83,31,143,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
              style={{ background: "rgba(83,31,143,0.1)", border: "1px solid rgba(83,31,143,0.2)", color: "#8b5cf6" }}>
              <Layers size={11} />
              Featured Work
            </div>
            <div className="h-px flex-1 max-w-[160px]"
              style={{ background: "linear-gradient(90deg, rgba(83,31,143,0.3), transparent)" }} />
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-none tracking-tighter text-white mb-3">
            Selected{" "}
            <span className="italic"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed, #531F8F)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Projects
            </span>
          </h2>
          <p className="text-zinc-500 text-sm md:text-base max-w-lg leading-relaxed">
            A handpicked showcase of my best work — scroll, drag, or click to explore.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          ref={containerRef}
          onWheel={handleWheel}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full"
          style={{ perspective: "1400px", minHeight: 480 }}
        >
          <motion.div
            className="relative w-full flex items-center justify-center"
            style={{ height: 460 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
          >
            {projects.map((project, i) => {
              const isActive = i === activeIndex;
              return (
                <CarouselCard
                  key={project.slug || project._id}
                  project={project}
                  isActive={isActive}
                  index={i}
                  activeIndex={activeIndex}
                  total={total}
                  isDragging={isDragging}
                  onClick={() => {
                    if (Math.abs(dragDelta.current) > 20) return;
                    if (!isActive) { goTo(i); return; }
                    navigate(`/projects/${project.slug || project._id}`);
                  }}
                  onDetailsClick={() => navigate(`/projects/${project.slug || project._id}`)}
                />
              );
            })}
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button onClick={prev}
            className="flex items-center justify-center w-10 h-10 rounded-xl transition-all hover:scale-105 active:scale-95"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#a1a1aa" }}>
            <ChevronLeft size={16} />
          </button>

          <div className="flex items-center gap-2">
            {projects.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === activeIndex ? 24 : 8,
                  height: 8,
                  background: i === activeIndex
                    ? "linear-gradient(90deg, #531F8F, #8b5cf6)"
                    : "rgba(255,255,255,0.12)",
                }}
              />
            ))}
          </div>

          <button onClick={next}
            className="flex items-center justify-center w-10 h-10 rounded-xl transition-all hover:scale-105 active:scale-95"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#a1a1aa" }}>
            <ChevronRight size={16} />
          </button>
        </div>

        {/* All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            onClick={() => navigate("/project")}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(83,31,143,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm font-bold tracking-wide transition-all"
            style={{
              background: "linear-gradient(135deg, #531F8F, #7c3aed)",
              color: "#fff",
              boxShadow: "0 0 30px rgba(83,31,143,0.3)",
            }}
          >
            All Projects
            <ArrowUpRight size={15} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

/* ── CarouselCard ──────────────────────────────────────────────────── */
function CarouselCard({
  project, isActive, index, activeIndex, total, isDragging, onClick, onDetailsClick,
}) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const imgSrc = getProjectThumbnail(project);
  const cat = getShortCategory(project.category);
  const tags = getTechTags(project);

  const { x, z, rotateY } = getCardTransform(index, activeIndex, total);

  const scale = isActive ? 1 : 0.65 + (1 - Math.abs(index - activeIndex) / total) * 0.25;
  const opacity = isActive ? 1 : 0.25 + (1 - Math.abs(index - activeIndex) / total) * 0.35;
  const zIndex = isActive ? 20 : 10 - Math.abs(index - activeIndex);

  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="absolute cursor-pointer"
      style={{
        zIndex,
        transformStyle: "preserve-3d",
        width: isActive ? 340 : 260,
        pointerEvents: isDragging ? "none" : "auto",
      }}
      animate={{
        x: x - (isActive ? 0 : 0),
        z,
        rotateY,
        scale,
        opacity,
        width: isActive ? 340 : 260,
      }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 25,
        mass: 0.8,
      }}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl"
        style={{
          background: "linear-gradient(145deg, rgba(14,14,26,0.9), rgba(10,10,15,0.95))",
          border: isActive
            ? hovered ? "1px solid rgba(139,92,246,0.5)" : "1px solid rgba(139,92,246,0.25)"
            : "1px solid rgba(255,255,255,0.06)",
          boxShadow: isActive
            ? hovered
              ? "0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(83,31,143,0.2)"
              : "0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(83,31,143,0.08)"
            : "0 10px 40px rgba(0,0,0,0.3)",
        }}
      >
        {/* Image */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
          {imgSrc && !imgError ? (
            <img
              src={imgSrc} alt={project.title} loading="lazy"
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center"
              style={{ background: "radial-gradient(ellipse at center, rgba(83,31,143,0.08), #0d0d17)" }}>
              <ImageIcon size={32} style={{ color: "rgba(83,31,143,0.2)" }} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />

          {isActive && (
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest"
                style={{
                  background: "rgba(12,12,20,0.6)",
                  border: "1px solid rgba(139,92,246,0.3)",
                  color: "#c4b5fd",
                  backdropFilter: "blur(8px)",
                }}>
                <Sparkles size={8} />
                {cat}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-2.5">
          <h3 className="font-black leading-tight tracking-tight line-clamp-1 transition-colors"
            style={{
              fontSize: isActive ? 15 : 13,
              color: isActive && hovered ? "#e9d5ff" : "#f4f4f5",
            }}>
            {project.title}
          </h3>

          {isActive && (
            <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2">
              {project.shortDesc}
            </p>
          )}

          {isActive && tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {tags.map((t, i) => (
                <span key={i}
                  className="px-1.5 py-0.5 rounded text-[8px] font-mono font-semibold"
                  style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)", color: "#a78bfa" }}
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {isActive && (
            <div className="flex items-center gap-1.5 pt-1.5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => { e.stopPropagation(); onDetailsClick(); }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #531F8F, #7c3aed)",
                  color: "#fff",
                }}
              >
                Details <ArrowUpRight size={10} />
              </motion.button>

              {project.github && project.github !== "#" && (
                <motion.a href={project.github} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#a1a1aa" }}
                >
                  <Github size={9} />
                  Code
                </motion.a>
              )}

              {project.liveDemo && project.liveDemo !== "#" && (
                <motion.a
                  href={project.liveDemo.startsWith("http") ? project.liveDemo : `https://${project.liveDemo}`}
                  target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider ml-auto"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#a1a1aa" }}
                >
                  <ExternalLink size={9} />
                  Live
                </motion.a>
              )}
            </div>
          )}
        </div>

        {/* Bottom glow for active */}
        {isActive && (
          <motion.div
            className="absolute bottom-0 left-0 h-[2px]"
            animate={{ width: hovered ? "100%" : "70%" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{ background: "linear-gradient(90deg, #531F8F, #8b5cf6, #c4b5fd, transparent)" }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
