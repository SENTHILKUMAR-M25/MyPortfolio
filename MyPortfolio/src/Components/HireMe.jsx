"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import axios from "axios"
import {
  Code2, Layers, Smartphone, Server, Zap, Layout,
  Mail, CheckCircle2,
  Briefcase, Download, Sparkles, Send, AlertCircle, User,
  Building2, FolderOpen, DollarSign, MessageSquare
} from "lucide-react"
import resume from "../assets/Resume.pdf"
import Toast from "./Toast"

const API = (import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com") + "/api/hire"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
}

const float1 = {
  y: [0, -10, 0],
  transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
}

const float2 = {
  y: [0, -14, 0],
  transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
}

const float3 = {
  y: [0, -6, 0],
  transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }
}

const projectTypes = ["Web Application", "Mobile App", "API Development", "UI/UX Design", "Consulting", "Other"]
const budgetRanges = ["$1k - $5k", "$5k - $10k", "$10k - $25k", "$25k+", "Not Sure"]

const checklistItems = [
  { icon: Code2, text: "Full Stack Web Development" },
  { icon: Layers, text: "MERN Stack" },
  { icon: Smartphone, text: "Responsive UI" },
  { icon: Server, text: "REST APIs" },
  { icon: Zap, text: "Performance Optimization" },
  { icon: Layout, text: "Clean Architecture" },
]

const trustIndicators = [
  { icon: Briefcase, value: "1.5+", label: "Years Experience" },
  { icon: CheckCircle2, value: "5+", label: "Projects Delivered" },
  { icon: Code2, value: "25+", label: "APIs Built" },
  { icon: Zap, value: "<12hr", label: "Fast Response" },
]

function FormField({ label, icon: Icon, type = "text", value, onChange, placeholder, rows, options, required }) {
  const [focused, setFocused] = useState(false)

  const baseInput = "w-full bg-white/[0.03] text-white placeholder-zinc-600 text-sm px-4 py-3 outline-none resize-none rounded-xl transition-all duration-300"

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={12} className="text-[#a78bfa]" />
        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 font-mono">
          {label}
          {required && <span className="text-[#c084fc] ml-0.5">*</span>}
        </label>
      </div>
      <div className={`relative rounded-xl overflow-hidden transition-all duration-300 ${focused ? "ring-1 ring-[#531F8F]/50 shadow-[0_0_20px_rgba(83,31,143,0.12)]" : ""}`}>
        <div className={`absolute inset-0 rounded-xl border pointer-events-none transition-colors duration-300 ${focused ? "border-[#531F8F]/60" : "border-white/[0.07]"}`} />
        {options ? (
          <select
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`${baseInput} appearance-none cursor-pointer`}
          >
            {options.map((opt) => (
              <option key={opt} value={opt} className="bg-zinc-900 text-white">{opt}</option>
            ))}
          </select>
        ) : (
          <Tag type={type} value={value} onChange={onChange} placeholder={placeholder} rows={rows}
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            className={baseInput}
          />
        )}
      </div>
    </div>
  )
}

function Tag(props) {
  return props.rows ? <textarea {...props} /> : <input {...props} />
}

