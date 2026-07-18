import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Search, ExternalLink, Github, ArrowUpRight, Layers,
  Sparkles, ArrowLeft, ChevronDown, X, SlidersHorizontal, ImageIcon,
} from "lucide-react";
import localProjects from "./Projectdata";

const BASE_URL = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";
const PER_PAGE = 9;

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

function hasValidImages(projects) {
  return Array.isArray(projects) && projects.some((p) => p.thumbnail?.url || p.image);
}

function getCategoryLabel(cat = "") {
  return cat.split(/[/,(]/)[0].trim() || "Project";
}

function getAllTechTags(projects) {
  const set = new Set();
  projects.forEach((p) => {
    if (p.techStack) {
      Object.values(p.techStack).flat().forEach((t) => set.add(t));
    }
  });
  return [...set].sort();
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProjectListing() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [activeTech, setActiveTech] = useState("All");
  const [sort, setSort] = useState("latest");
  const [showSort, setShowSort] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/projects`)
      .then((res) => {
        const d = res.data;
        setProjects(d?.length && hasValidImages(d) ? d : localProjects);
      })
      .catch(() => setProjects(localProjects))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(projects.map((p) => getCategoryLabel(p.category)));
    return ["All", ...cats];
  }, [projects]);

  const techFilters = useMemo(() => {
    return ["All", ...getAllTechTags(projects)];
  }, [projects]);

  const filtered = useMemo(() => {
    let result = [...projects];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.shortDesc?.toLowerCase().includes(q)
      );
    }
    if (activeCat !== "All") {
      result = result.filter((p) => getCategoryLabel(p.category) === activeCat);
    }
    if (activeTech !== "All") {
      result = result.filter((p) => {
        if (!p.techStack) return false;
        return Object.values(p.techStack).flat().some((t) => t === activeTech);
      });
    }

    if (sort === "az") {
      result.sort((a, b) => a.title?.localeCompare(b.title));
    } else if (sort === "za") {
      result.sort((a, b) => b.title?.localeCompare(a.title));
    }

    return result;
  }, [projects, search, activeCat, activeTech, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  useEffect(() => { setPage(1); }, [search, activeCat, activeTech, sort]);

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center" style={{ background: "#030308" }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 rounded-full"
          style={{ border: "2px solid rgba(83,31,143,0.15)", borderTopColor: "#531F8F" }}
        />
      </section>
    );
  }

  return (
    <main className="relative min-h-screen" style={{ background: "#030308" }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(83,31,143,0.05) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.03) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(rgba(83,31,143,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(83,31,143,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <button onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] mb-8 transition-all hover:gap-3"
            style={{ color: "#8b5cf6" }}>
            <ArrowLeft size={14} />
            Back to Home
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
              style={{ background: "rgba(83,31,143,0.1)", border: "1px solid rgba(83,31,143,0.2)", color: "#8b5cf6" }}>
              <Layers size={11} />
              Project Archive
            </div>
            <div className="h-px flex-1 max-w-[120px]"
              style={{ background: "linear-gradient(90deg, rgba(83,31,143,0.3), transparent)" }} />
          </div>
            <div className="flex justify-between items-center" >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-none tracking-tighter text-white mb-3">
            Project{" "}
            <span className="italic"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #7c3aed, #531F8F)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Collection
            </span>
          </h2>
           <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center  px-3 py-3 rounded-lg text-[13px] font-bold uppercase  transition-all"
              style={{
                background: "linear-gradient(135deg, #531F8F, #7c3aed)",
                color: "#fff",
              }}
            >
              <Link to="/admin">
              +AddProject
              </Link>
            </motion.button>
          </div>
          <p className="text-zinc-500 text-sm md:text-base max-w-lg leading-relaxed mb-10">
            Browse my complete portfolio — search by keyword, filter by category or technology, and sort to find exactly what you need.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "rgba(255,255,255,0.15)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-9 pr-9 py-2.5 rounded-xl text-sm outline-none transition-all text-white placeholder:text-zinc-600"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
              onFocus={(e) => e.target.style.borderColor = "rgba(139,92,246,0.4)"}
              onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X size={12} style={{ color: "rgba(255,255,255,0.2)" }} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#a1a1aa" }}
            >
              <SlidersHorizontal size={12} />
              {sort === "latest" ? "Latest" : sort === "az" ? "A–Z" : "Z–A"}
              <ChevronDown size={12} style={{ transform: showSort ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
            </button>
            {showSort && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowSort(false)} />
                <div className="absolute right-0 top-12 z-20 w-40 rounded-xl overflow-hidden"
                  style={{ background: "#0a0a12", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {[
                    { value: "latest", label: "Latest" },
                    { value: "az", label: "A–Z" },
                    { value: "za", label: "Z–A" },
                  ].map((opt) => (
                    <button key={opt.value}
                      onClick={() => { setSort(opt.value); setShowSort(false); }}
                      className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all hover:bg-white/5"
                      style={{ color: sort === opt.value ? "#c4b5fd" : "#a1a1aa" }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-4">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 mb-2">Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCat === cat;
              return (
                <motion.button key={cat}
                  onClick={() => setActiveCat(cat)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-3.5 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all"
                  style={isActive
                    ? { background: "#531F8F", color: "#fff", border: "1px solid rgba(139,92,246,0.4)" }
                    : { background: "rgba(255,255,255,0.03)", color: "#71717a", border: "1px solid rgba(255,255,255,0.07)" }
                  }
                >
                  {cat}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Tech filters */}
        <div className="mb-10">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 mb-2">Technology</p>
          <div className="flex flex-wrap gap-2">
            {techFilters.map((tech) => {
              const isActive = activeTech === tech;
              return (
                <motion.button key={tech}
                  onClick={() => setActiveTech(tech)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-3 py-1 rounded-lg text-[10px] font-mono font-semibold transition-all"
                  style={isActive
                    ? { background: "rgba(83,31,143,0.2)", color: "#c4b5fd", border: "1px solid rgba(139,92,246,0.3)" }
                    : { background: "rgba(255,255,255,0.02)", color: "#52525b", border: "1px solid rgba(255,255,255,0.06)" }
                  }
                >
                  {tech}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Results count */}
        <p className="text-[11px] font-mono text-zinc-600 mb-6">
          {filtered.length} project{filtered.length !== 1 ? "s" : ""} found
          {(activeCat !== "All" || activeTech !== "All" || search) && (
            <button onClick={() => { setActiveCat("All"); setActiveTech("All"); setSearch(""); }}
              className="ml-3 underline underline-offset-2 hover:text-zinc-400 transition-colors"
              style={{ color: "#8b5cf6" }}>
              Clear all
            </button>
          )}
        </p>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCat + activeTech + search + sort + page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {paginated.map((project, i) => (
              <ListingCard
                key={project.slug || project._id}
                project={project}
                index={i}
                onClick={() => navigate(`/projects/${project.slug || project._id}`)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty */}
        {filtered.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "rgba(83,31,143,0.08)" }}>
              <Search size={28} style={{ color: "rgba(83,31,143,0.3)" }} />
            </div>
            <p className="text-zinc-500 text-sm mb-1">No projects found</p>
            <p className="text-zinc-600 text-xs">Try adjusting your search or filters.</p>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <motion.button key={p}
                onClick={() => setPage(p)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-xl text-xs font-bold transition-all"
                style={p === safePage
                  ? { background: "#531F8F", color: "#fff", border: "1px solid rgba(139,92,246,0.4)" }
                  : { background: "rgba(255,255,255,0.03)", color: "#71717a", border: "1px solid rgba(255,255,255,0.07)" }
                }
              >
                {p}
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

/* ── Listing Card ──────────────────────────────────────────────────── */
function ListingCard({ project, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imgSrc = getProjectThumbnail(project);
  const cat = getCategoryLabel(project.category);
  const tags = useMemo(() => {
    if (!project.techStack) return [];
    return Object.values(project.techStack).flat().slice(0, 5);
  }, [project.techStack]);

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-30px" }}
      custom={index}
    >
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={onClick}
        className="relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-500"
        style={{
          background: "linear-gradient(145deg, rgba(14,14,26,0.9), rgba(10,10,15,0.95))",
          border: hovered ? "1px solid rgba(139,92,246,0.35)" : "1px solid rgba(255,255,255,0.06)",
          boxShadow: hovered
            ? "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(83,31,143,0.1)"
            : "0 8px 32px rgba(0,0,0,0.3)",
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
              <ImageIcon size={36} style={{ color: "rgba(83,31,143,0.2)" }} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />

          {cat && (
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest"
                style={{
                  background: "rgba(12,12,20,0.6)",
                  border: "1px solid rgba(139,92,246,0.25)",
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
        <div className="p-5 space-y-3">
          <h3 className="text-base font-black leading-tight tracking-tight line-clamp-1 transition-colors"
            style={{ color: hovered ? "#e9d5ff" : "#f4f4f5" }}>
            {project.title}
          </h3>

          <p className="text-zinc-500 text-[13px] leading-relaxed line-clamp-2">
            {project.shortDesc}
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((t, i) => (
                <span key={i}
                  className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold"
                  style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)", color: "#a78bfa" }}
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* Status */}
          {project.liveDemo && project.liveDemo !== "#" && (
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22c55e" }} />
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider" style={{ color: "#22c55e" }}>Live</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
              style={{
                background: "linear-gradient(135deg, #531F8F, #7c3aed)",
                color: "#fff",
                boxShadow: hovered ? "0 0 16px rgba(83,31,143,0.3)" : "none",
              }}
            >
              <ArrowUpRight size={11} />
              Details
            </motion.button>

            {project.github && project.github !== "#" && (
              <motion.a href={project.github} target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#a1a1aa" }}
              >
                <Github size={11} />
                Code
              </motion.a>
            )}

            {project.liveDemo && project.liveDemo !== "#" && (
              <motion.a
                href={project.liveDemo.startsWith("http") ? project.liveDemo : `https://${project.liveDemo}`}
                target="_blank" rel="noreferrer"
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ml-auto"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#a1a1aa" }}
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
          style={{ background: "linear-gradient(90deg, #531F8F, #8b5cf6, #c4b5fd, transparent)" }}
        />
      </motion.div>
    </motion.div>
  );
}
