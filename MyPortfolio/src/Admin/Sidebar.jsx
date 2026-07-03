import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, FolderTree, Briefcase, MessageSquare, LogOut, Zap } from "lucide-react";

const NAV = [
  { to: "/admin",          end: true,  icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/category", end: false, icon: FolderTree,      label: "Category"  },
  { to: "/admin/projects", end: false, icon: Briefcase,       label: "Projects"  },
  { to: "/admin/contacts", end: false, icon: MessageSquare,   label: "Contacts"  },
];

export default function Sidebar({ closeSidebar }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/login");
  };

  return (
    <div className="w-64 h-full flex flex-col border-r border-white/[0.06]"
      style={{ background: "rgba(5,5,12,0.98)", backdropFilter: "blur(24px)" }}>

      {/* Brand */}
      <div className="px-6 py-7 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <p className="text-white font-black text-sm tracking-widest uppercase">
              SK<span className="text-purple-400">.Admin</span>
            </p>
            <p className="text-zinc-600 text-[10px] font-mono tracking-wider">Portfolio CMS</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-3 mb-3">Navigation</p>
        {NAV.map(({ to, end, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={closeSidebar}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                isActive
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.04]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute inset-0 rounded-xl"
                    style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.2),rgba(79,70,229,0.1))", border: "1px solid rgba(124,58,237,0.25)" }}
                  />
                )}
                <div className={`relative z-10 p-1.5 rounded-lg transition-all ${isActive ? "text-purple-400" : "text-zinc-600 group-hover:text-zinc-300"}`}>
                  <Icon size={16} />
                </div>
                <span className="relative z-10 tracking-wide">{label}</span>
                {isActive && (
                  <div className="relative z-10 ml-auto w-1.5 h-1.5 rounded-full bg-purple-400" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4 border-t border-white/[0.06] space-y-2">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
            style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)" }}>
            S
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-bold truncate">Senthil Kumar</p>
            <p className="text-zinc-600 text-[10px] font-mono">Administrator</p>
          </div>
          <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-500/[0.06] transition-all text-sm font-semibold group"
        >
          <LogOut size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="tracking-wide">Sign Out</span>
        </button>
      </div>
    </div>
  );
}
