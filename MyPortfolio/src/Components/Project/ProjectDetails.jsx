// import { useParams, Link } from "react-router-dom";
// import { motion, useScroll, useSpring } from "framer-motion";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   ExternalLink,
//   Github,
//   ArrowLeft,
//   Terminal,
//   Cpu,
//   Layers,
//   Sparkles,
//   Users,
//   Target,
//   Code2,
//   Server,
//   Database,
//   Shield,
//   Globe,
//   Box,
//   Palette,
//   Zap,
//   ChevronRight,
//   CheckCircle2,
//   Lightbulb,
//   ArrowUpRight,
//   ImageIcon,
// } from "lucide-react";
// import projects from "./Projectdata";

// /* ── Constants ────────────────────────────────────────────────────────── */
// const BASE_URL = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

// /* ── Helpers ──────────────────────────────────────────────────────────── */
// const safeArray = (data) => {
//   if (!data) return [];
//   return Array.isArray(data) ? data : typeof data === "string" ? data.split(",") : [];
// };

// const getProjectThumbnail = (project) => {
//   if (!project) return null;
//   if (project.thumbnail?.url) return project.thumbnail.url;
//   if (project.image) {
//     const img = project.image;
//     if (typeof img === "object" && img?.default) return img.default;
//     if (typeof img === "object" && img?.src) return img.src;
//     if (typeof img === "string") {
//       if (img.startsWith("http")) return img;
//       if (img.startsWith("/uploads")) return img;
//       return img;
//     }
//   }
//   return null;
// };

// /* ── Framer Motion Variants ──────────────────────────────────────────── */
// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.1, delayChildren: 0.15 },
//   },
// };

// const scaleIn = {
//   hidden: { opacity: 0, scale: 0.9 },
//   visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
// };

// const slideInRight = {
//   hidden: { opacity: 0, x: 30 },
//   visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
// };

// /* ── Tech category config ─────────────────────────────────────────────── */
// const TECH_CATEGORIES = [
//   { key: "frontend", label: "Frontend", icon: Code2, color: "#8b5cf6", bgColor: "rgba(139,92,246,0.08)", borderColor: "rgba(139,92,246,0.2)" },
//   { key: "backend", label: "Backend", icon: Server, color: "#06b6d4", bgColor: "rgba(6,182,212,0.08)", borderColor: "rgba(6,182,212,0.2)" },
//   { key: "database", label: "Database", icon: Database, color: "#f59e0b", bgColor: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.2)" },
//   { key: "aiModel", label: "AI / Models", icon: Cpu, color: "#10b981", bgColor: "rgba(16,185,129,0.08)", borderColor: "rgba(16,185,129,0.2)" },
//   { key: "payment", label: "Payment", icon: Zap, color: "#ec4899", bgColor: "rgba(236,72,153,0.08)", borderColor: "rgba(236,72,153,0.2)" },
//   { key: "apiIntegration", label: "APIs", icon: Globe, color: "#3b82f6", bgColor: "rgba(59,130,246,0.08)", borderColor: "rgba(59,130,246,0.2)" },
//   { key: "tooling", label: "Tools", icon: Box, color: "#a855f7", bgColor: "rgba(168,85,247,0.08)", borderColor: "rgba(168,85,247,0.2)" },
//   { key: "stateManagement", label: "State Mgmt", icon: Layers, color: "#14b8a6", bgColor: "rgba(20,184,166,0.08)", borderColor: "rgba(20,184,166,0.2)" },
//   { key: "visualization", label: "Visualization", icon: Palette, color: "#f97316", bgColor: "rgba(249,115,22,0.08)", borderColor: "rgba(249,115,22,0.2)" },
// ];

// /* ── Section Header ───────────────────────────────────────────────────── */
// function SectionHeader({ icon: Icon, label, title, description, color = "#531F8F" }) {
//   return (
//     <motion.div variants={fadeInUp} className="mb-10">
//       <div className="flex items-center gap-3 mb-4">
//         <div
//           className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
//           style={{
//             background: `${color}15`,
//             border: `1px solid ${color}30`,
//             color,
//           }}
//         >
//           {Icon && <Icon size={11} />}
//           {label}
//         </div>
//         <div
//           className="h-px flex-1 max-w-[120px]"
//           style={{ background: `linear-gradient(90deg, ${color}50, transparent)` }}
//         />
//       </div>
//       {title && (
//         <h2
//           className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-white"
//           dangerouslySetInnerHTML={{ __html: title }}
//         />
//       )}
//       {description && (
//         <p className="mt-3 text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed">
//           {description}
//         </p>
//       )}
//     </motion.div>
//   );
// }

// /* ── Hero Section ─────────────────────────────────────────────────────── */
// function HeroSection({ project }) {
//   const imgUrl = getProjectThumbnail(project);
//   const [imgFailed, setImgFailed] = useState(false);

//   return (
//     <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-end overflow-hidden">
//       {/* Background Image */}
//       {imgUrl && !imgFailed && (
//         <motion.div
//           initial={{ scale: 1.2, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 1.5, ease: "easeOut" }}
//           className="absolute inset-0"
//         >
//           <img
//             src={imgUrl}
//             alt={project.title}
//             className="w-full h-full object-cover"
//             loading="lazy"
//             onError={() => setImgFailed(true)}
//           />
//         </motion.div>
//       )}

