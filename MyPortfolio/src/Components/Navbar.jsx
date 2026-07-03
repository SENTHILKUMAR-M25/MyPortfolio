import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Github, Linkedin, ArrowUpRight, Code2 } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useEffect, useState } from "react";
import logo1 from "../assets/logo1.png";

const navItems = [
  { label: "Home", path: "/", num: "01" },
  { label: "About", path: "/about", num: "02" },
  { label: "Projects", path: "/project", num: "03" },
  { label: "Contact", path: "/contact", num: "04" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:px-6 pointer-events-none"
      >
        <div
          className={`navbar-bar pointer-events-auto w-full transition-all duration-500 `}
        >
          {scrolled && (
            <div className="navbar-bar-accent" aria-hidden="true" />
          )}

          <div className="navbar-shell">
            {/* Logo */}
            <Link to="/" className="navbar-brand">
              <span className="navbar-brand-glow" aria-hidden="true" />
              <img src={logo1} alt="SK Portfolio" className="navbar-brand-img" />
              <span className="navbar-brand-text">
                <span className="navbar-brand-name">
                  Senthil<span className="text-purple-500">.</span>Kumar
                </span>
                <span className="navbar-brand-role">Full Stack Developer</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="navbar-nav" aria-label="Main navigation">
              <ul className="navbar-menu">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        isActive ? "navbar-link active" : "navbar-link"
                      }
                    >
                      <span className="navbar-link-num">{item.num}</span>
                      <span className="navbar-link-label">{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right */}
            <div className="navbar-actions">
              <div className="navbar-actions-desktop">
                <span className="navbar-status">
                  <span className="navbar-status-dot" />
                  Open
                </span>

                <div className="navbar-socials">
                  <a
                    href="https://github.com/SENTHILKUMAR-M25"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="navbar-icon-btn"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/senthil-kumar-m-04048a2b0/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="navbar-icon-btn"
                  >
                    <Linkedin size={17} />
                  </a>
                </div>

                <Link to="/hireme" className="navbar-cta">
                  <Code2 size={15} strokeWidth={2.5} />
                  <span>Hire Me</span>
                  <ArrowUpRight size={14} className="navbar-cta-arrow" />
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="navbar-toggle"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <X size={18} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Menu size={18} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="navbar-drawer fixed top-0 right-0 z-[60] flex h-full w-[min(100%,320px)] flex-col border-l border-white/10 bg-[#030712] md:hidden"
            >
              <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-5">
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <img src={logo1} alt="" className="h-8 w-auto" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
                    SK<span className="text-purple-500">.</span>DEV
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="navbar-toggle"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.06 }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `navbar-drawer-link${isActive ? " navbar-drawer-link--active" : ""}`
                      }
                    >
                      <span className="navbar-drawer-num">{item.num}</span>
                      <span className="navbar-drawer-label">{item.label}</span>
                      <ArrowUpRight size={16} className="navbar-drawer-arrow" />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="shrink-0 space-y-3 border-t border-white/10 p-5">
                <span className="navbar-status navbar-status--drawer">
                  <span className="navbar-status-dot" />
                  Available for projects
                </span>
                <div className="flex gap-2">
                  <a
                    href="https://github.com/SENTHILKUMAR-M25"
                    target="_blank"
                    rel="noreferrer"
                    className="navbar-drawer-social"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/senthil-kumar-m-04048a2b0/"
                    target="_blank"
                    rel="noreferrer"
                    className="navbar-drawer-social"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                </div>
                <Link
                  to="/hireme"
                  onClick={() => setOpen(false)}
                  className="navbar-cta navbar-cta--full"
                >
                  <Code2 size={15} />
                  <span>Hire Me</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
