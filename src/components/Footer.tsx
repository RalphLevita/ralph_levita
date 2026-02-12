"use client";

import { motion } from "framer-motion";
import { FaLinkedin, FaHeart, FaFacebook, FaInstagram } from "react-icons/fa";
import { SiThreads } from "react-icons/si";
import { HiArrowUp } from "react-icons/hi";

const socialLinks = [
  { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/ralph-levita-2a5a66208" },
  { name: "Facebook", icon: FaFacebook, href: "https://www.facebook.com/RalphLevita" },
  { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/imralphhhhh/" },
  { name: "Threads", icon: SiThreads, href: "https://www.threads.com/@imralphhhhh" },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-foreground/5">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-400/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 items-start mb-12">
          {/* Brand Section */}
          <div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-semibold">Ralph Levita</span>
            </motion.div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Crafting exceptional digital experiences through elegant code 
              and thoughtful design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center">
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted">
                Quick Links
              </h4>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    whileHover={{ x: 3 }}
                    className="text-muted hover:text-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-start md:items-end">
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-lg bg-foreground/5 border border-foreground/5 text-muted hover:text-foreground hover:border-slate-400/30 transition-all"
                >
                  <link.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm flex items-center gap-1.5">
            © {currentYear} Ralph Levita. Made with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <FaHeart className="w-3.5 h-3.5 text-rose-400" />
            </motion.span>
            and lots of ☕
          </p>

          {/* Back to top button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            Back to top
            <div className="p-1.5 rounded-lg bg-foreground/5 border border-foreground/5">
              <HiArrowUp className="w-3.5 h-3.5" />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