//       {/* Fallback gradient background when no image or image failed */}
//       {(!imgUrl || imgFailed) && (
//         <div
//           className="absolute inset-0 flex items-center justify-center"
//           style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(83,31,143,0.15), #030308 70%)" }}
//         >
//           <ImageIcon size={64} style={{ color: "rgba(83,31,143,0.2)" }} />
//         </div>
//       )}

//       {/* Dark gradient layers */}
//       <div className="absolute inset-0 bg-gradient-to-t from-[#030308] via-[#030308]/85 to-[#030308]/30" />
//       <div className="absolute inset-0 bg-gradient-to-r from-[#030308]/60 via-transparent to-[#030308]/40" />

//       {/* Subtle grid overlay */}
//       <div
//         className="absolute inset-0 opacity-40"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(83,31,143,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(83,31,143,0.06) 1px, transparent 1px)",
//           backgroundSize: "60px 60px",
//         }}
//       />

//       {/* Purple glow */}
//       <div
//         className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
//         style={{
//           background: "radial-gradient(ellipse at center, rgba(83,31,143,0.15) 0%, transparent 70%)",
//         }}
//       />

//       {/* Content */}
//       <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
//         {/* Back link */}
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="mb-6 md:mb-8"
//         >
//           <Link
//             to="/project"
//             className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:gap-3"
//             style={{ color: "#8b5cf6" }}
//           >
//             <ArrowLeft size={14} />
//             Back to Projects
//           </Link>
//         </motion.div>

//         {/* Category badge */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.3 }}
//           className="mb-5"
//         >
//           <span
//             className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
//             style={{
//               background: "rgba(83,31,143,0.15)",
//               border: "1px solid rgba(139,92,246,0.3)",
//               color: "#c4b5fd",
//               backdropFilter: "blur(12px)",
//             }}
//           >
//             <Sparkles size={10} />
//             {project.category || "Case Study"}
//           </span>
//         </motion.div>

//         {/* Title */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
//           className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tighter text-white max-w-4xl mb-4"
//         >
//           {project.title}
//           <span
//             className="inline-block ml-2"
//             style={{
//               background: "linear-gradient(135deg, #8b5cf6, #531F8F, #c4b5fd)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               backgroundClip: "text",
//             }}
//           >
//             .
//           </span>
//         </motion.h1>

//         {/* Tagline */}
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.55 }}
//           className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-8"
//         >
//           {project.shortDesc}
//         </motion.p>

//         {/* Action buttons */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.7 }}
//           className="flex flex-wrap items-center gap-4"
//         >
//           {project.liveDemo && project.liveDemo !== "#" && (
//             <motion.a
//               href={project.liveDemo}
//               target="_blank"
//               rel="noreferrer"
//               whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(83,31,143,0.5)" }}
//               whileTap={{ scale: 0.97 }}
//               className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-white overflow-hidden transition-all duration-300"
//               style={{ background: "#531F8F" }}
//             >
//               <span
//                 className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                 style={{
//                   background: "linear-gradient(135deg, #531F8F, #8b5cf6, #531F8F)",
//                   backgroundSize: "200% 200%",
//                 }}
//               />
//               <span className="relative flex items-center gap-2.5">
//                 <ExternalLink size={16} />
//                 Live Demo
//                 <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//               </span>
//             </motion.a>
//           )}

//           {project.github && project.github !== "#" && (
//             <motion.a
//               href={project.github}
//               target="_blank"
//               rel="noreferrer"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.97 }}
//               className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-300"
//               style={{
//                 background: "rgba(255,255,255,0.05)",
//                 border: "1px solid rgba(255,255,255,0.1)",
//                 color: "#e4e4e7",
//               }}
//             >
//               <Github size={16} />
//               Source Code
//             </motion.a>
//           )}
//         </motion.div>

//         {/* Scroll indicator */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.2, duration: 0.8 }}
//           className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
//         >
//           <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-600">
//             Scroll
//           </span>
//           <motion.div
//             animate={{ y: [0, 6, 0] }}
//             transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
//             className="w-px h-6"
//             style={{ background: "linear-gradient(to bottom, #531F8F, transparent)" }}
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// /* ── Project Overview ─────────────────────────────────────────────────── */
// function ProjectOverview({ project }) {
//   const highlights = [
//     { icon: Target, label: "Purpose", text: "Solve real-world problems through modern web technologies and thoughtful UX design." },
//     { icon: Zap, label: "Key Functionalities", text: project.modules ? `${Object.keys(project.modules).length} core modules delivering end-to-end functionality.` : "Feature-rich implementation with modern tooling." },
//     { icon: CheckCircle2, label: "Business Value", text: "Designed for scalability, maintainability, and measurable impact on end-users." },
//   ];

//   return (
//     <motion.section
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       className="py-16 md:py-24"
//     >
//       <SectionHeader
//         icon={Terminal}
//         label="Overview"
//         title="Project <span style='color: #8b5cf6;'>Overview</span>"
//         description="A deep dive into the project's purpose, architecture, and the value it delivers."
//       />

//       <div className="  mb-12">
//         {/* Detailed Description */}
//         <motion.div variants={fadeInUp} className="relative">
//           <div
//             className="p-6 md:p-8 rounded-2xl h-full"
//             style={{
//               background: "linear-gradient(135deg, rgba(83,31,143,0.05) 0%, rgba(10,10,15,0.8) 100%)",
//               border: "1px solid rgba(255,255,255,0.06)",
//             }}
//           >
//             <div className="flex items-center gap-2 mb-5">
//               <div className="w-2 h-2 rounded-full" style={{ background: "#8b5cf6" }} />
//               <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500">
//                 Detailed Description
//               </span>
//             </div>
//             <p className="text-zinc-300 text-sm md:text-base leading-[1.8]">
//               {project.detailedDesc}
//             </p>
//           </div>
//         </motion.div>

