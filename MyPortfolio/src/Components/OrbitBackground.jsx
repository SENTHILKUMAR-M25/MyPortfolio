import React, { useEffect, useRef, useState, useMemo } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiJavascript, SiTypescript,
  SiNodedotjs, SiExpress, SiFirebase, SiMongodb,
  SiMysql, SiTailwindcss, SiGit, SiGithub,
} from "react-icons/si";

/* ─────────────────────────────────────────────
   All 12 logos — orbit index tells which ring
───────────────────────────────────────────── */
const ALL_LOGOS = [
  { Icon: SiReact,       color: "#61dafb", orbit: 0, angle: 0   },
  { Icon: SiTypescript,  color: "#3178c6", orbit: 0, angle: 90  },
  { Icon: SiJavascript,  color: "#f7df1e", orbit: 0, angle: 180 },
  { Icon: SiTailwindcss, color: "#06b6d4", orbit: 0, angle: 270 },
  { Icon: SiNextdotjs,   color: "#ffffff", orbit: 1, angle: 45  },
  { Icon: SiNodedotjs,   color: "#339933", orbit: 1, angle: 165 },
  { Icon: SiExpress,     color: "#aaaaaa", orbit: 1, angle: 285 },
  { Icon: SiMongodb,     color: "#47a248", orbit: 2, angle: 20  },
  { Icon: SiFirebase,    color: "#ffca28", orbit: 2, angle: 110 },
  { Icon: SiMysql,       color: "#4479a1", orbit: 2, angle: 200 },
  { Icon: SiGit,         color: "#f05032", orbit: 2, angle: 290 },
  { Icon: SiGithub,      color: "#e2e8f0", orbit: 2, angle: 350 },
];

/* ─────────────────────────────────────────────
   Derive all responsive values from container w/h
───────────────────────────────────────────── */
function getConfig(w, h) {
  const isMobile  = w < 640;
  const isTablet  = w >= 640 && w < 1024;
  // isDesktop = w >= 1024

  // True center on all devices
  const cx = w / 2;
  const cy = h / 2;

  // Orbit radii: rx as fraction of w, ry as fraction of h
  // Mobile: tighter, only 2 orbits shown
  // Tablet: 2 orbits
  // Desktop: 3 orbits
  const orbits = isMobile
    ? [
        { rx: w * 0.30, ry: h * 0.18, speed: 16, dir:  1, color: "#6366f1" },
        { rx: w * 0.44, ry: h * 0.26, speed:  9, dir: -1, color: "#8b5cf6" },
      ]
    : isTablet
    ? [
        { rx: w * 0.26, ry: h * 0.22, speed: 16, dir:  1, color: "#6366f1" },
        { rx: w * 0.40, ry: h * 0.34, speed:  9, dir: -1, color: "#8b5cf6" },
      ]
    : [
        { rx: w * 0.22, ry: h * 0.28, speed: 18, dir:  1, color: "#6366f1" },
        { rx: w * 0.34, ry: h * 0.40, speed: 11, dir: -1, color: "#8b5cf6" },
        { rx: w * 0.46, ry: h * 0.50, speed:  7, dir:  1, color: "#06b6d4" },
      ];

  // Only show logos for the orbits that exist
  const maxOrbit = orbits.length - 1;
  const logos = ALL_LOGOS.filter((l) => l.orbit <= maxOrbit);

  // Logo icon box size
  const logoSize  = isMobile ? 28 : isTablet ? 32 : 36;
  const iconSize  = isMobile ? 14 : isTablet ? 16 : 18;

  // Core orb size
  const coreSize  = isMobile ? 18 : isTablet ? 22 : 28;
  const glowSize  = isMobile ? 70 : isTablet ? 90 : 120;

  // Particle / star counts
  const starCount     = isMobile ? 30 : 60;
  const particleCount = isMobile ? 12 : 28;

  return { cx, cy, orbits, logos, logoSize, iconSize, coreSize, glowSize, starCount, particleCount };
}

/* ── Shooting star ── */
function ShootingStar({ delay, top, width, angle }) {
  return (
    <motion.div
      className="absolute h-px rounded-full pointer-events-none"
      style={{
        top: `${top}%`,
        left: "-10%",
        width,
        background: "linear-gradient(90deg, transparent, rgba(148,163,184,0.8), transparent)",
        rotate: `${angle}deg`,
      }}
      initial={{ x: 0, opacity: 0 }}
      animate={{ x: "120vw", opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 1.2,
        delay,
        repeat: Infinity,
        repeatDelay: 8 + delay * 2,
        ease: "easeIn",
      }}
    />
  );
}

