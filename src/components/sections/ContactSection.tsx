"use client";

import React, { useState, useEffect } from "react";
import {
  Send,
  CheckCircle,
  ArrowUpRight,
  Clock,
  Copy,
  Check,
  Instagram,
  Github,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePersona } from "@/context/PersonaContext";
import { cn } from "@/lib/utils";

export const ContactSection = () => {
  const { persona } = usePersona();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactEmail = "contact.gansputra@gmail.com";

  // Live WIB / Jakarta Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setLocalTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Message from Portfolio: ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const mailtoSubject = encodeURIComponent(
          `Portfolio Inquiry from ${formData.name}`
        );
        const mailtoBody = encodeURIComponent(
          `Hi Ganang,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:${contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
      }
    } catch {
      const mailtoSubject = encodeURIComponent(
        `Portfolio Inquiry from ${formData.name}`
      );
      const mailtoBody = encodeURIComponent(
        `Hi Ganang,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Inquiries"
      className="w-screen h-full flex-shrink-0 pt-16 pb-12 px-5 sm:px-8 lg:px-12 flex items-center"
    >
      <div
        data-inner-scroll
        className="max-w-[1440px] mx-auto w-full max-h-full overflow-y-auto no-scrollbar py-6 sm:py-8 flex flex-col justify-between gap-6"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-border">
          <div className="space-y-2">
            <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
              04 / Contact
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-foreground leading-none">
              Let&apos;s Build Something
              <span className="text-muted-foreground"> Memorable.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
            {persona === "gexvex"
              ? "Inquiries for GexVex AMV edits, After Effects motion direction, and collaborations."
              : persona === "gstrafx"
              ? "Inquiries for gstrafx graphic posters, typography, and visual art commissions."
              : persona === "gansputra"
              ? "Inquiries for Gansputra fullstack web engineering and software projects."
              : "Available for web engineering, AMV motion editing, and graphic art commissions."}
          </p>
        </div>

        {/* 2-Column Editorial Inquiry Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left: Form (7 cols) */}
          <div className="lg:col-span-7 border border-border bg-card/50 p-5 sm:p-7">
            {isSubmitted ? (
              <div className="text-center py-14 flex flex-col items-center gap-4">
                <CheckCircle size={36} className="text-primary" />
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold uppercase text-foreground">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm">
                    Thank you for reaching out. I&apos;ll review your inquiry and reply shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-muted-foreground"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary outline-none transition-colors placeholder:text-muted-foreground/40"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-muted-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      required
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary outline-none transition-colors placeholder:text-muted-foreground/40"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    Project Details / Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, timeline, or creative inquiry..."
                    className="w-full bg-background border border-border px-3.5 py-2.5 text-sm text-foreground focus:border-primary outline-none transition-colors resize-none placeholder:text-muted-foreground/40"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-foreground text-background hover:bg-primary hover:text-primary-foreground font-mono font-semibold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? "Sending Inquiry..." : "Send Message"}</span>
                  <Send size={13} />
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Desk Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Status & Jakarta Time */}
            <div className="border border-border bg-card/50 p-5 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em]">
                <span className="text-muted-foreground">Status</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-500 font-semibold">
                  <span className="w-1.5 h-1.5 bg-emerald-500" aria-hidden="true" />
                  Available for Work
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center gap-2.5">
                  <Clock size={16} className="text-primary" />
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-muted-foreground">
                      WIB • GMT+7
                    </span>
                    <span className="text-lg font-mono font-bold text-foreground">
                      {localTime || "--:--:--"}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  Jakarta, ID
                </span>
              </div>
            </div>

            {/* Direct Email Copy */}
            <div className="border border-border bg-card/50 p-5 space-y-2.5">
              <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-2 bg-background border border-border px-3 py-2">
                <span className="text-xs font-mono text-foreground truncate">
                  {contactEmail}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider border transition-colors flex items-center gap-1 flex-shrink-0 cursor-pointer",
                    copiedEmail
                      ? "border-emerald-500 text-emerald-500"
                      : "border-border text-foreground hover:border-primary hover:text-primary"
                  )}
                >
                  {copiedEmail ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Social Channels */}
            <div className="border border-border bg-card/50 p-5 space-y-3">
              <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Channels
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2">
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 border border-border hover:border-primary text-xs font-mono text-foreground transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <Instagram size={13} className="text-primary" />
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight size={12} className="text-muted-foreground group-hover:text-primary" />
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 border border-border hover:border-primary text-xs font-mono text-foreground transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <Github size={13} className="text-primary" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight size={12} className="text-muted-foreground group-hover:text-primary" />
                </a>
                <a
                  href="https://discord.com/users/720786910745985124"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 border border-border hover:border-primary text-xs font-mono text-foreground transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle size={13} className="text-primary" />
                    <span>Discord</span>
                  </span>
                  <ArrowUpRight size={12} className="text-muted-foreground group-hover:text-primary" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Copyright Line */}
        <div className="pt-3 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Gansputra. All rights reserved.</span>
          <span>Video Editor — Visual Artist — Developer</span>
        </div>
      </div>
    </section>
  );
};
