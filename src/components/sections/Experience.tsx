"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { HiCalendar, HiLocationMarker, HiBriefcase, HiChevronRight } from "react-icons/hi";

const experiences = [
  {
    title: "Frontend Engineer",
    company: "B-ticket",
    location: "Bonifacio Global City, Philippines",
    period: "Aug 2025 - Present",
    type: "Full-time",
    current: true,
    description: [
      "Develop and maintain scalable web applications using Next.js, TypeScript, and modern React architecture",
      "Integrate AI-assisted development workflows and prompt-driven coding to accelerate feature delivery",
      "Implement Playwright end-to-end automated testing, improving release confidence",
      "Design and integrate RESTful and third-party APIs for business-critical functionality",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Playwright", "REST APIs"],
    color: "#8B5CF6",
  },
  {
    title: "Full Stack Developer",
    company: "Pronexis",
    location: "Utah, USA (Remote)",
    period: "Dec 2024 - Aug 2025",
    type: "Full-time",
    current: false,
    description: [
      "Built and maintained a CRM platform for customer management and automated workflows",
      "Implemented Kafka-based pipelines for asynchronous event processing",
      "Developed POS-like order management systems with React, Next.js, Laravel, and MySQL",
      "Enhanced RESTful APIs powering CRM dashboards and reporting tools",
    ],
    technologies: ["React", "Next.js", "Laravel", "MySQL", "Kafka"],
    color: "#EC4899",
  },
  {
    title: "Full Stack Developer",
    company: "RoboCharge",
    location: "Netherlands (Remote)",
    period: "Nov 2024 - Jan 2025",
    type: "Part-time",
    current: false,
    description: [
      "Developed internal equipment management systems similar to POS/workshop dashboards",
      "Built IoT-connected monitoring tools and admin systems for device tracking",
      "Improved backend logic, UI flow, and application reliability",
    ],
    technologies: [".NET", "C#", "Vue.js", "SQL Server", "IoT"],
    color: "#F59E0B",
  },
  {
    title: "Full Stack Developer",
    company: "Vertere Global | Pru Life UK",
    location: "BGC, Philippines",
    period: "Aug 2023 - Dec 2024",
    type: "Full-time",
    current: false,
    description: [
      "Maintained Withdrawal Processing System for customer policy transactions",
      "Conducted security scanning using Aqua, Sonatype, and Polaris",
      "Developed features using React.js, Node-RED, and JavaScript",
    ],
    technologies: ["React.js", "Node-RED", "JavaScript", "Security"],
    color: "#06B6D4",
  },
  {
    title: "Lead Developer",
    company: "Women's Business Club",
    location: "UK (Remote)",
    period: "Jun 2023 - Feb 2024",
    type: "Freelance",
    current: false,
    description: [
      "Led end-to-end development of membership, CRM, and e-commerce systems",
      "Built dynamic UI components and scalable backend services with Node.js",
      "Managed AWS deployments and client communications",
    ],
    technologies: ["Node.js", "JavaScript", "AWS", "Postman"],
    color: "#10B981",
  },
  {
    title: "Jr. Software Engineer",
    company: "Xypher Solutions Inc.",
    location: "Cavite, Philippines",
    period: "Jun 2021 - Jul 2023",
    type: "Full-time",
    current: false,
    description: [
      "Built MERN-based platforms including CRM, e-commerce, and POS systems",
      "Developed backend with Node.js/MongoDB, frontend with React.js/React Native",
      "Created reusable UI components for mobile and web applications",
    ],
    technologies: ["React.js", "React Native", "Node.js", "MongoDB"],
    color: "#8B5CF6",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-slate-400/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-6"
          >
            <span className="text-sm">💼</span>
            <span className="text-sm font-medium">Career Journey</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Professional{" "}
            <span className="bg-gradient-to-r from-slate-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            5+ years of building scalable applications across global teams.
          </p>
        </motion.div>

        {/* Interactive Experience Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid lg:grid-cols-[320px,1fr] gap-6"
        >
          {/* Left: Company List */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-hide">
            {experiences.map((exp, index) => (
              <motion.button
                key={exp.company}
                onClick={() => setActiveIndex(index)}
                whileHover={{ x: 4 }}
                className={`relative flex-shrink-0 text-left p-4 rounded-xl border transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-card border-slate-400/50 shadow-lg shadow-slate-500/10"
                    : "bg-card/50 border-card-border hover:border-foreground/20"
                }`}
              >
                {/* Active indicator */}
                {activeIndex === index && (
                  <motion.div
                    layoutId="activeExp"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full"
                    style={{ backgroundColor: exp.color }}
                  />
                )}
                
                <div className="flex items-start gap-3">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ backgroundColor: exp.color + "20", color: exp.color }}
                  >
                    {exp.company.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm truncate">{exp.company}</h4>
                    <p className="text-xs text-muted truncate">{exp.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted">{exp.period}</span>
                      {exp.current && (
                        <span className="px-1.5 py-0.5 text-[10px] font-medium bg-green-500/20 text-green-500 rounded">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right: Experience Details */}
          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 md:p-8 rounded-2xl bg-card border border-card-border h-full"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: experiences[activeIndex].color }}
                      />
                      <span 
                        className="text-sm font-medium"
                        style={{ color: experiences[activeIndex].color }}
                      >
                        {experiences[activeIndex].type}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-1">
                      {experiences[activeIndex].title}
                    </h3>
                    <p className="text-lg text-muted">{experiences[activeIndex].company}</p>
                  </div>
                  
                  <div className="flex flex-col gap-1 text-sm text-muted">
                    <span className="flex items-center gap-2">
                      <HiCalendar className="w-4 h-4" />
                      {experiences[activeIndex].period}
                    </span>
                    <span className="flex items-center gap-2">
                      <HiLocationMarker className="w-4 h-4" />
                      {experiences[activeIndex].location}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3 mb-6">
                  {experiences[activeIndex].description.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <HiChevronRight 
                        className="w-4 h-4 mt-1 flex-shrink-0"
                        style={{ color: experiences[activeIndex].color }}
                      />
                      <p className="text-muted">{item}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Technologies */}
                <div>
                  <p className="text-sm font-medium mb-3">Technologies Used</p>
                  <div className="flex flex-wrap gap-2">
                    {experiences[activeIndex].technologies.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.05 }}
                        className="px-3 py-1.5 text-sm rounded-lg border"
                        style={{ 
                          backgroundColor: experiences[activeIndex].color + "10",
                          borderColor: experiences[activeIndex].color + "30",
                          color: experiences[activeIndex].color
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
