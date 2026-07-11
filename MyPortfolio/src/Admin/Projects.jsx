import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Github, ExternalLink, Pencil, Trash2, Plus, X, Upload, Briefcase, Code2 } from "lucide-react";

const BASE = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

const inputCls = "w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder:text-zinc-700 outline-none transition-all";
const inputStyle = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" };
const focusStyle = { borderColor: "rgba(124,58,237,0.5)" };

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{label}</label>
      {children}
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <Field label={label}>
      <input
        className={inputCls}
        style={inputStyle}
        onFocus={(e) => Object.assign(e.target.style, focusStyle)}
        onBlur={(e) => Object.assign(e.target.style, inputStyle)}
        {...props}
      />
    </Field>
  );
}

function Textarea({ label, ...props }) {
  return (
    <Field label={label}>
      <textarea
        className={`${inputCls} resize-none`}
        style={inputStyle}
        onFocus={(e) => Object.assign(e.target.style, focusStyle)}
        onBlur={(e) => Object.assign(e.target.style, inputStyle)}
        rows={3}
        {...props}
      />
    </Field>
  );
}

const EMPTY_FORM = {
  id:"",title:"",shortDesc:"",detailedDesc:"",category:"",
  roles:"",authentication:"",frontend:"",backend:"",database:"",
  aiModel:"",payment:"",apiIntegration:"",tooling:"",stateManagement:"",
  visualization:"",uiHighlights:"",businessLogicSimulation:"",
  targetUsers:"",futureEnhancements:"",liveDemo:"",github:""
};

function ProjectImage({ src, alt }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center" style={{ background: "rgba(124,58,237,0.06)" }}>
        <Code2 size={36} style={{ color: "rgba(124,58,237,0.25)" }} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      style={{ filter: "brightness(0.8)" }}
      onError={() => setError(true)}
    />
  );
}

