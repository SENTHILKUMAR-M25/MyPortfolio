import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, User, ShieldCheck, Eye, EyeOff } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (username === "senthil" && password === "Senthil@123") {
        localStorage.setItem("admin", "true");
        toast.success("Welcome back, Senthil.", {
          style: { borderRadius: "12px", background: "#18181b", color: "#fff", border: "1px solid #3f3f46" },
          iconTheme: { primary: "#7c3aed", secondary: "#fff" },
        });
        setTimeout(() => navigate("/admin"), 900);
      } else {
        toast.error("Invalid credentials.", {
          style: { borderRadius: "12px", background: "#18181b", color: "#fff", border: "1px solid #7f1d1d" },
        });
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: "#030308" }}>
      <Toaster position="top-center" />

      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,70,229,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />

      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

      <div className="relative z-10 w-full max-w-sm">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
            style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.2),rgba(79,70,229,0.1))", border: "1px solid rgba(124,58,237,0.3)" }}>
            <ShieldCheck size={26} className="text-purple-400" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white uppercase">
            Access <span className="text-purple-400">Terminal</span>
          </h1>
          <p className="text-zinc-600 text-xs mt-2 font-mono tracking-widest uppercase">SK Portfolio CMS</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-7 space-y-5"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(20px)" }}>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* Username */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Identifier</label>
              <div className="relative group">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin username"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder:text-zinc-700 outline-none transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(124,58,237,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Access Key</label>
              <div className="relative group">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-600 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-10 py-3 rounded-xl text-sm text-white placeholder:text-zinc-700 outline-none transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(124,58,237,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors">
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-black uppercase tracking-widest text-white transition-all active:scale-95 disabled:opacity-60 mt-2"
              style={{ background: loading ? "rgba(124,58,237,0.5)" : "linear-gradient(135deg,#7c3aed,#4f46e5)", boxShadow: "0 0 30px rgba(124,58,237,0.25)" }}
            >
              {loading ? "Authenticating..." : "Authenticate"}
            </button>
          </form>
        </div>

        <p className="text-center text-zinc-700 text-[10px] font-mono mt-6 tracking-widest uppercase">
          Secured · Portfolio Management System
        </p>
      </div>
    </div>
  );
}
