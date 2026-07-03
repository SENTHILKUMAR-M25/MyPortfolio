import axios from "axios";
import { useEffect, useState } from "react";
import { MessageSquare, Trash2, Mail, ChevronDown, ChevronUp } from "lucide-react";

const API = (import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com") + "/api/contact";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    axios.get(API)
      .then(r => setContacts(r.data.data))
      .catch(console.error);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    await axios.delete(`${API}/${id}`);
    setContacts(p => p.filter(c => c._id !== id));
  };

  const initials = (name) => name?.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?";

  const COLORS = ["rgba(124,58,237,0.3)","rgba(6,182,212,0.3)","rgba(245,158,11,0.3)","rgba(239,68,68,0.3)","rgba(16,185,129,0.3)"];

  return (
    <div className="min-h-screen p-5 md:p-8" style={{ background: "#030308" }}>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <MessageSquare size={14} className="text-purple-400" />
          <span className="text-[11px] font-bold text-purple-400 uppercase tracking-widest font-mono">Inbox</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">Contacts</h1>
        <p className="text-zinc-600 text-sm mt-0.5">{contacts.length} message{contacts.length !== 1 ? "s" : ""} received</p>
      </div>

      {contacts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
            <Mail size={24} className="text-purple-400" />
          </div>
          <p className="text-zinc-600 text-sm font-mono">No messages yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {contacts.map((c, i) => (
            <div key={c._id}
              className="rounded-2xl overflow-hidden transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>

              <div className="flex items-center gap-4 p-4">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black text-white shrink-0"
                  style={{ background: COLORS[i % COLORS.length] }}>
                  {initials(c.name)}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-white text-sm font-bold">{c.name}</p>
                    <span className="text-[10px] font-mono text-zinc-600">·</span>
                    <a href={`mailto:${c.email}`}
                      className="text-xs text-purple-400 hover:text-purple-300 transition-colors font-mono truncate">
                      {c.email}
                    </a>
                  </div>
                  <p className="text-zinc-500 text-xs mt-0.5 truncate">{c.message}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setExpanded(expanded === c._id ? null : c._id)}
                    className="p-2 rounded-lg text-zinc-500 hover:text-zinc-200 transition-all"
                    style={{ background: "rgba(255,255,255,0.04)" }}>
                    {expanded === c._id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="p-2 rounded-lg text-red-500/60 hover:text-red-400 transition-all"
                    style={{ background: "rgba(239,68,68,0.06)" }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* Expanded message */}
              {expanded === c._id && (
                <div className="px-4 pb-4 pt-0">
                  <div className="rounded-xl p-4 text-sm text-zinc-300 leading-relaxed"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    {c.message}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
