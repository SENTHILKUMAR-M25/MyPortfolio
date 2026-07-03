import { useEffect, useState } from "react";
import axios from "axios";
import { FolderTree, Trash2, X, Plus, Tag, Pencil } from "lucide-react";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000") + "/api/category";

const inputCls = "w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder:text-zinc-700 outline-none transition-all";
const inputStyle = { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" };
const focusStyle = { borderColor: "rgba(124,58,237,0.5)" };

const PALETTE = ["#7c3aed","#0891b2","#d97706","#dc2626","#059669","#db2777"];

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [open,    setOpen]    = useState(false);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null); // null = create mode, object = edit mode
  const [form,    setForm]    = useState({ name: "", description: "" });

  const fetchCategories = () =>
    axios.get(API).then(r => setCategories(r.data)).catch(console.error);

  useEffect(() => { fetchCategories(); }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", description: "" });
    setOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description || "" });
    setOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) {
        await axios.put(`${API}/${editing.categoryId}`, form);
      } else {
        await axios.post(API, form);
      }
      setForm({ name: "", description: "" });
      setEditing(null);
      setOpen(false);
      fetchCategories();
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    await axios.delete(`${API}/${id}`);
    fetchCategories();
  };

  return (
    <div className="min-h-screen p-5 md:p-8" style={{ background: "#030308" }}>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Tag size={14} className="text-purple-400" />
            <span className="text-[11px] font-bold text-purple-400 uppercase tracking-widest font-mono">Taxonomy</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">Categories</h1>
          <p className="text-zinc-600 text-sm mt-0.5">{categories.length} categor{categories.length !== 1 ? "ies" : "y"} defined</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all active:scale-95"
          style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", boxShadow: "0 0 24px rgba(124,58,237,0.3)" }}
        >
          <Plus size={16} /> Add Category
        </button>
      </div>

      {/* Grid */}
      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
            <FolderTree size={24} className="text-purple-400" />
          </div>
          <p className="text-zinc-600 text-sm font-mono">No categories yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => {
            const color = PALETTE[i % PALETTE.length];
            return (
              <div key={cat.categoryId}
                className="group relative rounded-2xl p-5 overflow-hidden transition-all duration-300 hover:-translate-y-1"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>

                {/* Decorative bg icon */}
                <FolderTree
                  className="absolute -right-3 -bottom-3 transition-all duration-300 group-hover:scale-110"
                  size={80}
                  style={{ color: `${color}18` }}
                />

                {/* Color accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />

                <div className="relative z-10">
                  {/* Icon + ID */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                      <FolderTree size={16} style={{ color }} />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: `${color}99` }}>
                      {cat.categoryId}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3 min-h-[48px]">
                    {cat.description || "No description provided."}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-5">
                    <button
                      onClick={() => openEdit(cat)}
                      className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-500/50 hover:text-purple-400 transition-colors uppercase tracking-wider"
                    >
                      <Pencil size={12} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat.categoryId)}
                      className="flex items-center gap-1.5 text-[11px] font-bold text-red-500/50 hover:text-red-400 transition-colors uppercase tracking-wider"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}>
          <div className="w-full max-w-md rounded-2xl overflow-hidden"
            style={{ background: "#0a0a12", border: "1px solid rgba(255,255,255,0.08)" }}>

            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
              <h2 className="text-base font-black text-white uppercase tracking-tight">
                {editing ? "Edit" : "New"} <span className="text-purple-400">Category</span>
              </h2>
              <button onClick={() => { setOpen(false); setEditing(null); }}
                className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-all">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Label</label>
                <input
                  name="name" value={form.name} onChange={handleChange}
                  placeholder="e.g. E-Commerce" required
                  className={inputCls} style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Description</label>
                <textarea
                  name="description" value={form.description} onChange={handleChange}
                  placeholder="Describe the scope of this category..."
                  rows={4}
                  className={`${inputCls} resize-none`} style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading}
                  className="flex-1 py-3 rounded-xl text-sm font-black uppercase tracking-widest text-white transition-all active:scale-95 disabled:opacity-50"
                  style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", boxShadow: "0 0 20px rgba(124,58,237,0.25)" }}>
                  {loading ? "Saving..." : editing ? "Update Category" : "Save Category"}
                </button>
                <button type="button" onClick={() => { setOpen(false); setEditing(null); }}
                  className="px-5 py-3 rounded-xl text-sm font-bold text-zinc-400 hover:text-white transition-all"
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