//         {/* Highlights Cards */}
//         <motion.div variants={fadeInUp} className=" flex gap-2 flex-2 justify-evenly  space-y-4">
//           {highlights.map((item, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ x: 5, borderColor: "rgba(139,92,246,0.3)" }}
//               className="flex items-start gap-4 p-5 rounded-xl transition-all duration-300"
//               style={{
//                 background: "rgba(255,255,255,0.02)",
//                 border: "1px solid rgba(255,255,255,0.06)",
//               }}
//             >
//               <div
//                 className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
//                 style={{ background: "rgba(83,31,143,0.12)" }}
//               >
//                 <item.icon size={18} style={{ color: "#8b5cf6" }} />
//               </div>
//               <div>
//                 <h4 className="text-sm font-bold text-white mb-1">{item.label}</h4>
//                 <p className="text-xs text-zinc-500 leading-relaxed">{item.text}</p>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>

//       {/* Business Logic / UI Highlights */}
//       {(safeArray(project.businessLogicSimulation).length > 0 || safeArray(project.uiHighlights).length > 0) && (
//         <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-6">
//           {safeArray(project.businessLogicSimulation).length > 0 && (
//             <div
//               className="p-6 rounded-xl"
//               style={{
//                 background: "rgba(16,185,129,0.03)",
//                 border: "1px solid rgba(16,185,129,0.1)",
//               }}
//             >
//               <h4 className="text-xs font-mono font-bold uppercase tracking-widest mb-4" style={{ color: "#10b981" }}>
//                 <Zap size={12} className="inline mr-2" />
//                 Business Logic
//               </h4>
//               <ul className="space-y-2.5">
//                 {safeArray(project.businessLogicSimulation).map((item, i) => (
//                   <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-400">
//                     <span style={{ color: "#10b981" }}>▹</span>
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {safeArray(project.uiHighlights).length > 0 && (
//             <div
//               className="p-6 rounded-xl"
//               style={{
//                 background: "rgba(139,92,246,0.03)",
//                 border: "1px solid rgba(139,92,246,0.1)",
//               }}
//             >
//               <h4 className="text-xs font-mono font-bold uppercase tracking-widest mb-4" style={{ color: "#8b5cf6" }}>
//                 <Palette size={12} className="inline mr-2" />
//                 UI / Design Highlights
//               </h4>
//               <ul className="space-y-2.5">
//                 {safeArray(project.uiHighlights).map((item, i) => (
//                   <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-400">
//                     <span style={{ color: "#8b5cf6" }}>▹</span>
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </motion.div>
//       )}
//     </motion.section>
//   );
// }

// /* ── Target Users ─────────────────────────────────────────────────────── */
// function TargetUsersSection({ project }) {
//   const users = safeArray(project.targetUsers);
//   if (users.length === 0) return null;

//   const needs = [
//     "Seamless, intuitive user experience",
//     "Reliable and performant application",
//     "Modern, accessible interface design",
//     "Scalable solution for growing demands",
//   ];

//   return (
//     <motion.section
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       className="py-16 md:py-24"
//       style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
//     >
//       <SectionHeader
//         icon={Users}
//         label="Audience"
//         title="Target <span style='color: #8b5cf6;'>Users</span>"
//         description="Who this project is built for and how it addresses their specific needs."
//       />

//       <div className="grid lg:grid-cols-2 gap-8">
//         {/* User Personas */}
//         <motion.div variants={fadeInUp}>
//           <div className="flex items-center gap-2 mb-6">
//             <Target size={14} style={{ color: "#8b5cf6" }} />
//             <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
//               Primary Audience
//             </span>
//           </div>
//           <div className="">
//             {users.map((user, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ y: -3, borderColor: "rgba(139,92,246,0.3)" }}
//                 className="flex items-center gap-3 p-4 rounded-xl transition-all duration-300"
//                 style={{
//                   background: "rgba(255,255,255,0.02)",
//                   border: "1px solid rgba(255,255,255,0.06)",
//                 }}
//               >
//                 <div
//                   className="flex-shrink-0  rounded-lg flex items-center justify-center text-xs font-bold"
//                   style={{
//                     background: "rgba(83,31,143,0.15)",
//                     color: "#c4b5fd",
//                   }}
//                 >
//                   {(i + 1).toString().padStart(2, "0")}
//                 </div>
//                 <span className="text-sm text-zinc-300 font-medium">{user}</span>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Needs & Solutions */}
//         <motion.div variants={fadeInUp}>
//           <div className="flex items-center gap-2 mb-6">
//             <Lightbulb size={14} style={{ color: "#f59e0b" }} />
//             <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
//               How We Solve
//             </span>
//           </div>
//           <div className="space-y-3">
//             {needs.map((need, i) => (
//               <motion.div
//                 key={i}
//                 variants={slideInRight}
//                 className="flex items-start gap-3 p-4 rounded-xl"
//                 style={{
//                   background: "rgba(255,255,255,0.02)",
//                   border: "1px solid rgba(255,255,255,0.05)",
//                 }}
//               >
//                 <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: "#10b981" }} />
//                 <div>
//                   <p className="text-sm text-zinc-300">{need}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// }

// /* ── Technology Stack ─────────────────────────────────────────────────── */
// function TechStackSection({ project }) {
//   const techStack = project.techStack || {};

//   // Collect all non-empty categories
//   const availableCategories = TECH_CATEGORIES.filter(
//     (cat) => safeArray(techStack[cat.key]).length > 0
//   );

//   if (availableCategories.length === 0 && safeArray(techStack.frontend).length === 0) return null;

//   return (
//     <motion.section
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       className="py-16 md:py-24"
//       style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
//     >
//       <SectionHeader
//         icon={Cpu}
//         label="Technology"
//         title="Technology <span style='color: #8b5cf6;'>Stack</span>"
//         description="The tools, frameworks, and technologies powering this project."
//       />

//       <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//         {availableCategories.map((cat) => {
//           const items = safeArray(techStack[cat.key]);
//           return (
//             <motion.div
//               key={cat.key}
//               whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
//               className="group p-5 rounded-xl transition-all duration-300"
//               style={{
//                 background: cat.bgColor,
//                 border: `1px solid ${cat.borderColor}`,
//               }}
//             >
//               {/* Category header */}
//               <div className="flex items-center gap-2.5 mb-4 pb-3" style={{ borderBottom: `1px solid ${cat.borderColor}` }}>
//                 <div
//                   className="w-8 h-8 rounded-lg flex items-center justify-center"
//                   style={{ background: `${cat.color}15` }}
//                 >
//                   <cat.icon size={15} style={{ color: cat.color }} />
//                 </div>
//                 <span className="text-[11px] font-mono font-bold uppercase tracking-wider" style={{ color: cat.color }}>
//                   {cat.label}
//                 </span>
//               </div>

//               {/* Tech items */}
//               <div className="flex flex-wrap gap-2">
//                 {items.map((tech, i) => (
//                   <span
//                     key={i}
//                     className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-all duration-200"
//                     style={{
//                       background: `${cat.color}10`,
//                       color: cat.color,
//                       border: `1px solid ${cat.color}20`,
//                     }}
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           );
//         })}
//       </motion.div>
//     </motion.section>
//   );
// }

// /* ── Modules & Features ───────────────────────────────────────────────── */
// function ModulesSection({ project }) {
//   if (!project.modules) return null;

//   const moduleEntries = Object.entries(project.modules);

//   return (
//     <motion.section
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       className="py-16 md:py-24"
//       style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
//     >
//       <SectionHeader
//         icon={Layers}
//         label="Modules"
//         title="Core <span style='color: #8b5cf6;'>Modules</span> &amp; Features"
//         description="Every module is designed with purpose — explore the key features below."
//       />

//       <div className="space-y-8">
//         {moduleEntries.map(([key, module], i) => (
//           <motion.div
//             key={key}
//             variants={fadeInUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//           >
//             <div
//               className="p-6 md:p-8 rounded-2xl transition-all duration-500"
//               style={{
//                 background: "linear-gradient(135deg, rgba(83,31,143,0.03) 0%, rgba(10,10,15,0.6) 100%)",
//                 border: "1px solid rgba(255,255,255,0.06)",
//               }}
//             >
//               {/* Module Header */}
//               <div className="flex items-center gap-4 mb-6">
//                 <div
//                   className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black font-mono"
//                   style={{
//                     background: "rgba(83,31,143,0.15)",
//                     color: "#8b5cf6",
//                     border: "1px solid rgba(139,92,246,0.2)",
//                   }}
//                 >
//                   {(i + 1).toString().padStart(2, "0")}
//                 </div>
//                 <div>
//                   <h3 className="text-lg md:text-xl font-bold text-white">{module.title}</h3>
//                   {module.tech && module.tech.length > 0 && (
//                     <div className="flex flex-wrap gap-1.5 mt-2">
//                       {module.tech.map((t, idx) => (
//                         <span
//                           key={idx}
//                           className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold"
//                           style={{
//                             background: "rgba(6,182,212,0.1)",
//                             color: "#06b6d4",
//                             border: "1px solid rgba(6,182,212,0.15)",
//                           }}
//                         >
//                           {t}
//                         </span>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Features Grid */}
//               <div className="grid sm:grid-cols-2 gap-3">
//                 {module.features?.map((feature, idx) => (
//                   <motion.div
//                     key={idx}
//                     whileHover={{ x: 5, borderColor: "rgba(139,92,246,0.25)" }}
//                     className="flex items-start gap-3 p-3.5 rounded-xl transition-all duration-300"
//                     style={{
//                       background: "rgba(255,255,255,0.02)",
//                       border: "1px solid rgba(255,255,255,0.05)",
//                     }}
//                   >
//                     <span
//                       className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-[9px] font-mono font-bold"
//                       style={{
//                         background: "rgba(139,92,246,0.12)",
//                         color: "#8b5cf6",
//                       }}
//                     >
//                       {idx + 1}
//                     </span>
//                     <span className="text-sm text-zinc-400">{feature}</span>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </motion.section>
//   );
// }

// /* ── Roles / Authentication ───────────────────────────────────────────── */
// function RolesSection({ project }) {
//   const roles = safeArray(project.roles);
//   const auth = safeArray(project.authentication);
//   if (roles.length === 0 && auth.length === 0) return null;

//   return (
//     <motion.section
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       className="py-16 md:py-24"
//       style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
//     >
//       <SectionHeader
//         icon={Shield}
//         label="Access"
//         title="System <span style='color: #8b5cf6;'>Roles</span> &amp; Authentication"
//       />

//       <div className="grid md:grid-cols-2 gap-8">
//         {roles.length > 0 && (
//           <motion.div variants={fadeInUp}>
//             <div className="flex items-center gap-2 mb-4">
//               <Users size={14} style={{ color: "#8b5cf6" }} />
//               <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
//                 User Roles
//               </span>
//             </div>
//             <div className="flex flex-wrap gap-2.5">
//               {roles.map((role, i) => (
//                 <motion.span
//                   key={i}
//                   whileHover={{ scale: 1.05 }}
//                   className="px-3.5 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider"
//                   style={{
//                     background: "rgba(83,31,143,0.1)",
//                     border: "1px solid rgba(139,92,246,0.2)",
//                     color: "#c4b5fd",
//                   }}
//                 >
//                   {role}
//                 </motion.span>
//               ))}
//             </div>
//           </motion.div>
//         )}

//         {auth.length > 0 && (
//           <motion.div variants={fadeInUp}>
//             <div className="flex items-center gap-2 mb-4">
//               <Shield size={14} style={{ color: "#ef4444" }} />
//               <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
//                 Authentication
//               </span>
//             </div>
//             <div className="flex flex-wrap gap-2.5">
//               {auth.map((item, i) => (
//                 <motion.span
//                   key={i}
//                   whileHover={{ scale: 1.05 }}
//                   className="px-3.5 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider"
//                   style={{
//                     background: "rgba(239,68,68,0.08)",
//                     border: "1px solid rgba(239,68,68,0.2)",
//                     color: "#fca5a5",
//                   }}
//                 >
//                   {item}
//                 </motion.span>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </div>
//     </motion.section>
//   );
// }

// /* ── Future Enhancements ──────────────────────────────────────────────── */
// function FutureSection({ project }) {
//   const enhancements = safeArray(project.futureEnhancements);
//   if (enhancements.length === 0) return null;

//   return (
//     <motion.section
//       variants={staggerContainer}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       className="py-16 md:py-24"
//       style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
//     >
//       <SectionHeader
//         icon={Lightbulb}
//         label="Roadmap"
//         title="Future <span style='color: #8b5cf6;'>Enhancements</span>"
//         description="Planned upgrades and features to take this project to the next level."
//       />

//       <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
//         {enhancements.map((item, i) => (
//           <motion.div
//             key={i}
//             variants={scaleIn}
//             whileHover={{ y: -2, borderColor: "rgba(139,92,246,0.3)" }}
//             className="flex items-start gap-3 p-4 rounded-xl transition-all duration-300"
//             style={{
//               background: "rgba(255,255,255,0.02)",
//               border: "1px solid rgba(255,255,255,0.06)",
//             }}
//           >
//             <span
//               className="flex-shrink-0 w-6 h-6 rounded flex items-center justify-center text-[9px] font-mono font-bold"
//               style={{
//                 background: "rgba(245,158,11,0.12)",
//                 color: "#f59e0b",
//               }}
//             >
//               {i + 1}
//             </span>
//             <span className="text-sm text-zinc-400">{item}</span>
//           </motion.div>
//         ))}
//       </motion.div>
//     </motion.section>
//   );
// }

// /* ── Sidebar ──────────────────────────────────────────────────────────── */
// function Sidebar({ project }) {
//   const techStack = project.techStack || {};

//   return (
//     <motion.aside
//       initial={{ opacity: 0, x: 30 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.7, delay: 0.3 }}
//       className="lg:col-span-4"
//     >
//       <div
//         className="sticky top-24 p-6 md:p-8 rounded-2xl transition-all duration-300"
//         style={{
//           background: "linear-gradient(145deg, rgba(10,10,15,0.9), rgba(5,5,10,0.9))",
//           border: "1px solid rgba(255,255,255,0.06)",
//         }}
//       >
//         {/* Quick Actions */}
//         <div className="space-y-3 mb-8">
//           {project.liveDemo && project.liveDemo !== "#" && (
//             <motion.a
//               href={project.liveDemo}
//               target="_blank"
//               rel="noreferrer"
//               whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(83,31,143,0.4)" }}
//               whileTap={{ scale: 0.98 }}
//               className="group relative flex items-center justify-center gap-3 w-full py-3.5 rounded-xl text-sm font-bold text-white overflow-hidden"
//               style={{ background: "#531F8F" }}
//             >
//               <span
//                 className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
//                 style={{
//                   background: "linear-gradient(135deg, #531F8F, #8b5cf6)",
//                 }}
//               />
//               <span className="relative flex items-center gap-2.5">
//                 <ExternalLink size={16} />
//                 Live Demo
//               </span>
//             </motion.a>
//           )}

//           {project.github && project.github !== "#" && (
//             <motion.a
//               href={project.github}
//               target="_blank"
//               rel="noreferrer"
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-300"
//               style={{
//                 background: "rgba(255,255,255,0.04)",
//                 border: "1px solid rgba(255,255,255,0.1)",
//                 color: "#e4e4e7",
//               }}
//             >
//               <Github size={16} />
//               Source Code
//             </motion.a>
//           )}
//         </div>

//         {/* Tech Stack Summary */}
//         <div className="mb-6">
//           <div className="flex items-center gap-2 mb-4">
//             <Cpu size={14} style={{ color: "#8b5cf6" }} />
//             <span className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: "#8b5cf6" }}>
//               Tech Stack
//             </span>
//           </div>

//           <div className="space-y-3">
//             {TECH_CATEGORIES.filter((cat) => safeArray(techStack[cat.key])?.length > 0).map((cat) => (
//               <div key={cat.key}>
//                 <span className="text-[10px] font-mono font-semibold uppercase tracking-wider" style={{ color: cat.color }}>
//                   {cat.label}
//                 </span>
//                 <div className="flex flex-wrap gap-1.5 mt-1.5">
//                   {safeArray(techStack[cat.key]).map((tech, i) => (
//                     <span
//                       key={i}
//                       className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold"
//                       style={{
//                         background: `${cat.color}12`,
//                         color: cat.color,
//                         border: `1px solid ${cat.color}20`,
//                       }}
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Status */}
//         <div
//           className="pt-6 flex items-center gap-2 text-emerald-500 text-[10px] font-mono uppercase tracking-widest animate-pulse"
//           style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
//         >
//           <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
//           System Status: Operational
//         </div>
//       </div>
//     </motion.aside>
//   );
// }

