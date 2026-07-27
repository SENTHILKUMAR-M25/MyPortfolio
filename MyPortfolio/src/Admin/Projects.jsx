import { useEffect, useState, useCallback, memo } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Github, ExternalLink, Pencil, Trash2, Plus, X, Upload, Briefcase,
  Code2, ImageIcon, Link, Sparkles, Zap, Shield, Layers, ChevronDown, Loader2
} from "lucide-react";
import useImageUpload from "./hooks/useImageUpload";

const BASE = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

const ProjectImage = memo(function ProjectImage({ src, alt }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: "rgba(124,58,237,0.08)" }}>
        <ImageIcon size={36} style={{ color: "rgba(124,58,237,0.3)" }} />
      </div>
    );
  }
  return (
    <img src={src} alt={alt} loading="lazy"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      style={{ filter: "brightness(0.85)" }}
      onError={() => setError(true)} />
  );
});

const EMPTY_FORM = {
  title: "", shortDesc: "", detailedDesc: "", category: "",
  roles: "", authentication: "", frontend: "", backend: "", database: "",
  aiModel: "", payment: "", apiIntegration: "", tooling: "", stateManagement: "",
  visualization: "", uiHighlights: "", businessLogicSimulation: "",
  targetUsers: "", futureEnhancements: "", liveDemo: "", github: "",
};

