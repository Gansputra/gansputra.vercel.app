"use client";

import React, { useState, useEffect } from "react";
import { Send, CheckCircle, ArrowUpRight, Copy, Check, FileText } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePersona } from "@/context/PersonaContext";
import { useLanguage } from "@/context/LanguageContext";
import { WorkflowModal } from "@/components/contact/WorkflowModal";
import { cn } from "@/lib/utils";

const BRIEF_SCOPES = [
  { id: "gfx", label: "GFX / Poster", owner: "gstrafx" },
  { id: "amv", label: "AMV Edit", owner: "GexVex" },
  { id: "web", label: "Web App", owner: "Gansputra" },
  { id: "collab", label: "Collaboration", owner: "All" },
] as const;

type ScopeId = (typeof BRIEF_SCOPES)[number]["id"];

export const ContactSection = () => {
  const { persona } = usePersona();
  const { lang } = useLanguage();
  const isId = lang === "id";
  const [selectedScope, setSelectedScope] = useState<ScopeId | null>(null);
  const [workflowOpen, setWorkflowOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactEmail = "ganangsetyaputra2@gmail.com";

  // Derive default scope from active persona until user picks one explicitly
  const activeScope: ScopeId =
    selectedScope ??
    (persona === "gstrafx"
      ? "gfx"
      : persona === "gexvex"
      ? "amv"
      : persona === "gansputra"
      ? "web"
      : "collab");

  const activeScopeLabel =
    BRIEF_SCOPES.find((s) => s.id === activeScope)?.label ?? "Inquiry";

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
          scope: activeScopeLabel,
          message: formData.message,
          subject: `[${activeScopeLabel}] New Brief from ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const mailtoSubject = encodeURIComponent(
          `[${activeScopeLabel}] Portfolio Inquiry from ${formData.name}`
        );
        const mailtoBody = encodeURIComponent(
          `Hi Ganang,\n\nScope: ${activeScopeLabel}\nName: ${formData.name}\nEmail: ${formData.email}\n\nBrief:\n${formData.message}`
        );
        window.location.href = `mailto:${contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
      }
    } catch {
      const mailtoSubject = encodeURIComponent(
        `[${activeScopeLabel}] Portfolio Inquiry from ${formData.name}`
      );
      const mailtoBody = encodeURIComponent(
        `Hi Ganang,\n\nScope: ${activeScopeLabel}\nName: ${formData.name}\nEmail: ${formData.email}\n\nBrief:\n${formData.message}`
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

  const channelDirectory = [
    {
      index: "01",
      name: "Instagram",
      handle: "@gans.putra_",
      href: siteConfig.links.instagram,
    },
    {
      index: "02",
      name: "TikTok (gstrafx)",
      handle: "@gstra.fx",
      href: siteConfig.links.tiktok,
    },
    {
      index: "03",
      name: "YouTube (GexVex)",
      handle: "@gexvexedit",
      href: siteConfig.links.youtube,
    },
    {
      index: "04",
      name: "GitHub (Gansputra)",
      handle: "github.com/gansputra",
      href: siteConfig.links.github,
    },
    {
      index: "05",
      name: "Discord",
      handle: "Direct Profile",
      href: "https://discord.com/users/720786910745985124",
    },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact and Commission Brief"
      className="w-screen h-full flex-shrink-0 pt-16 pb-[66px] sm:pb-[70px] px-5 sm:px-8 lg:px-12 flex items-center"
    >
      <div
        data-inner-scroll
        className="max-w-[1440px] mx-auto w-full max-h-full overflow-y-auto no-scrollbar py-5 sm:py-8 flex flex-col justify-between gap-6"
      >
        {/* Top Header + Live Jakarta Status */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-border">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em]">
              <span className="text-primary">04 / Contact</span>
              <span className="h-[1px] w-8 bg-border" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-emerald-500 font-semibold">
                <span className="w-1.5 h-1.5 bg-emerald-500" aria-hidden="true" />
                {isId ? "Tersedia untuk Komisi" : "Available for Commissions"}
              </span>
            </div>

            {/* Oversized 1-Click Copy Email Headline */}
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Click to copy email address"
              className="group text-left flex flex-wrap items-center gap-3 sm:gap-4 cursor-pointer"
            >
              <span className="font-display font-bold text-[clamp(1.35rem,3.4vw,2.85rem)] tracking-tight text-foreground group-hover:text-primary transition-colors break-all leading-none">
                {contactEmail}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 border text-[10px] font-mono uppercase tracking-[0.16em] transition-colors",
                  copiedEmail
                    ? "border-emerald-500 text-emerald-500"
                    : "border-border text-muted-foreground group-hover:border-primary group-hover:text-foreground"
                )}
              >
                {copiedEmail ? <Check size={11} /> : <Copy size={11} />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </span>
            </button>
          </div>

          {/* Live Jakarta Time Readout */}
          <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
            <span>Jakarta, ID</span>
            <span className="text-border">•</span>
            <span className="text-foreground font-bold tabular-nums">
              {localTime || "--:--:--"} WIB
            </span>
          </div>
        </div>

        {/* Main Split: Underline Creative Brief (7 cols) + Directory (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Underline Editorial Commission Brief */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <div className="py-12 border-y border-border flex flex-col items-start gap-3">
                <CheckCircle size={28} className="text-primary" />
                <h3 className="font-display text-2xl font-bold uppercase text-foreground">
                  Brief Dispatched
                </h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Thank you for reaching out. I&apos;ve received your {activeScopeLabel} inquiry
                  and will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Interactive Scope Selector Chips */}
                <div className="space-y-2">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                    01 / Select Scope
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {BRIEF_SCOPES.map((scope) => {
                      const isSelected = activeScope === scope.id;
                      return (
                        <button
                          key={scope.id}
                          type="button"
                          onClick={() => setSelectedScope(scope.id)}
                          className={cn(
                            "px-3 py-1.5 border text-[11px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer",
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground font-semibold"
                              : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                          )}
                        >
                          {scope.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Underline Inputs Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground"
                    >
                      02 / Your Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-transparent border-0 border-b border-border focus:border-primary px-0 py-2.5 text-sm sm:text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/35"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground"
                    >
                      03 / Email Address
                    </label>
                    <input
                      id="contact-email"
                      required
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-transparent border-0 border-b border-border focus:border-primary px-0 py-2.5 text-sm sm:text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/35"
                    />
                  </div>
                </div>

                {/* Underline Project Brief Textarea */}
                <div className="space-y-1">
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    04 / Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your goals, timeline, references, or project details..."
                    className="w-full bg-transparent border-0 border-b border-border focus:border-primary px-0 py-2.5 text-sm sm:text-base text-foreground outline-none transition-colors resize-none placeholder:text-muted-foreground/35"
                  />
                </div>

                {/* Submit Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                    Tag: <span className="text-foreground">{activeScopeLabel}</span>
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex items-center gap-3 px-7 py-3.5 bg-foreground text-background hover:bg-primary hover:text-primary-foreground font-mono font-semibold text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span>
                      {isSubmitting
                        ? isId
                          ? "Mengirim..."
                          : "Sending Brief..."
                        : isId
                        ? "Kirim Brief"
                        : "Dispatch Brief"}
                    </span>
                    <Send
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Editorial Channels Directory (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                {isId ? "Kanal Langsung" : "Direct Channels"}
              </span>

              <button
                type="button"
                onClick={() => setWorkflowOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-border hover:border-primary text-[10px] font-mono uppercase tracking-[0.14em] text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                <FileText size={11} />
                <span>{isId ? "Alur Kerja & FAQ" : "Workflow & FAQ"}</span>
              </button>
            </div>

            <div className="border-t border-border">
              {channelDirectory.map((ch) => (
                <a
                  key={ch.index}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-3 border-b border-border flex items-center justify-between gap-4 transition-colors hover:border-primary"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-[10px] font-mono text-primary font-bold">
                      {ch.index}
                    </span>
                    <span className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                      {ch.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="truncate">{ch.handle}</span>
                    <ArrowUpRight
                      size={13}
                      className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Copyright Line */}
        <div className="pt-3 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Gansputra. All rights reserved.</span>
          <span>AMV Editor — Visual Artist — Developer</span>
        </div>
      </div>
      <WorkflowModal isOpen={workflowOpen} onClose={() => setWorkflowOpen(false)} />
    </section>
  );
};