// /* ── Main Component ───────────────────────────────────────────────────── */
// export default function ProjectDetail() {
//   const { slug } = useParams();
//   const [project, setProject] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

//   // Try API first, fallback to local data
//   useEffect(() => {
//     const fetchProject = async () => {
//       try {
//         const res = await axios.get(`${BASE_URL}/api/projects/${slug}`);
//         const apiProject = res.data;
//         if (apiProject && (apiProject.thumbnail?.url || apiProject.image)) {
//           setProject(apiProject);
//         } else {
//           const local = projects.find((p) => (p.slug || p._id) === slug);
//           if (local) setProject(local);
//         }
//       } catch {
//         const local = projects.find((p) => (p.slug || p._id) === slug);
//         if (local) setProject(local);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProject();
//   }, [slug]);

//   if (loading) {
//     return (
//       <section className="min-h-screen flex items-center justify-center" style={{ background: "#030308" }}>
//         <div className="text-center">
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
//             className="w-10 h-10 rounded-full mx-auto mb-4"
//             style={{
//               border: "2px solid rgba(83,31,143,0.15)",
//               borderTopColor: "#531F8F",
//             }}
//           />
//           <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest animate-pulse">
//             Loading project...
//           </p>
//         </div>
//       </section>
//     );
//   }

//   if (!project) {
//     return (
//       <section className="min-h-screen flex items-center justify-center" style={{ background: "#030308" }}>
//         <div className="text-center px-4">
//           <motion.h2
//             initial={{ opacity: 0, scale: 0.5 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="text-8xl md:text-[10rem] font-black leading-none mb-4"
//             style={{
//               background: "linear-gradient(135deg, rgba(83,31,143,0.2), rgba(83,31,143,0.05))",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               backgroundClip: "text",
//             }}
//           >
//             404
//           </motion.h2>
//           <p className="text-xl font-mono tracking-widest text-zinc-500 uppercase mb-2">
//             Project Not Found
//           </p>
//           <p className="text-zinc-600 text-sm mb-8">The project you're looking for doesn't exist or has been removed.</p>
//           <Link
//             to="/project"
//             className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:scale-105"
//             style={{ background: "#531F8F" }}
//           >
//             <ArrowLeft size={15} />
//             Back to Projects
//           </Link>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <main style={{ background: "#030308" }}>
//       {/* Progress Bar */}
//       <motion.div
//         className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left"
//         style={{
//           scaleX,
//           background: "linear-gradient(90deg, #531F8F, #8b5cf6, #c4b5fd)",
//         }}
//       />

