import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Github, Linkedin, Phone,
  Send, CheckCircle2, AlertCircle, MapPin, Clock,
} from "lucide-react";
import Toast from "./Toast";

const API = (import.meta.env.VITE_API_URL || "https://portfolio-036e.onrender.com") + "/api/contact";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "senthilkumar393946@mail.com",
    href: "mailto:senthilkumar393946@mail.com",
    color: "#531F8F",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "SENTHILKUMAR-M25",
    href: "https://github.com/SENTHILKUMAR-M25",
    color: "#ffffff",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "senthil-kumar-m",
    href: "https://www.linkedin.com/in/senthil-kumar-m-04048a2b0/",
    color: "#0077b5",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8925393946",
    href: "tel:+918925393946",
    color: "#10b981",
  },
];

function InputField({ label, type = "text", value, onChange, placeholder, rows }) {
  const [focused, setFocused] = useState(false);
  const isTextarea = rows !== undefined;
  const Tag = isTextarea ? "textarea" : "input";

  return (
    <div className="relative">
      <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2 font-mono">
        {label}
      </label>
      <div className={`relative rounded-xl overflow-hidden transition-all duration-300 ${focused ? "ring-1 ring-purple-600/50 shadow-[0_0_20px_rgba(83,31,143,0.12)]" : ""}`}>
        <div
          className={`absolute inset-0 rounded-xl border transition-colors duration-300 pointer-events-none ${
            focused ? "border-purple-600/60" : "border-white/[0.07]"
          }`}
        />
        <Tag
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-white/[0.03] text-white placeholder-zinc-600 text-sm px-4 py-3.5 outline-none resize-none rounded-xl transition-all duration-300"
          style={{ fontFamily: "'Inter', sans-serif" }}
        />
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [toast, setToast]             = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted]     = useState(false);
  const [form, setForm]               = useState({ name: "", email: "", message: "" });

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!form.name || !form.email || !form.message) {
      setToast({ title: "Warning", description: "All fields are required." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setToast({ title: "Invalid Email", description: "Enter a valid email address." });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await axios.post(API, form);
      setToast({ title: "Success 🎉", description: res.data?.message || "Message sent!" });
      setForm({ name: "", email: "", message: "" });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setToast({ title: "Error", description: "Could not send. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Toast toast={toast} setToast={setToast} />

      <section className="relative py-28 px-6 overflow-hidden" style={{ background: "#030308" }}>
        {/* Grid bg */}
        <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />

        {/* Glows */}
        <div className="absolute top-1/4 -left-20 h-[600px] w-[600px] rounded-full blur-[150px] pointer-events-none" style={{ background: "rgba(83,31,143,0.08)" }} />
        <div className="absolute bottom-1/4 -right-20 h-[500px] w-[500px] rounded-full blur-[130px] pointer-events-none" style={{ background: "rgba(139,92,246,0.06)" }} />

        <div className="relative z-10 mx-auto max-w-7xl">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <span className="section-eyebrow block mb-3">Get in touch</span>
            <h2 className="section-title text-6xl md:text-8xl text-white">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <div className="h-px w-24 mx-auto mt-4" style={{ background: "linear-gradient(to right, transparent, #531F8F, transparent)" }} />
            <p className="mt-5 text-zinc-500 text-base max-w-md mx-auto">
              Have a project in mind? Let's build something extraordinary together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* LEFT: Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-8"
            >
              {/* Big CTA text */}
              <div>
                <h3 className="text-5xl font-black text-white leading-[0.95] mb-4">
                  LET'S BUILD <br />
                  <span className="gradient-text">THE FUTURE.</span>
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed pl-4 max-w-sm"
                  style={{ borderLeft: "2px solid rgba(83,31,143,0.4)" }}>
                  High-performance digital solutions focused on speed, precision, and impact. Available for freelance and full-time opportunities.
                </p>
              </div>

              {/* Status + availability */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs font-mono text-green-400 uppercase tracking-wider">Available Now</span>
                </div>
                <div className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl">
                  <Clock size={12} className="text-zinc-500" />
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">IST (UTC+5:30)</span>
                </div>
                <div className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl">
                  <MapPin size={12} className="text-zinc-500" />
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">India, Remote</span>
                </div>
              </div>

              {/* Contact links */}
              <div className="space-y-3">
                <p className="section-eyebrow mb-4">Contact Channels</p>
                {contactLinks.map(({ icon: Icon, label, value, href, color }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-4 glass rounded-2xl border border-white/[0.05] hover:border-white/15 group transition-all duration-300"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                    >
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-widest mb-0.5">{label}</p>
                      <p className="text-white text-sm font-medium group-hover:text-zinc-200 transition-colors">{value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-all duration-700"
                style={{ background: "linear-gradient(135deg, rgba(83,31,143,0.4), rgba(139,92,246,0.2))" }} />

              <div className="relative glass rounded-3xl p-8 md:p-10">

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="flex flex-col items-center justify-center py-16 gap-5 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 12 }}
                        className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center"
                      >
                        <CheckCircle2 size={36} className="text-green-400" />
                      </motion.div>
                      <h3 className="text-white text-2xl font-bold">Message Sent!</h3>
                      <p className="text-zinc-500 text-sm max-w-xs">
                        Thanks for reaching out. I'll get back to you as soon as possible.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="mb-6">
                        <h3 className="text-white font-bold text-xl mb-1">Send a Message</h3>
                        <p className="text-zinc-500 text-sm">I'll respond within 24 hours.</p>
                      </div>

                      <InputField
                        label="Your Name"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Senthil Kumar"
                      />
                      <InputField
                        label="Email Address"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="hello@example.com"
                      />
                      <InputField
                        label="Message"
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Tell me about your project..."
                        rows={5}
                      />

                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={!isSubmitting ? { scale: 1.01, y: -1 } : {}}
                        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                        className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${
                          isSubmitting
                          ? "bg-zinc-800 cursor-not-allowed text-zinc-500"
                          : "text-white hover:shadow-[0_0_30px_rgba(83,31,143,0.4)]"
                      }`}
                      style={isSubmitting ? {} : { background: "linear-gradient(135deg, #531F8F, #6a2fb8)" }}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-zinc-500 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            Send Message
                          </>
                        )}
                      </motion.button>

                      <p className="text-center text-[11px] text-zinc-600 flex items-center justify-center gap-1.5">
                        <AlertCircle size={11} />
                        Your information is kept private and secure.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}