export default function Projects() {
  const [projects,   setProjects]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [open,       setOpen]       = useState(false);
  const [editId,     setEditId]     = useState(null);
  const [preview,    setPreview]    = useState(null);
  const [imageFile,  setImageFile]  = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [form,       setForm]       = useState(EMPTY_FORM);

  const fetchProjects   = () => axios.get(`${BASE}/api/projects`).then(r => setProjects(r.data));
  const fetchCategories = () => axios.get(`${BASE}/api/category`).then(r => setCategories(r.data));

  useEffect(() => { fetchProjects(); fetchCategories(); }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleFile = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData();
    Object.keys(form).forEach(k => fd.append(k, form[k] || ""));
    if (imageFile) fd.append("image", imageFile);
    try {
      editId
        ? await axios.put(`${BASE}/api/projects/${editId}`, fd)
        : await axios.post(`${BASE}/api/projects`, fd);
      resetForm(); fetchProjects();
      toast.success(editId ? "Project updated" : "Project created");
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || err.message || "Network Error – server may be cold starting";
      toast.error(msg);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setOpen(false); setEditId(null); setImageFile(null); setPreview(null);
    setForm(EMPTY_FORM);
  };

  const handleEdit = (p) => {
    setForm({
      id: p.id||"", title: p.title||"", shortDesc: p.shortDesc||"",
      detailedDesc: p.detailedDesc||"", category: p.category||"",
      roles: (p.roles||[]).join(","), authentication: (p.authentication||[]).join(","),
      frontend: p.techStack?.frontend?.join(",")||"", backend: p.techStack?.backend?.join(",")||"",
      database: p.techStack?.database?.join(",")||"", aiModel: p.techStack?.aiModel?.join(",")||"",
      payment: p.techStack?.payment?.join(",")||"", apiIntegration: p.techStack?.apiIntegration?.join(",")||"",
      tooling: p.techStack?.tooling?.join(",")||"", stateManagement: p.techStack?.stateManagement?.join(",")||"",
      visualization: p.techStack?.visualization?.join(",")||"",
      uiHighlights: (p.uiHighlights||[]).join(","),
      businessLogicSimulation: (p.businessLogicSimulation||[]).join(","),
      targetUsers: (p.targetUsers||[]).join(","),
      futureEnhancements: (p.futureEnhancements||[]).join(","),
      liveDemo: p.liveDemo||"", github: p.github||"",
    });
    setPreview(p.image ? p.image : null);
    setEditId(p.id); setOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await axios.delete(`${BASE}/api/projects/${id}`);
    fetchProjects();
  };

  const TECH_FIELDS = ["frontend","backend","database","aiModel","payment","apiIntegration","tooling","stateManagement","visualization"];
  const EXTRA_FIELDS = ["roles","authentication","uiHighlights","businessLogicSimulation","targetUsers","futureEnhancements"];

  return (
    <div className="min-h-screen p-5 md:p-8" style={{ background: "#030308" }}>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Briefcase size={14} className="text-purple-400" />
            <span className="text-[11px] font-bold text-purple-400 uppercase tracking-widest font-mono">Portfolio</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">Projects</h1>
          <p className="text-zinc-600 text-sm mt-0.5">{projects.length} project{projects.length !== 1 ? "s" : ""} deployed</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all active:scale-95"
          style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", boxShadow: "0 0 24px rgba(124,58,237,0.3)" }}
        >
          <Plus size={16} /> Add Project
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div key={p.id}
            className="group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>

            {/* Image */}
            <div className="relative h-44 overflow-hidden">
              {p.image ? (
                <ProjectImage src={p.image} alt={p.title} />
              ) : (
                <div className="w-full h-full flex items-center justify-center" style={{ background: "rgba(124,58,237,0.06)" }}>
                  <Code2 size={36} style={{ color: "rgba(124,58,237,0.25)" }} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Quick links */}
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {p.github && p.github !== "#" && (
                  <a href={p.github} target="_blank" rel="noreferrer"
                    className="p-1.5 rounded-lg text-zinc-300 hover:text-white transition-colors"
                    style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
                    <Github size={14} />
                  </a>
                )}
                {p.liveDemo && p.liveDemo !== "#" && (
                  <a href={p.liveDemo} target="_blank" rel="noreferrer"
                    className="p-1.5 rounded-lg text-zinc-300 hover:text-white transition-colors"
                    style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              {p.category && (
                <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  style={{ background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.3)", color: "#c4b5fd", backdropFilter: "blur(8px)" }}>
                  {p.category.split("/")[0].trim()}
                </span>
              )}
            </div>

            {/* Body */}
            <div className="p-4">
              <h2 className="font-bold text-white text-sm leading-snug mb-1 line-clamp-1">{p.title}</h2>
              <p className="text-zinc-500 text-xs line-clamp-2 leading-relaxed mb-4">{p.shortDesc}</p>

              <div className="flex gap-2">
                <button onClick={() => handleEdit(p)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-zinc-300 hover:text-white transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <Pencil size={12} /> Edit
                </button>
                <button onClick={() => handleDelete(p.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-red-400 hover:text-red-300 transition-all"
                  style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)" }}>
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}>
          <div className="relative w-full max-w-3xl my-8 rounded-2xl overflow-hidden"
            style={{ background: "#0a0a12", border: "1px solid rgba(255,255,255,0.08)" }}>

            {/* Modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-white/[0.06]"
              style={{ background: "rgba(10,10,18,0.95)", backdropFilter: "blur(20px)" }}>
              <div>
                <h2 className="text-base font-black text-white uppercase tracking-tight">
                  {editId ? "Edit" : "New"} <span className="text-purple-400">Project</span>
                </h2>
                {editId && <p className="text-[10px] text-zinc-600 font-mono mt-0.5">ID: {editId}</p>}
              </div>
              <button onClick={resetForm} className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-all">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">

              {/* Core */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Project ID" name="id" value={form.id} onChange={handleChange} placeholder="e.g. my-project" />
                <Input label="Title" name="title" value={form.title} onChange={handleChange} placeholder="Project title" />
              </div>

              {/* Category */}
              <Field label="Category">
                <select name="category" value={form.category} onChange={handleChange}
                  className={inputCls} style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}>
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c.categoryId} value={c.name}>{c.name}</option>)}
                </select>
              </Field>

              {/* Descriptions */}
              <Input label="Short Description" name="shortDesc" value={form.shortDesc} onChange={handleChange} placeholder="One-line hook" />
              <Textarea label="Detailed Description" name="detailedDesc" value={form.detailedDesc} onChange={handleChange} placeholder="Full project breakdown..." />

              {/* Image upload */}
              <Field label="Project Image">
                <label className="relative flex flex-col items-center justify-center h-36 rounded-xl cursor-pointer transition-all"
                  style={{ background: "rgba(255,255,255,0.02)", border: "2px dashed rgba(255,255,255,0.1)" }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
                  <input type="file" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                  {preview
                    ? <img src={preview} alt="preview" className="h-full w-full object-cover rounded-xl" />
                    : <div className="flex flex-col items-center gap-2 text-zinc-600">
                        <Upload size={22} />
                        <p className="text-xs font-medium">Click or drag to upload</p>
                        <p className="text-[10px]">PNG, JPG up to 10MB</p>
                      </div>
                  }
                </label>
              </Field>

              {/* Tech stack */}
              <div>
                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3">Tech Stack (comma separated)</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {TECH_FIELDS.map(k => (
                    <input key={k} name={k} value={form[k]} onChange={handleChange}
                      placeholder={k.replace(/([A-Z])/g, " $1").trim()}
                      className={inputCls} style={inputStyle}
                      onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                      onBlur={(e) => Object.assign(e.target.style, inputStyle)} />
                  ))}
                </div>
              </div>

              {/* Extra fields */}
              <div>
                <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3">Additional Info (comma separated)</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {EXTRA_FIELDS.map(k => (
                    <input key={k} name={k} value={form[k]} onChange={handleChange}
                      placeholder={k.replace(/([A-Z])/g, " $1").trim()}
                      className={inputCls} style={inputStyle}
                      onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                      onBlur={(e) => Object.assign(e.target.style, inputStyle)} />
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Live Demo URL" name="liveDemo" value={form.liveDemo} onChange={handleChange} placeholder="https://..." />
                <Input label="GitHub URL"    name="github"   value={form.github}   onChange={handleChange} placeholder="https://github.com/..." />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2 border-t border-white/[0.06]">
                <button type="submit" disabled={loading}
                  className="flex-1 py-3 rounded-xl text-sm font-black uppercase tracking-widest text-white transition-all active:scale-95 disabled:opacity-50"
                  style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", boxShadow: "0 0 24px rgba(124,58,237,0.25)" }}>
                  {loading ? "Saving..." : editId ? "Update Project" : "Deploy Project"}
                </button>
                <button type="button" onClick={resetForm}
                  className="px-6 py-3 rounded-xl text-sm font-bold text-zinc-400 hover:text-white transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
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