//       {/* Hero */}
//       <HeroSection project={project} />

//       {/* Main Content */}
//       <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-32">
//         <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
//           {/* Left Content */}
//           <div className="lg:col-span-8 space-y-4">
//             <ProjectOverview project={project} />
//             <TargetUsersSection project={project} />
//             <TechStackSection project={project} />
//             <ModulesSection project={project} />
//             <RolesSection project={project} />
//             <FutureSection project={project} />
//           </div>

//           {/* Right Sidebar */}
//           <Sidebar project={project} />
//         </div>
//       </div>

//       {/* Bottom CTA */}
//       <motion.section
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//         className="w-full py-16 md:py-24"
//         style={{
//           background: "linear-gradient(to top, rgba(83,31,143,0.03), transparent)",
//           borderTop: "1px solid rgba(255,255,255,0.05)",
//         }}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.h2
//             variants={fadeInUp}
//             className="text-2xl md:text-4xl font-black tracking-tight text-white mb-4"
//           >
//             Interested in this{" "}
//             <span
//               style={{
//                 background: "linear-gradient(135deg, #8b5cf6, #531F8F)",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//               }}
//             >
//               Project
//             </span>
//             ?
//           </motion.h2>
//           <motion.p
//             variants={fadeInUp}
//             className="text-zinc-500 text-sm md:text-base mb-8 max-w-xl mx-auto"
//           >
//             Have a similar idea in mind? Let's build something amazing together.
//           </motion.p>
//           <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4">
//             <Link
//               to="/contact"
//               className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:scale-105"
//               style={{ background: "#531F8F" }}
//             >
//               Get in Touch <ArrowUpRight size={15} />
//             </Link>
//             <Link
//               to="/project"
//               className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 hover:scale-105"
//               style={{
//                 background: "rgba(255,255,255,0.05)",
//                 border: "1px solid rgba(255,255,255,0.1)",
//                 color: "#e4e4e7",
//               }}
//             >
//               <ArrowLeft size={15} />
//               All Projects
//             </Link>
//           </motion.div>
//         </div>
//       </motion.section>
//     </main>
//   );
// }








