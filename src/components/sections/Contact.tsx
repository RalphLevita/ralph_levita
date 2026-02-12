"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { HiMail, HiLocationMarker, HiPaperAirplane, HiSparkles, HiArrowRight, HiPhone } from "react-icons/hi";
import { FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import { SiThreads } from "react-icons/si";

// Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY = "f563f0bf-97e9-49ee-919a-44a4bb056c34";

const socialLinks = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/ralph-levita-2a5a66208", label: "LinkedIn", color: "#0A66C2" },
  { icon: FaFacebook, href: "https://www.facebook.com/RalphLevita", label: "Facebook", color: "#1877F2" },
  { icon: FaInstagram, href: "https://www.instagram.com/imralphhhhh/", label: "Instagram", color: "#E4405F" },
  { icon: SiThreads, href: "https://www.threads.com/@imralphhhhh", label: "Threads", color: "#000000" },
];

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          subject: formState.subject,
          message: formState.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setFormState({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        throw new Error(result.message || "Something went wrong");
      }
    } catch (err) {
      console.error("Form Error:", err);
      setError("Failed to send message. Please try again or email me directly.");
      setTimeout(() => setError(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-full blur-3xl" />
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
            Get In Touch
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Let&apos;s create
            <span className="block gradient-text">something amazing</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. 
            Let&apos;s discuss how we can work together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Main CTA Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-700 to-slate-600 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl" />
              
              <div className="relative">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to start your project?
                </h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  I&apos;m currently available for freelance work and exciting collaborations. 
                  Let&apos;s build something extraordinary together.
                </p>
                <a
                  href="mailto:ralph.levita30@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-700 font-medium rounded-full hover:bg-white/90 transition-colors"
                >
                  <HiMail className="w-5 h-5" />
                  Send me an email
                  <HiArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-slate-500/10 to-blue-500/10">
                  <HiMail className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-sm text-muted">Email</p>
                  <p className="font-medium">ralph.levita30@gmail.com</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10">
                  <HiPhone className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted">Phone</p>
                  <p className="font-medium">+63 917 936 8750</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-card-border"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10">
                  <HiLocationMarker className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="font-medium">Batangas City, Philippines 🇵🇭</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-muted mb-4">Connect with me</p>
              <div className="flex gap-3">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl bg-card border border-card-border hover:border-slate-400/30 transition-all group"
                  >
                    <link.icon 
                      className="w-5 h-5 text-muted group-hover:text-foreground transition-colors" 
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-card border border-card-border">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium">
                    Name
                  </label>
                  <div className={`relative rounded-xl border transition-all duration-300 ${
                    focusedField === 'name' ? 'border-slate-400 ring-4 ring-slate-400/10' : 'border-card-border'
                  }`}>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-4 py-3.5 bg-transparent rounded-xl focus:outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email
                  </label>
                  <div className={`relative rounded-xl border transition-all duration-300 ${
                    focusedField === 'email' ? 'border-slate-400 ring-4 ring-slate-400/10' : 'border-card-border'
                  }`}>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-4 py-3.5 bg-transparent rounded-xl focus:outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <label htmlFor="subject" className="block text-sm font-medium">
                  Subject
                </label>
                <div className={`relative rounded-xl border transition-all duration-300 ${
                  focusedField === 'subject' ? 'border-slate-400 ring-4 ring-slate-400/10' : 'border-card-border'
                }`}>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3.5 bg-transparent rounded-xl focus:outline-none"
                    placeholder="Project Inquiry"
                  />
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <label htmlFor="message" className="block text-sm font-medium">
                  Message
                </label>
                <div className={`relative rounded-xl border transition-all duration-300 ${
                  focusedField === 'message' ? 'border-slate-400 ring-4 ring-slate-400/10' : 'border-card-border'
                }`}>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 bg-transparent rounded-xl focus:outline-none resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                  isSubmitted
                    ? "bg-green-500 text-white"
                    : error
                    ? "bg-red-500 text-white"
                    : "bg-gradient-to-r from-slate-700 to-slate-600 text-white shadow-lg shadow-slate-500/25 hover:shadow-slate-500/40"
                } disabled:opacity-70`}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : isSubmitted ? (
                  <>
                    <span>✓</span>
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <HiPaperAirplane className="w-5 h-5 rotate-90" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
