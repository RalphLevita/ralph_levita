"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { HiExternalLink, HiSparkles, HiArrowRight } from "react-icons/hi";

const projects = [
  {
    title: "B-ticket",
    description:
      "Your All-in-One Coupon & Deals app for food, travel, and lifestyle experiences in the Philippines.",
    tags: ["Next.js", "Shadcn UI", "Tailwind CSS", "TypeScript"],
    live: "https://b-ticket.ph/en",
    gradient: "from-blue-500 to-indigo-500",
    emoji: "🎟️",
  },
  {
    title: "RoboCharge",
    description:
      "A modern management platform. Everything related to the use and management of charging points and charging tags is supported by the platform.",
    tags: ["Vue.js", "Tailwind CSS", "Shadcn", "C#", ".NET Core"],
    live: "https://robo-charge.com/",
    gradient: "from-green-500 to-teal-500",
    emoji: "⚡",
  },
  {
    title: "Women's Business Club",
    description:
      "A platform offering networking, mentorship, and resources to support female entrepreneurs and professionals in growing their businesses.",
    tags: ["MongoDB", "Express", "React", "Node.js", "TypeScript"],
    live: "https://www.womensbusiness.club/",
    gradient: "from-pink-500 to-purple-500",
    emoji: "👩‍💼",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/5 to-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-slate-500/5 to-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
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
            Featured Work
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Projects that
            <span className="block gradient-text">showcase my craft</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A selection of projects that demonstrate my passion for building 
            exceptional digital products.
          </p>
          <p className="text-sm text-muted/70 max-w-xl mx-auto mt-4 italic">
            Note: As a system/enterprise developer, most of my work is proprietary or under NDA.
          </p>
        </motion.div>

        {/* All Projects - Same style cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative"
            >
              <div className="relative h-full p-8 rounded-3xl bg-card border border-card-border overflow-hidden transition-all duration-500 hover:border-slate-400/30">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Floating emoji */}
                <motion.div 
                  animate={hoveredProject === index ? { y: -5, rotate: [0, -10, 10, 0] } : { y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl mb-6"
                >
                  {project.emoji}
                </motion.div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-secondary/80 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-sm text-primary hover:text-primary-dark transition-colors"
                    >
                      <HiExternalLink className="w-4 h-4" />
                      Live Demo
                    </motion.a>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