import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ExternalLink,
  Github,
  ArrowLeft,
  Sparkles,
  Users,
  Code2,
  Server,
  Database,
  Cpu,
  Globe,
  Box,
  Palette,
  Zap,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  ArrowUpRight,
  ImageIcon,
} from "lucide-react";
import projects from "./Projectdata";

const BASE_URL = import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com";

const safeArray = (data) => {
  if (!data) return [];
  return Array.isArray(data) ? data : typeof data === "string" ? data.split(",") : [];
};

const getProjectThumbnail = (project) => {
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
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const TECH_CATEGORIES = [
  { key: "frontend", label: "Frontend", icon: Code2, color: "#14b8a6" },
  { key: "backend", label: "Backend", icon: Server, color: "#06b6d4" },
  { key: "database", label: "Database", icon: Database, color: "#f97316" },
  { key: "aiModel", label: "AI", icon: Cpu, color: "#10b981" },
  { key: "payment", label: "Payment", icon: Zap, color: "#f97316" },
  { key: "apiIntegration", label: "APIs", icon: Globe, color: "#3b82f6" },
  { key: "tooling", label: "Tools", icon: Box, color: "#a855f7" },
];

/* ── Hero Section ─────────────────────────────────────────────────────── */
function HeroSection({ project }) {
  const imgUrl = getProjectThumbnail(project);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative min-h-[80vh] flex items-end overflow-hidden pt-16">
      {/* Background Image */}
      {imgUrl && !imgFailed && (
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={imgUrl}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        </motion.div>
      )}

      {/* Fallback gradient */}
      {(!imgUrl || imgFailed) && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center">
          <ImageIcon size={64} className="text-slate-700" />
        </div>
      )}

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-slate-950/30" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-12 pb-16">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <Link
            to="/project"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-teal-400 hover:text-teal-300 transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide text-teal-400 bg-teal-950/40 border border-teal-900/50">
              {project.category || "Case Study"}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tighter mb-6">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl">
            {project.shortDesc}
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-4 mt-10"
        >
          {project.liveDemo && project.liveDemo !== "#" && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-medium rounded-lg transition-all duration-200"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium rounded-lg border border-slate-700 transition-all duration-200"
            >
              <Github size={16} />
              Source Code
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Section Title ───────────────────────────────────────────────────── */
function SectionTitle({ title, description }) {
  return (
    <motion.div variants={fadeInUp} className="mb-12">
      <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-base text-slate-400 leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}

/* ── Project Overview ─────────────────────────────────────────────────── */
function ProjectOverview({ project }) {
  return (
    <section className="py-16 border-t border-slate-800">
      <SectionTitle
        title="Overview"
        description="Understanding the project's purpose, architecture, and business value."
      />

      <motion.div variants={fadeInUp} className="prose prose-invert max-w-none">
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-8 mb-8">
          <p className="text-slate-200 text-base leading-relaxed">{project.detailedDesc}</p>
        </div>

        {/* Highlights Grid */}
        {(project.businessLogicSimulation || project.uiHighlights) && (
          <div className="grid md:grid-cols-2 gap-6">
            {project.businessLogicSimulation && safeArray(project.businessLogicSimulation).length > 0 && (
              <div className="border border-slate-700/50 rounded-lg p-6 bg-slate-800/30">
                <h3 className="flex items-center gap-2 text-sm font-bold text-teal-400 uppercase tracking-wider mb-4">
                  <Zap size={14} />
                  Business Logic
                </h3>
                <ul className="space-y-3">
                  {safeArray(project.businessLogicSimulation).map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-300">
                      <span className="text-teal-400 mt-0.5">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.uiHighlights && safeArray(project.uiHighlights).length > 0 && (
              <div className="border border-slate-700/50 rounded-lg p-6 bg-slate-800/30">
                <h3 className="flex items-center gap-2 text-sm font-bold text-orange-400 uppercase tracking-wider mb-4">
                  <Palette size={14} />
                  Design Highlights
                </h3>
                <ul className="space-y-3">
                  {safeArray(project.uiHighlights).map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-300">
                      <span className="text-orange-400 mt-0.5">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
}

/* ── Tech Stack Section ───────────────────────────────────────────────── */
function TechStackSection({ project }) {
  const techStack = project.techStack || {};
  const availableCategories = TECH_CATEGORIES.filter(
    (cat) => safeArray(techStack[cat.key]).length > 0
  );

  if (availableCategories.length === 0) return null;

  return (
    <section className="py-16 border-t border-slate-800">
      <SectionTitle title="Technology Stack" />

      <div className="space-y-6">
        {availableCategories.map((cat) => {
          const items = safeArray(techStack[cat.key]);
          return (
            <div key={cat.key}>
              <div className="flex items-center gap-3 mb-3">
                <cat.icon size={16} style={{ color: cat.color }} />
                <span className="text-sm font-bold text-slate-200 uppercase tracking-wide">
                  {cat.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-200 bg-slate-800/60 border border-slate-700/50 hover:border-slate-600 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── Modules Section ────────────────────────────────────────────────── */
function ModulesSection({ project }) {
  if (!project.modules) return null;

  const moduleEntries = Object.entries(project.modules);

  return (
    <section className="py-16 border-t border-slate-800">
      <SectionTitle title="Core Modules & Features" />

      <div className="space-y-6">
        {moduleEntries.map(([key, module], i) => (
          <motion.div
            key={key}
            variants={fadeInUp}
            className="border border-slate-700/50 rounded-lg p-6 bg-slate-800/30"
          >
            <div className="flex gap-4 mb-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-600/30 flex items-center justify-center">
                <span className="text-sm font-bold text-teal-400">{(i + 1).toString().padStart(2, "0")}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2">{module.title}</h3>
                {module.tech && module.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {module.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-xs font-medium text-cyan-300 bg-cyan-950/30 border border-cyan-900/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {module.features && module.features.length > 0 && (
              <ul className="grid md:grid-cols-2 gap-3 mt-4">
                {module.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-slate-300">
                    <CheckCircle2 size={14} className="text-teal-400 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ── Target Users Section ────────────────────────────────────────────── */
function TargetUsersSection({ project }) {
  const users = safeArray(project.targetUsers);
  if (users.length === 0) return null;

  return (
    <section className="py-16 border-t border-slate-800">
      <SectionTitle title="Target Audience" />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wide mb-4">
            Primary Users
          </h3>
          <div className="space-y-2">
            {users.map((user, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/40">
                <span className="text-xs font-bold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-slate-300">{user}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-orange-400 uppercase tracking-wide mb-4">
            Key Benefits
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm text-slate-300">
              <CheckCircle2 size={16} className="text-teal-400 flex-shrink-0" />
              Intuitive user experience
            </li>
            <li className="flex gap-3 text-sm text-slate-300">
              <CheckCircle2 size={16} className="text-teal-400 flex-shrink-0" />
              Reliable performance
            </li>
            <li className="flex gap-3 text-sm text-slate-300">
              <CheckCircle2 size={16} className="text-teal-400 flex-shrink-0" />
              Modern design
            </li>
            <li className="flex gap-3 text-sm text-slate-300">
              <CheckCircle2 size={16} className="text-teal-400 flex-shrink-0" />
              Scalable architecture
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── Roles & Auth Section ────────────────────────────────────────────── */
function RolesSection({ project }) {
  const roles = safeArray(project.roles);
  const auth = safeArray(project.authentication);
  if (roles.length === 0 && auth.length === 0) return null;

  return (
    <section className="py-16 border-t border-slate-800">
      <SectionTitle title="Access Control" />

      <div className="grid md:grid-cols-2 gap-8">
        {roles.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-teal-400 uppercase tracking-wide mb-4">
              User Roles
            </h3>
            <div className="flex flex-wrap gap-2">
              {roles.map((role, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-teal-200 bg-teal-950/40 border border-teal-900/50"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        )}

        {auth.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-orange-400 uppercase tracking-wide mb-4">
              Authentication
            </h3>
            <div className="flex flex-wrap gap-2">
              {auth.map((item, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-orange-200 bg-orange-950/40 border border-orange-900/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Future Enhancements Section ────────────────────────────────────── */
function FutureSection({ project }) {
  const enhancements = safeArray(project.futureEnhancements);
  if (enhancements.length === 0) return null;

  return (
    <section className="py-16 border-t border-slate-800">
      <SectionTitle title="Future Roadmap" />

      <div className="grid md:grid-cols-2 gap-4">
        {enhancements.map((item, i) => (
          <div
            key={i}
            className="flex gap-3 p-4 rounded-lg bg-slate-800/40 border border-slate-700/50"
          >
            <Lightbulb size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-300">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Main Component ───────────────────────────────────────────────────── */
export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/projects/${slug}`);
        const apiProject = res.data;
        if (apiProject && (apiProject.thumbnail?.url || apiProject.image)) {
          setProject(apiProject);
        } else {
          const local = projects.find((p) => (p.slug || p._id) === slug);
          if (local) setProject(local);
        }
      } catch {
        const local = projects.find((p) => (p.slug || p._id) === slug);
        if (local) setProject(local);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 rounded-full mx-auto mb-4 border-2 border-slate-700 border-t-teal-500"
          />
          <p className="text-slate-500 text-xs font-medium uppercase tracking-widest animate-pulse">
            Loading project...
          </p>
        </div>
      </section>
    );
  }

  if (!project) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center px-4">
          <h2 className="text-8xl font-black text-slate-800 mb-4">404</h2>
          <p className="text-lg text-slate-400 mb-8">Project not found</p>
          <Link
            to="/project"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-medium rounded-lg transition-all"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <main className="bg-slate-950 text-slate-100">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #14b8a6, #f97316)",
        }}
      />

      {/* Hero */}
      <HeroSection project={project} />

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-12 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ProjectOverview project={project} />
          <TargetUsersSection project={project} />
          <TechStackSection project={project} />
          <ModulesSection project={project} />
          <RolesSection project={project} />
          <FutureSection project={project} />
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="border-t border-slate-800 py-16"
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to build something great?
          </h2>
          <p className="text-slate-400 text-base mb-8 max-w-xl mx-auto">
            Let's collaborate on your next project. Reach out and let's discuss what's possible.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white font-medium rounded-lg transition-all"
            >
              Get in Touch
              <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/project"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium rounded-lg border border-slate-700 transition-all"
            >
              <ArrowLeft size={16} />
              All Projects
            </Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}