"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { HiDownload, HiArrowDown, HiSparkles } from "react-icons/hi";
import { FaLinkedin, FaPlay, FaFacebook, FaInstagram } from "react-icons/fa";
import { SiThreads } from "react-icons/si";

const roles = [
  "Full-Stack Software Engineer",
  "AI-Assisted Development",
  "Cloud & Automation",
  "Problem Solver",
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.substring(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2500);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(role.substring(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-gradient-to-r from-slate-400/15 to-blue-400/15 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-400/10 to-slate-400/10 rounded-full blur-[100px]" 
        />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />

      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-center text-center">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-slate-500/10 to-blue-500/10 border border-slate-400/20 text-sm font-medium backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for opportunities
            </span>
          </motion.div>

          {/* Main heading with staggered animation */}
          <div className="overflow-hidden mb-6">
            <motion.p
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-muted mb-4"
            >
              Hello, I&apos;m
            </motion.p>
          </div>
          
          <div className="overflow-hidden mb-4">
            <motion.h1
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
            >
              <span className="gradient-text">Ralph Levita</span>
            </motion.h1>
          </div>

          {/* Typewriter Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="h-12 md:h-16 flex items-center justify-center mb-8"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl font-light text-muted">
              {displayText}
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block w-[3px] h-8 md:h-10 bg-primary ml-1 align-middle"
              />
            </span>
          </motion.div>

          {/* Description with luxury styling */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Crafting <span className="text-foreground font-medium">exceptional digital experiences</span> through 
            elegant code and thoughtful design. Specialized in building 
            <span className="text-foreground font-medium"> modern web applications</span> that users love.
          </motion.p>

          {/* CTA Buttons with premium styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mb-16"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-8 py-4 bg-gradient-to-r from-slate-700 to-slate-600 text-white font-medium rounded-full overflow-hidden shadow-lg shadow-slate-500/25"
            >
              <span className="relative z-10 flex items-center gap-2">
                <HiSparkles className="w-5 h-5" />
                View My Work
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border border-foreground/20 text-foreground font-medium rounded-full hover:bg-foreground/5 transition-all backdrop-blur-sm"
            >
              Let&apos;s Talk
            </motion.a>
            
            <motion.a
              href="/Ralph_Levita_Resume.pdf"
              download="Ralph_Levita_Resume.pdf"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-foreground/5 backdrop-blur-sm text-foreground font-medium rounded-full hover:bg-foreground/10 transition-all flex items-center gap-2 border border-foreground/10"
            >
              <HiDownload className="w-5 h-5" />
              Resume
            </motion.a>
          </motion.div>

          {/* Social Links with elegant design */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center gap-6"
          >
            <span className="text-sm text-muted hidden sm:block">Follow me</span>
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-muted/50 to-transparent hidden sm:block" />
            
            <div className="flex gap-3">
              {[
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/ralph-levita-2a5a66208", label: "LinkedIn" },
                { icon: FaFacebook, href: "https://www.facebook.com/RalphLevita", label: "Facebook" },
                { icon: FaInstagram, href: "https://www.instagram.com/imralphhhhh/", label: "Instagram" },
                { icon: SiThreads, href: "https://www.threads.com/@imralphhhhh", label: "Threads" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 rounded-full bg-foreground/5 border border-foreground/10 text-muted hover:text-foreground hover:border-primary/50 hover:bg-primary/10 transition-all backdrop-blur-sm"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center text-muted hover:text-foreground transition-colors group"
          >
            <span className="text-xs tracking-widest uppercase mb-3">Scroll</span>
            <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-2">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-1 h-1 bg-current rounded-full"
              />
            </div>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
