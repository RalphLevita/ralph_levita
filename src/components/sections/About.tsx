"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { HiCode, HiLightningBolt, HiHeart, HiAcademicCap, HiSparkles } from "react-icons/hi";

const highlights = [
  {
    icon: HiCode,
    title: "Full-Stack Expert",
    description: "Next.js, React, Node.js, Laravel",
    gradient: "from-slate-600 to-slate-500",
  },
  {
    icon: HiLightningBolt,
    title: "AI Integration",
    description: "AI-assisted development & automation",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: HiHeart,
    title: "Cloud & DevOps",
    description: "Scalable cloud-based architectures",
    gradient: "from-slate-500 to-slate-400",
  },
  {
    icon: HiAcademicCap,
    title: "Test Automation",
    description: "E2E testing with Playwright",
    gradient: "from-indigo-500 to-blue-500",
  },
];

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "100%", label: "Commitment" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-slate-500/5 to-blue-500/5 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-slate-500/10 to-blue-500/10 border border-slate-400/20 text-sm font-medium mb-6"
          >
            <HiSparkles className="w-4 h-4 text-slate-500" />
            About Me
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Passionate about creating
            <span className="block gradient-text">digital excellence</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Transforming complex challenges into elegant, user-centric solutions 
            through the perfect blend of creativity and technical expertise.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-slate-400/20 animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-8 rounded-full border border-dashed border-blue-400/20 animate-[spin_25s_linear_infinite_reverse]" />
              <div className="absolute inset-16 rounded-full border border-dashed border-indigo-400/20 animate-[spin_20s_linear_infinite]" />
              
              {/* Center content */}
              <div className="absolute inset-24 rounded-full bg-gradient-to-br from-slate-500/20 to-blue-500/20 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <span className="text-7xl mb-2 block">👨‍💻</span>
                  <p className="text-sm text-muted font-medium">Ralph Levita</p>
                </div>
              </div>

              {/* Floating tech badges */}
              {[
                { emoji: "⚛️", position: "top-0 left-1/4", delay: 0 },
                { emoji: "🚀", position: "top-1/4 right-0", delay: 0.5 },
                { emoji: "💎", position: "bottom-1/4 right-0", delay: 1 },
                { emoji: "✨", position: "bottom-0 left-1/4", delay: 1.5 },
                { emoji: "🎯", position: "top-1/4 left-0", delay: 2 },
              ].map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + badge.delay * 0.2, type: "spring" }}
                  className={`absolute ${badge.position}`}
                >
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ repeat: Infinity, duration: 3, delay: badge.delay }}
                    className="w-14 h-14 rounded-2xl bg-card border border-card-border shadow-lg flex items-center justify-center text-2xl backdrop-blur-sm"
                  >
                    {badge.emoji}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
                <span className="w-12 h-1 bg-gradient-to-r from-slate-600 to-blue-500 rounded-full" />
                Who I Am
              </h3>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  I&apos;m a <span className="text-foreground font-medium">Full-Stack Software Engineer</span> with 
                  <span className="text-foreground font-medium"> 5+ years of experience</span> building scalable CRM, POS, 
                  financial, and enterprise web applications across global teams.
                </p>
                <p>
                  Specialized in <span className="text-foreground font-medium">Next.js, React, Node.js, Laravel</span>, 
                  and cloud-based architectures, with growing expertise in <span className="text-foreground font-medium">Python, 
                  AI integration, prompt engineering</span>, and automated testing using Playwright.
                </p>
                <p>
                  Proven ability to integrate <span className="text-foreground font-medium">AI-assisted development workflows</span>, 
                  API-driven systems, and end-to-end testing automation to improve product reliability, 
                  development speed, and user experience 🚀
                </p>
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center p-4 rounded-2xl bg-gradient-to-br from-card to-secondary/50 border border-card-border"
                >
                  <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-6 rounded-3xl bg-card border border-card-border overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} p-0.5 mb-5`}>
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <item.icon className={`w-6 h-6 bg-gradient-to-br ${item.gradient} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
                  <item.icon className={`w-6 h-6`} style={{ color: item.gradient.includes('violet') ? '#8b5cf6' : item.gradient.includes('amber') ? '#f59e0b' : item.gradient.includes('pink') ? '#ec4899' : '#06b6d4' }} />
                </div>
              </div>
              
              <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-muted">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