export default function HireMe() {
  const [toast, setToast] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: "", email: "", company: "", projectType: "Web Application", budget: "Not Sure", message: ""
  })

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const validate = () => {
    if (!form.name.trim()) { setToast({ title: "Validation", description: "Name is required." }); return false }
    if (!form.email.trim()) { setToast({ title: "Validation", description: "Email is required." }); return false }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setToast({ title: "Invalid Email", description: "Enter a valid email address." }); return false }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting || submitted) return
    if (!validate()) return

    setIsSubmitting(true)
    try {
      const res = await axios.post(API, form)
      setToast({ title: "Request Sent", description: res.data?.message || "I'll get back to you shortly!" })
      setForm({ name: "", email: "", company: "", projectType: "Web Application", budget: "Not Sure", message: "" })
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 5000)
    } catch {
      setToast({ title: "Error", description: "Could not submit. Please try again or email me directly." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Toast toast={toast} setToast={setToast} />

      <section className="relative min-h-screen w-full py-24 lg:py-32 bg-black overflow-hidden">

        {/* Large blurred purple gradient orbs */}
        <div className="absolute top-[-15%] left-[-8%] w-[700px] h-[700px] rounded-full bg-[#531F8F]/20 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-8%] w-[600px] h-[600px] rounded-full bg-[#9b59f5]/12 blur-[140px] pointer-events-none" />
        <div className="absolute top-[35%] right-[15%] w-[350px] h-[350px] rounded-full bg-[#c084fc]/8 blur-[120px] pointer-events-none" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(83,31,143,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(83,31,143,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />

        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(83,31,143,0.08)_0%,transparent_70%)] pointer-events-none" />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E\")",
            backgroundSize: "256px 256px"
          }}
        />

        {/* Floating glowing blobs */}
        <motion.div animate={float1} className="absolute top-[20%] right-[12%] w-4 h-4 rounded-full bg-[#c084fc]/50 blur-[10px] pointer-events-none" />
        <motion.div animate={float2} className="absolute bottom-[30%] left-[8%] w-6 h-6 rounded-full bg-[#9b59f5]/35 blur-[12px] pointer-events-none" />
        <motion.div animate={float3} className="absolute top-[55%] right-[35%] w-3 h-3 rounded-full bg-[#a78bfa]/45 blur-[8px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* ── Left Side ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="space-y-8"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[rgba(83,31,143,0.25)] bg-[rgba(83,31,143,0.08)] backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#a78bfa] opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c084fc]" />
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#c084fc] font-mono">
                  Available for opportunities
                </span>
              </motion.div>

              <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[0.95] tracking-tight">
                <span className="text-white">Let&apos;s Build</span>
                <br />
                <span className="bg-gradient-to-r from-[#c084fc] via-[#a78bfa] to-[#9b59f5] bg-clip-text text-transparent">
                  Digital Experiences
                </span>
                <br />
                <span className="text-white">That Matter</span>
              </motion.h2>

              <motion.p variants={fadeUp} className="text-zinc-400 leading-relaxed max-w-lg">
                I craft scalable, high-performance digital solutions that drive business growth.
                From clean architecture to pixel-perfect responsive UIs, I bring modern technologies
                and engineering excellence to every project. Let&apos;s build something exceptional together.
              </motion.p>

              <motion.ul variants={fadeUp} className="space-y-3">
                {checklistItems.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
                    className="flex items-center gap-3 group"
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[rgba(83,31,143,0.1)] border border-[rgba(83,31,143,0.15)] group-hover:bg-[rgba(83,31,143,0.18)] group-hover:border-[rgba(83,31,143,0.3)] transition-all duration-300">
                      <item.icon size={14} className="text-[#c084fc]" />
                    </span>
                    <span className="text-zinc-300 text-sm sm:text-base font-medium">{item.text}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
                {trustIndicators.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[rgba(83,31,143,0.2)] bg-[rgba(83,31,143,0.05)] backdrop-blur-sm">
                    <item.icon size={14} className="text-[#a78bfa]" />
                    <span className="text-white text-sm font-bold">{item.value}</span>
                    <span className="text-zinc-500 text-[11px] font-medium hidden sm:inline">{item.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* ── Right Side Glass Card ── */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-[#531F8F]/20 via-transparent to-[#9b59f5]/10 rounded-3xl blur-2xl pointer-events-none" />

              <div className="relative rounded-2xl lg:rounded-3xl border border-[rgba(83,31,143,0.25)] bg-[rgba(0,0,0,0.6)] backdrop-blur-xl p-6 sm:p-8 lg:p-10">

                {/* Availability Badge */}
                <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[rgba(83,31,143,0.15)]">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#531F8F] to-[#9b59f5] flex items-center justify-center">
                      <Sparkles size={20} className="text-white" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#a78bfa] border-2 border-black">
                      <span className="absolute inset-0 rounded-full bg-[#a78bfa] animate-ping opacity-75" />
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Available For</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                      <span className="text-[11px] text-[#a78bfa] font-medium">Full-Time</span>
                      <span className="text-[11px] text-zinc-500">·</span>
                      <span className="text-[11px] text-[#a78bfa] font-medium">Freelance</span>
                      <span className="text-[11px] text-zinc-500">·</span>
                      <span className="text-[11px] text-[#a78bfa] font-medium">Remote</span>
                    </div>
                  </div>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center gap-4"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12 }}
                      className="w-16 h-16 rounded-full bg-[rgba(83,31,143,0.12)] border border-[rgba(83,31,143,0.25)] flex items-center justify-center"
                    >
                      <CheckCircle2 size={32} className="text-[#a78bfa]" />
                    </motion.div>
                    <h3 className="text-white text-lg font-bold">Request Sent!</h3>
                    <p className="text-zinc-500 text-xs max-w-xs">
                      Thanks for your interest. I&apos;ll review your project details and respond within 12 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <FormField label="Name" icon={User} value={form.name} onChange={set("name")} placeholder="Senthil Kumar" required />
                    <FormField label="Email" icon={Mail} type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" required />
                    <FormField label="Company" icon={Building2} value={form.company} onChange={set("company")} placeholder="Acme Inc." />
                    <div className="grid grid-cols-2 gap-3">
                      <FormField label="Project Type" icon={FolderOpen} value={form.projectType} onChange={set("projectType")} options={projectTypes} />
                      <FormField label="Budget" icon={DollarSign} value={form.budget} onChange={set("budget")} options={budgetRanges} />
                    </div>
                    <FormField label="Message" icon={MessageSquare} value={form.message} onChange={set("message")} placeholder="Tell me about your project, timeline, and any specific requirements..." rows={3} />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ background: "linear-gradient(135deg, #531F8F, #9b59f5)" }}
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            Submit Request
                          </>
                        )}
                      </span>
                      {!isSubmitting && (
                        <>
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, #6a2fb8, #a78bfa)" }} />
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl blur-xl" style={{ background: "rgba(155,89,245,0.3)", transform: "translateY(4px)" }} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[10px] text-zinc-600 flex items-center justify-center gap-1.5">
                      <AlertCircle size={10} />
                      Your information is kept private and secure
                    </p>

                    {/* Divider */}
                    <div className="relative pt-2">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[rgba(83,31,143,0.15)]" />
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-[rgba(0,0,0,0.6)] px-3 text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Or reach directly</span>
                      </div>
                    </div>

                    {/* Direct contact buttons */}
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href="mailto:senthilkumar393946@mail.com"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs tracking-wide text-[#c084fc] border border-[rgba(83,31,143,0.25)] bg-[rgba(83,31,143,0.05)] backdrop-blur-sm hover:bg-[rgba(83,31,143,0.12)] hover:border-[rgba(83,31,143,0.4)] transition-all duration-300 group"
                      >
                        <Mail size={14} />
                        Email Me
                      </a>
                      <a
                        href={resume}
                        download="Senthil_Kumar_Resume.pdf"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs tracking-wide text-[#c084fc] border border-[rgba(83,31,143,0.25)] bg-[rgba(83,31,143,0.05)] backdrop-blur-sm hover:bg-[rgba(83,31,143,0.12)] hover:border-[rgba(83,31,143,0.4)] transition-all duration-300 group"
                      >
                        <Download size={14} />
                        Resume
                      </a>
                    </div>
                  </form>
                )}

              </div>
            </motion.div>

          </div>

        </div>
      </section>
    </>
  )
}