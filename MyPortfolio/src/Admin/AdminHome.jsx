import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Briefcase, MessageSquare, TrendingUp, Activity, ArrowUpRight } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

const CARD_COLORS = [
  { from: "rgba(124,58,237,0.15)", to: "rgba(79,70,229,0.05)", border: "rgba(124,58,237,0.25)", icon: "rgba(124,58,237,0.2)", iconText: "#a78bfa" },
  { from: "rgba(6,182,212,0.12)",  to: "rgba(59,130,246,0.05)", border: "rgba(6,182,212,0.2)",  icon: "rgba(6,182,212,0.15)",  iconText: "#67e8f9" },
];

function StatCard({ title, count, icon: Icon, colorIdx = 0 }) {
  const c = CARD_COLORS[colorIdx];
  return (
    <div className="relative rounded-2xl p-6 overflow-hidden group transition-all duration-300 hover:-translate-y-1"
      style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})`, border: `1px solid ${c.border}` }}>
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${c.from} 0%, transparent 70%)`, filter: "blur(20px)", transform: "translate(30%,-30%)" }} />

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-2">{title}</p>
          <h3 className="text-4xl font-black text-white leading-none">{count}</h3>
          <div className="flex items-center gap-1.5 mt-3">
            <TrendingUp size={11} className="text-emerald-400" />
            <span className="text-[11px] text-zinc-500 font-mono">Live data</span>
          </div>
        </div>
        <div className="p-3 rounded-xl" style={{ background: c.icon }}>
          <Icon size={20} style={{ color: c.iconText }} />
        </div>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-4 py-3 text-sm"
      style={{ background: "#0d0d14", border: "1px solid rgba(124,58,237,0.3)", color: "#fff" }}>
      <p className="text-zinc-400 text-xs mb-1 font-mono">{label}</p>
      <p className="font-black text-purple-400">{payload[0].value} uploads</p>
    </div>
  );
};

export default function Dashboard() {
  const [stats, setStats]       = useState({ projects: 0, contacts: 0 });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading]   = useState(true);

  const getLast6Months = () => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      return { name: d.toLocaleString("default", { month: "short" }), monthIndex: d.getMonth(), year: d.getFullYear() };
    });
  };

  useEffect(() => {
    (async () => {
      try {
        const [projRes, contactRes] = await Promise.all([
          axios.get(`${API}/api/projects`),
          axios.get(`${API}/api/contact`),
        ]);
        const projects = projRes.data;
        const contacts = contactRes.data.data;
        setStats({ projects: projects.length, contacts: contacts.length });
        setChartData(getLast6Months().map((m) => ({
          name: m.name,
          uploads: projects.filter((p) => {
            const d = new Date(p.createdAt);
            return d.getMonth() === m.monthIndex && d.getFullYear() === m.year;
          }).length,
        })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#030308" }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
          <p className="text-zinc-600 text-sm font-mono">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-5 md:p-8" style={{ background: "#030308" }}>

      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity size={14} className="text-purple-400" />
            <span className="text-[11px] font-bold text-purple-400 uppercase tracking-widest font-mono">System Overview</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-zinc-600 text-sm mt-1">Real-time portfolio metrics</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold text-emerald-400"
          style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <StatCard title="Total Projects"   count={stats.projects} icon={Briefcase}     colorIdx={0} />
        <StatCard title="Inbound Contacts" count={stats.contacts} icon={MessageSquare} colorIdx={1} />
      </div>

      {/* Chart */}
      <div className="rounded-2xl p-5 md:p-7"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[11px] font-bold text-zinc-600 uppercase tracking-widest font-mono mb-1">Upload Velocity</p>
            <h2 className="text-base font-black text-white">Project Activity</h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
            <span>Last 6 months</span>
            <ArrowUpRight size={13} className="text-purple-400" />
          </div>
        </div>

        <div className="h-56 md:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 11, fontFamily: "monospace" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 11, fontFamily: "monospace" }} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(124,58,237,0.05)", radius: 8 }} />
              <Bar dataKey="uploads" radius={[6, 6, 0, 0]} maxBarSize={40}>
                {chartData.map((_, i) => (
                  <Cell key={i}
                    fill={i === chartData.length - 1
                      ? "url(#barGradient)"
                      : "rgba(124,58,237,0.2)"}
                  />
                ))}
              </Bar>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