const generateSlug = (title) => {
  if (!title) return "";
  return title.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editSlug, setEditSlug] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [slug, setSlug] = useState("");
  const [expandedSections, setExpandedSections] = useState({ tech: true, extra: false });

  const {
    preview, imageError, uploadProgress, isUploading,
    handleFile, createUploadPayload, getProgressConfig,
    createAbortController, reset: resetImage, setEditPreview,
  } = useImageUpload();

  const fetchProjects = useCallback(() =>
    axios.get(`${BASE}/api/projects`).then((r) => setProjects(r.data)), []);

  const fetchCategories = useCallback(() =>
    axios.get(`${BASE}/api/category`).then((r) => setCategories(r.data)), []);

  useEffect(() => { fetchProjects(); fetchCategories(); }, [fetchProjects, fetchCategories]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (name === "title") setSlug(generateSlug(value));
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setLoading(true);

    const controller = createAbortController();
    const fd = createUploadPayload(form, slug || generateSlug(form.title));

    try {
      const config = {
        ...getProgressConfig(),
        timeout: 60000,
      };

      if (editSlug) {
        await axios.put(`${BASE}/api/projects/${editSlug}`, fd, config);
      } else {
        await axios.post(`${BASE}/api/projects`, fd, config);
      }

      resetForm();
      fetchProjects();
      toast.success(editSlug ? "Project updated" : "Project created");
    } catch (err) {
      if (axios.isCancel(err) || err.code === "ERR_CANCELED") return;
      const msg = err.response?.data?.error || err.code === "ECONNABORTED" ? "Request timed out" : err.message || "Network Error";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [form, slug, editSlug, createUploadPayload, getProgressConfig, createAbortController, fetchProjects]);

  const resetForm = useCallback(() => {
    setOpen(false);
    setEditSlug(null);
    setSlug("");
    setForm(EMPTY_FORM);
    setExpandedSections({ tech: true, extra: false });
    resetImage();
  }, [resetImage]);

  const handleEdit = useCallback((p) => {
    setForm({
      title: p.title || "", shortDesc: p.shortDesc || "",
      detailedDesc: p.detailedDesc || "", category: p.category || "",
      roles: (p.roles || []).join(","), authentication: (p.authentication || []).join(","),
      frontend: p.techStack?.frontend?.join(",") || "", backend: p.techStack?.backend?.join(",") || "",
      database: p.techStack?.database?.join(",") || "", aiModel: p.techStack?.aiModel?.join(",") || "",
      payment: p.techStack?.payment?.join(",") || "", apiIntegration: p.techStack?.apiIntegration?.join(",") || "",
      tooling: p.techStack?.tooling?.join(",") || "", stateManagement: p.techStack?.stateManagement?.join(",") || "",
      visualization: p.techStack?.visualization?.join(",") || "",
      uiHighlights: (p.uiHighlights || []).join(","),
      businessLogicSimulation: (p.businessLogicSimulation || []).join(","),
      targetUsers: (p.targetUsers || []).join(","),
      futureEnhancements: (p.futureEnhancements || []).join(","),
      liveDemo: p.liveDemo || "", github: p.github || "",
    });
    setSlug(p.slug || "");
    setEditPreview(p.thumbnail?.url || p.image || null);
    setEditSlug(p.slug || p._id);
    setOpen(true);
  }, [setEditPreview]);

  const handleDelete = useCallback(async (slug) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await axios.delete(`${BASE}/api/projects/${slug}`);
      toast.success("Project deleted");
      fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.error || "Delete failed");
    }
  }, [fetchProjects]);

  const TECH_FIELDS = ["frontend", "backend", "database", "aiModel", "payment", "apiIntegration", "tooling", "stateManagement", "visualization"];
  const EXTRA_FIELDS = ["roles", "authentication", "uiHighlights", "businessLogicSimulation", "targetUsers", "futureEnhancements"];

  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  }, []);

  const isUploadingOrSaving = loading || isUploading;

  return (
    <div className="min-h-screen p-5 md:p-10" style={{ background: "linear-gradient(135deg, #030308 0%, #1a0f2e 50%, #030308 100%)" }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes progressPulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(124, 58, 237, 0.15);
        }
        .form-input {
          width: 100%; padding: 12px 14px;
          background: rgba(124, 58, 237, 0.04);
          border: 1.5px solid rgba(124, 58, 237, 0.2);
          border-radius: 10px; color: white; font-size: 14px; outline: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .form-input::placeholder { color: rgba(255, 255, 255, 0.35); }
        .form-input:focus {
          background: rgba(124, 58, 237, 0.1);
          border-color: rgba(124, 58, 237, 0.6);
          box-shadow: 0 0 20px rgba(124, 58, 237, 0.2);
        }
        .section-header {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 16px; padding-bottom: 12px;
          border-bottom: 2px solid rgba(124, 58, 237, 0.2);
          cursor: pointer; user-select: none;
        }
        .section-title {
          font-size: 14px; font-weight: 700;
          background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .btn-primary {
          color: white; background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%);
          box-shadow: 0 4px 20px rgba(124, 58, 237, 0.3);
          transition: all 0.3s;
        }
        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 28px rgba(124, 58, 237, 0.4);
          color: white;
        }
        .btn-primary:active:not(:disabled) { transform: translateY(0); }
        .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-secondary {
          color: white; background: rgba(124, 58, 237, 0.12);
          border: 1px solid rgba(124, 58, 237, 0.3);
          transition: all 0.2s;
        }
        .btn-secondary:hover { background: rgba(124, 58, 237, 0.2); border-color: rgba(124, 58, 237, 0.5); color: white; }
        .fade-in { animation: fadeIn 0.5s ease-out; }
        .slide-up { animation: slideUp 0.4s ease-out; }
        .progress-bar { animation: progressPulse 1.5s ease-in-out infinite; }
      `}</style>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12 slide-up">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Briefcase size={16} className="text-purple-400" />
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest font-mono">Portfolio</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-1">Projects</h1>
          <p className="text-zinc-500 text-sm">{projects.length} project{projects.length !== 1 ? "s" : ""} deployed</p>
        </div>
        <button onClick={() => setOpen(true)}
          className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white uppercase tracking-wider">
          <Plus size={18} /> Add Project
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((p, idx) => {
          const thumbSrc = p.thumbnail?.url || p.image || null;
          return (
            <div key={p.slug || p._id}
              className="card-hover group rounded-2xl overflow-hidden fade-in"
              style={{
                background: "rgba(124, 58, 237, 0.04)",
                border: "1px solid rgba(124, 58, 237, 0.15)",
                animationDelay: `${idx * 0.05}s`,
              }}>
              <div className="relative h-48 overflow-hidden bg-black/20">
                {thumbSrc ? (
                  <ProjectImage src={thumbSrc} alt={p.title} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center" style={{ background: "rgba(124, 58, 237, 0.08)" }}>
                    <Code2 size={40} style={{ color: "rgba(124, 58, 237, 0.3)" }} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.github && p.github !== "#" && (
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="p-2 rounded-lg text-white transition-all hover:scale-110"
                      style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(12px)" }}>
                      <Github size={16} />
                    </a>
                  )}
                  {p.liveDemo && p.liveDemo !== "#" && (
                    <a href={p.liveDemo} target="_blank" rel="noreferrer"
                      className="p-2 rounded-lg text-white transition-all hover:scale-110"
                      style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(12px)" }}>
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                {p.category && (
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{
                      background: "rgba(124, 58, 237, 0.25)",
                      border: "1px solid rgba(124, 58, 237, 0.4)",
                      color: "#c4b5fd", backdropFilter: "blur(12px)",
                    }}>
                    {p.category.split("/")[0].trim()}
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Link size={11} className="text-purple-500" />
                  <span className="text-xs font-mono text-purple-400/70 truncate">{p.slug || p._id}</span>
                </div>
                <h2 className="font-bold text-white text-base leading-snug mb-2 line-clamp-2 group-hover:text-purple-300 transition-colors">{p.title}</h2>
                <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed mb-4">{p.shortDesc}</p>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(p)}
                    className="btn-secondary flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold text-white transition-all">
                    <Pencil size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(p.slug || p._id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold text-red-400 transition-all"
                    style={{ background: "rgba(239, 68, 68, 0.08)", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <Code2 size={56} className="text-purple-500/30 mb-4" />
          <p className="text-zinc-500 text-lg mb-4">No projects yet</p>
          <button onClick={() => setOpen(true)}
            className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white">
            <Plus size={16} /> Create Your First Project
          </button>
        </div>
      )}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto"
          style={{ background: "rgba(0, 0, 0, 0.8)", backdropFilter: "blur(12px)" }}>
          <div className="relative w-full max-w-3xl my-8 rounded-2xl overflow-hidden slide-up"
            style={{ background: "rgba(3, 3, 8, 0.95)", border: "1px solid rgba(124, 58, 237, 0.2)" }}>

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-purple-500/20"
              style={{ background: "rgba(3, 3, 8, 0.98)", backdropFilter: "blur(20px)" }}>
              <div>
                <h2 className="text-lg font-black text-white uppercase tracking-tight">
                  {editSlug ? "Edit" : "Add New"} <span className="text-purple-400">Project</span>
                </h2>
                {editSlug && <p className="text-xs text-purple-400/60 font-mono mt-1">Slug: {editSlug}</p>}
              </div>
              <button onClick={resetForm} className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">

              {/* Basic Info Section */}
              <div>
                <div className="section-header">
                  <Sparkles size={18} className="text-purple-400" />
                  <span className="section-title">Basic Information</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">Project Title</label>
                    <input name="title" value={form.title} onChange={handleChange} placeholder="e.g., AI-Powered CRM System" className="form-input" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">Category</label>
                    <select name="category" value={form.category} onChange={handleChange} className="form-input">
                      <option value="">Select category</option>
                      {categories.map((c) => <option key={c.categoryId} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">Project Slug</label>
                  <div className="form-input flex items-center gap-2 opacity-60 cursor-not-allowed" style={{ borderColor: "rgba(124, 58, 237, 0.3)" }}>
                    <Link size={14} className="text-purple-400 flex-shrink-0" />
                    <span className="text-zinc-400 text-sm truncate">{slug || generateSlug(form.title) || "—"}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">Short Description</label>
                  <input name="shortDesc" value={form.shortDesc} onChange={handleChange} placeholder="One-line hook about your project..." className="form-input" />
                </div>
                <div className="mt-4">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">Detailed Description</label>
                  <textarea name="detailedDesc" value={form.detailedDesc} onChange={handleChange} placeholder="Full project breakdown, challenges solved, learnings..." className="form-input resize-none" rows={4} />
                </div>
              </div>

              {/* Thumbnail Section */}
              <div>
                <div className="section-header">
                  <ImageIcon size={18} className="text-purple-400" />
                  <span className="section-title">Thumbnail Image</span>
                </div>

                <label className="relative flex flex-col items-center justify-center h-40 rounded-xl cursor-pointer transition-all"
                  style={{ background: "rgba(124, 58, 237, 0.06)", border: "2px dashed rgba(124, 58, 237, 0.3)" }}>
                  <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleFile}
                    disabled={isUploadingOrSaving}
                    className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed" />
                  {preview ? (
                    <div className="relative h-full w-full">
                      <img src={preview} alt="preview" className="h-full w-full object-cover rounded-lg" />
                      {uploadProgress > 0 && uploadProgress < 100 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                          <div className="h-full progress-bar rounded-full"
                            style={{ width: `${uploadProgress}%`, background: "linear-gradient(90deg, #7c3aed, #4f46e5)" }} />
                        </div>
                      )}
                    </div>
                  ) : isUploading ? (
                    <div className="flex flex-col items-center gap-2 text-purple-400">
                      <Loader2 size={24} className="animate-spin" />
                      <p className="text-sm font-semibold">Compressing...</p>
                      {uploadProgress > 0 && (
                        <div className="w-48 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full rounded-full"
                            style={{ width: `${uploadProgress}%`, background: "linear-gradient(90deg, #7c3aed, #4f46e5)" }} />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-zinc-500">
                      <Upload size={24} className="text-purple-400" />
                      <p className="text-sm font-semibold">Click or drag to upload</p>
                      <p className="text-xs">Auto-compressed to WebP — max 5MB</p>
                    </div>
                  )}
                </label>

                {/* Upload Progress Bar */}
                {uploadProgress > 0 && uploadProgress < 100 && !isUploading && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                      <span>Uploading... {uploadProgress}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-300 progress-bar"
                        style={{ width: `${uploadProgress}%`, background: "linear-gradient(90deg, #7c3aed, #4f46e5)" }} />
                    </div>
                  </div>
                )}

                {imageError && <p className="text-red-400 text-xs mt-2">{imageError}</p>}
              </div>

              {/* Tech Stack Section */}
              <div>
                <div className="section-header cursor-pointer" onClick={() => toggleSection("tech")}>
                  <Code2 size={18} className="text-purple-400" />
                  <span className="section-title flex-1">Tech Stack</span>
                  <ChevronDown size={16} className={`text-purple-400 transition-transform ${expandedSections.tech ? "rotate-180" : ""}`} />
                </div>
                {expandedSections.tech && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["frontend", "backend", "database", "aiModel", "payment", "apiIntegration"].map((k) => (
                      <div key={k}>
                        <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-1 block capitalize">{k.replace(/([A-Z])/g, " $1")}</label>
                        <input name={k} value={form[k]} onChange={handleChange} placeholder="React, Node.js..." className="form-input text-xs" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Info Section */}
              <div>
                <div className="section-header cursor-pointer" onClick={() => toggleSection("extra")}>
                  <Zap size={18} className="text-purple-400" />
                  <span className="section-title flex-1">Additional Info</span>
                  <ChevronDown size={16} className={`text-purple-400 transition-transform ${expandedSections.extra ? "rotate-180" : ""}`} />
                </div>
                {expandedSections.extra && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["roles", "authentication", "uiHighlights", "businessLogicSimulation", "targetUsers", "futureEnhancements"].map((k) => (
                      <div key={k}>
                        <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-1 block capitalize">{k.replace(/([A-Z])/g, " $1")}</label>
                        <input name={k} value={form[k]} onChange={handleChange} placeholder="Comma separated..." className="form-input text-xs" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Links Section */}
              <div>
                <div className="section-header">
                  <Link size={18} className="text-purple-400" />
                  <span className="section-title">Project Links</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">Live Demo URL</label>
                    <input name="liveDemo" value={form.liveDemo} onChange={handleChange} placeholder="https://example.com" className="form-input" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2 block">GitHub Repository</label>
                    <input name="github" value={form.github} onChange={handleChange} placeholder="https://github.com/username/repo" className="form-input" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-purple-500/20">
                <button type="submit" disabled={isUploadingOrSaving}
                  className="btn-primary flex-1 py-3 rounded-xl text-sm font-bold text-white uppercase tracking-wider disabled:opacity-50">
                  {isUploadingOrSaving ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 size={16} className="animate-spin" />
                      {isUploading ? "Compressing..." : `Uploading ${uploadProgress}%...`}
                    </span>
                  ) : (
                    editSlug ? "Update Project" : "Deploy Project"
                  )}
                </button>
                <button type="button" onClick={resetForm}
                  className="btn-secondary px-6 py-3 rounded-xl text-sm font-bold text-zinc-300">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}