/* ── Floating particle ── */
function Particle({ x, y, size, duration, delay, color }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color }}
      animate={{ y: [0, -24, 0], opacity: [0.15, 0.5, 0.15], scale: [1, 1.3, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Energy pulse ring ── */
function PulseRing({ delay, size }) {
  return (
    <motion.div
      className="absolute rounded-full border pointer-events-none"
      style={{
        width: size, height: size,
        borderColor: "rgba(99,102,241,0.45)",
        left: "50%", top: "50%",
        x: "-50%", y: "-50%",
      }}
      initial={{ scale: 0.3, opacity: 0.8 }}
      animate={{ scale: 2.6, opacity: 0 }}
      transition={{ duration: 2.8, delay, repeat: Infinity, repeatDelay: 0.8, ease: "easeOut" }}
    />
  );
}

/* ── Single orbiting logo ── */
function OrbitLogo({ logo, orbit, cx, cy, elapsed, logoSize, iconSize }) {
  const { Icon, color, angle: initAngle } = logo;
  const { rx, ry, speed, dir } = orbit;

  const deg = initAngle + elapsed * speed * dir;
  const rad = (deg * Math.PI) / 180;

  const x = cx + rx * Math.cos(rad);
  const y = cy + ry * Math.sin(rad);

  const depth   = Math.sin(rad);
  const scale   = 0.70 + 0.40 * ((depth + 1) / 2);
  const opacity = 0.45 + 0.55 * ((depth + 1) / 2);
  const zIndex  = depth > 0 ? 20 : 10;

  return (
    <div
      className="absolute flex items-center justify-center rounded-xl pointer-events-none"
      style={{
        left: x,
        top: y,
        width: logoSize,
        height: logoSize,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        zIndex,
        background: `${color}12`,
        border: `1px solid ${color}30`,
        backdropFilter: "blur(6px)",
        boxShadow: `0 0 10px ${color}40, 0 0 20px ${color}18`,
        transition: "none",
        willChange: "transform, opacity",
      }}
    >
      <Icon style={{ color, fontSize: iconSize }} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function OrbitBackground({ mouseX: rawMouseX, mouseY: rawMouseY }) {
  const containerRef = useRef(null);
  const [size, setSize]       = useState({ w: 1280, h: 720 });
  const [elapsed, setElapsed] = useState(0);
  const rafRef   = useRef(null);
  const startRef = useRef(null);

  /* Measure parent hero section */
  useEffect(() => {
    const update = () => {
      const parent = containerRef.current?.parentElement;
      if (!parent) return;
      setSize({ w: parent.offsetWidth, h: parent.offsetHeight });
    };
    update();
    const ro = new ResizeObserver(update);
    const target = containerRef.current?.parentElement;
    if (target) ro.observe(target);
    return () => ro.disconnect();
  }, []);

  /* RAF loop */
  useEffect(() => {
    const tick = (ts) => {
      if (!startRef.current) startRef.current = ts;
      setElapsed((ts - startRef.current) / 1000);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* Parallax */
  const springX  = useSpring(rawMouseX ?? 0, { stiffness: 30, damping: 20 });
  const springY  = useSpring(rawMouseY ?? 0, { stiffness: 30, damping: 20 });
  const bgShiftX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const bgShiftY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  /* Derive all config from current size */
  const cfg = useMemo(() => getConfig(size.w, size.h), [size.w, size.h]);
  const { cx, cy, orbits, logos, logoSize, iconSize, coreSize, glowSize, starCount, particleCount } = cfg;

  /* Stable random data — regenerate only when counts change */
  const stars = useMemo(() =>
    Array.from({ length: starCount }, (_, i) => ({
      id: i,
      x: (i * 137.5) % 100,           // golden-angle spread, deterministic
      y: (i * 97.3)  % 100,
      size: 0.6 + (i % 5) * 0.3,
      opacity: 0.15 + (i % 4) * 0.1,
      duration: 2 + (i % 5),
      delay: (i % 7) * 0.7,
    })), [starCount]);

  const particles = useMemo(() =>
    Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: (i * 83.7) % 100,
      y: (i * 61.1) % 100,
      size: 1.5 + (i % 3),
      duration: 4 + (i % 4),
      delay: (i % 6) * 0.6,
      color: ["rgba(99,102,241,0.55)", "rgba(139,92,246,0.55)", "rgba(6,182,212,0.45)", "rgba(148,163,184,0.35)"][i % 4],
    })), [particleCount]);

  const shootingStars = useMemo(() => [
    { delay: 2,  top: 12, width: 120, angle: 14 },
    { delay: 9,  top: 28, width: 90,  angle: 18 },
    { delay: 16, top: 8,  width: 150, angle: 10 },
  ], []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>

      {/* ── Layer 1: Gradient background ── */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 80% 60% at 50% 40%, #0d1b3e 0%, #020617 55%, #000000 100%)",
      }} />
      <motion.div className="absolute inset-0 pointer-events-none" style={{ x: bgShiftX, y: bgShiftY }}>
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 60% 50% at 30% 30%, rgba(99,102,241,0.08) 0%, transparent 60%)",
        }} />
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 50% 40% at 70% 70%, rgba(6,182,212,0.06) 0%, transparent 60%)",
        }} />
      </motion.div>

      {/* ── Layer 2: Stars + particles + shooting stars ── */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((s) => (
          <motion.div
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, opacity: s.opacity }}
            animate={{ opacity: [s.opacity, s.opacity * 0.25, s.opacity] }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        {particles.map((p) => <Particle key={p.id} {...p} />)}
        {shootingStars.map((s, i) => <ShootingStar key={i} {...s} />)}
      </div>

      {/* ── Layer 3: SVG orbit rings ── */}
      <svg
        className="absolute inset-0 pointer-events-none"
        width={size.w}
        height={size.h}
        style={{ zIndex: 5, overflow: "visible" }}
      >
        <defs>
          {orbits.map((_, i) => (
            <filter key={i} id={`og${i}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          ))}
        </defs>
        {orbits.map((o, i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={o.rx}
            ry={o.ry}
            fill="none"
            stroke={o.color}
            strokeWidth="0.8"
            strokeOpacity="0.22"
            filter={`url(#og${i})`}
            strokeDasharray="5 9"
          />
        ))}
      </svg>

      {/* ── Layer 4: Orbiting logos ── */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 15 }}>
        {logos.map((logo, i) => (
          <OrbitLogo
            key={i}
            logo={logo}
            orbit={orbits[logo.orbit]}
            cx={cx}
            cy={cy}
            elapsed={elapsed}
            logoSize={logoSize}
            iconSize={iconSize}
          />
        ))}
      </div>

      {/* ── Layer 5: Center energy core ── */}
      <div
        className="absolute pointer-events-none"
        style={{ left: cx, top: cy, transform: "translate(-50%,-50%)", zIndex: 18 }}
      >
        <PulseRing delay={0}   size={coreSize * 2} />
        <PulseRing delay={1.4} size={coreSize * 2} />
        <PulseRing delay={2.8} size={coreSize * 2} />

        {/* Soft glow halo */}
        <div className="absolute rounded-full" style={{
          width: glowSize, height: glowSize,
          left: "50%", top: "50%",
          transform: "translate(-50%,-50%)",
          background: "radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(139,92,246,0.12) 40%, transparent 70%)",
          filter: "blur(10px)",
        }} />

        {/* Core orb */}
        <motion.div
          className="relative rounded-full"
          style={{
            width: coreSize, height: coreSize,
            background: "radial-gradient(circle at 35% 35%, #a5b4fc, #6366f1 50%, #4338ca)",
            boxShadow: "0 0 20px rgba(99,102,241,0.9), 0 0 40px rgba(99,102,241,0.4)",
          }}
          animate={{
            scale: [1, 1.18, 1],
            boxShadow: [
              "0 0 20px rgba(99,102,241,0.9), 0 0 40px rgba(99,102,241,0.4)",
              "0 0 28px rgba(139,92,246,1),   0 0 56px rgba(139,92,246,0.5)",
              "0 0 20px rgba(99,102,241,0.9), 0 0 40px rgba(99,102,241,0.4)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ── Vignette ── */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 25%, rgba(2,6,23,0.45) 65%, rgba(2,6,23,0.82) 100%)",
        zIndex: 19,
      }} />

      {/* Desktop: fade left so text is readable */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{
        background: "linear-gradient(90deg, rgba(2,6,23,0.90) 0%, rgba(2,6,23,0.65) 32%, transparent 58%)",
        zIndex: 19,
      }} />

      {/* Mobile/tablet: fade top + bottom */}
      <div className="absolute inset-0 pointer-events-none lg:hidden" style={{
        background: "linear-gradient(180deg, rgba(2,6,23,0.80) 0%, rgba(2,6,23,0.35) 35%, rgba(2,6,23,0.35) 65%, rgba(2,6,23,0.80) 100%)",
        zIndex: 19,
      }} />
    </div>
  );
}
