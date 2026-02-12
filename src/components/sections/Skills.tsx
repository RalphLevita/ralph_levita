"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { HiSparkles } from "react-icons/hi";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiGit,
  SiDocker,
  SiVuedotjs,
  SiPhp,
  SiLaravel,
  SiMysql,
  SiExpress,
  SiDotnet,
  SiAmazonwebservices,
  SiGooglecloud,
  SiBitbucket,
  SiGitlab,
  SiPostman,
  SiTrello,
  SiJira,
  SiApachekafka,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";

const allSkills = [
  // Languages
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: "Languages" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "Languages" },
  { name: "Python", icon: SiPython, color: "#3776AB", category: "Languages" },
  { name: "C#", icon: SiDotnet, color: "#512BD4", category: "Languages" },
  { name: "PHP", icon: SiPhp, color: "#777BB4", category: "Languages" },
  { name: "Java", icon: FaJava, color: "#ED8B00", category: "Languages" },
  // Frontend
  { name: "React.js", icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", category: "Frontend" },
  { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D", category: "Frontend" },
  { name: "React Native", icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", category: "Frontend" },
  // Backend
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", category: "Backend" },
  { name: "Express.js", icon: SiExpress, color: "#ffffff", category: "Backend" },
  { name: ".NET", icon: SiDotnet, color: "#512BD4", category: "Backend" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20", category: "Backend" },
  // Databases
  { name: "MySQL", icon: SiMysql, color: "#4479A1", category: "Databases" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "Databases" },
  { name: "SQL Server", icon: FaDatabase, color: "#CC2927", category: "Databases" },
  // DevOps & Cloud
  { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900", category: "DevOps" },
  { name: "Google Cloud", icon: SiGooglecloud, color: "#4285F4", category: "DevOps" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", category: "DevOps" },
  { name: "Kafka", icon: SiApachekafka, color: "#231F20", category: "DevOps" },
  // Tools
  { name: "Git", icon: SiGit, color: "#F05032", category: "Tools" },
  { name: "Bitbucket", icon: SiBitbucket, color: "#0052CC", category: "Tools" },
  { name: "GitLab", icon: SiGitlab, color: "#FC6D26", category: "Tools" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37", category: "Tools" },
  { name: "Jira", icon: SiJira, color: "#0052CC", category: "Tools" },
  { name: "Trello", icon: SiTrello, color: "#0052CC", category: "Tools" },
];

const categories = ["All", "Languages", "Frontend", "Backend", "Databases", "DevOps", "Tools"];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills = activeCategory === "All" 
    ? allSkills 
    : allSkills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-transparent to-secondary/50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-slate-500/10 to-blue-500/10 border border-slate-400/20 text-sm font-medium mb-6"
          >
            <HiSparkles className="w-4 h-4 text-slate-500" />
            My Expertise
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Technologies &
            <span className="block gradient-text">tools I master</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A curated collection of technologies I use to bring ideas to life, 
            from concept to deployment.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex gap-2 p-1.5 rounded-full bg-foreground/5 border border-foreground/5">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? "text-white"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {activeCategory === category && (
                  <motion.div
                    layoutId="activeSkillCategory"
                    className="absolute inset-0 bg-gradient-to-r from-slate-600 to-slate-500 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Skills Grid - Bento style */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className="relative p-6 rounded-2xl bg-card border border-card-border overflow-hidden transition-all duration-300 hover:border-slate-400/30">
                {/* Glow effect on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at center, ${skill.color}15 0%, transparent 70%)`
                  }}
                />
                
                {/* Icon */}
                <div className="relative flex flex-col items-center text-center">
                  <motion.div
                    animate={hoveredSkill === skill.name ? { rotate: [0, -10, 10, 0] } : {}}
                    transition={{ duration: 0.5 }}
                    className="mb-4"
                  >
                    <skill.icon
                      className="w-10 h-10 transition-all duration-300"
                      style={{ color: hoveredSkill === skill.name ? skill.color : 'currentColor' }}
                    />
                  </motion.div>
                  <span className="font-medium text-sm">{skill.name}</span>
                  <span className="text-xs text-muted mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {skill.category}
                  </span>
                </div>

                {/* Bottom border glow */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(to right, transparent, ${skill.color}, transparent)` }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted mb-6">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {[
              "REST APIs", "CI/CD", "Node-RED", "Playwright", "shadcn/ui",
              "NoSQL", "SQL", "Agile/Scrum", "AI Integration", "Prompt Engineering",
              "Visual Studio", "Automated Testing", "API Development"
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.03 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-card border border-card-border rounded-full text-sm hover:border-slate-400/30 hover:bg-slate-500/5 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
