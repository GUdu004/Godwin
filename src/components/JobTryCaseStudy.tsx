"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ZoomIn,
  Cpu,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Database,
  Layers,
  GraduationCap,
  Briefcase,
  BookOpen,
} from "lucide-react";
import { ImageLightbox } from "./ImageLightbox";

export default function JobTryCaseStudy() {
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  const metrics = [
    {
      label: "Explainable AI Matching",
      value: "4-Factor",
      unit: "AI Score",
      desc: "Weighted algorithm scoring 40% skills, 30% AVI academic stability, 20% faculty endorsements, and 10% availability with fairness imputation.",
    },
    {
      label: "Tone-Directed Brief Optimizer",
      value: "4-Model",
      unit: "LLM Bridge",
      desc: "OpenRouter multi-model fallback chain refining employer briefs across Technical, Academic, and Milestone-Driven tones within a 6s budget.",
    },
    {
      label: "Role-Aware AI Ecosystem",
      value: "4 Portals",
      unit: "Dual Escrow",
      desc: "Student, Employer, Faculty, and Admin portals uniting SchoolTry SSO, automated AI chat moderation, and Stripe + Paystack escrow.",
    },
  ];

  const matchingWeights = [
    { label: "Skill Intersection & Discipline Affinity", pct: "40%", width: "w-[40%]", note: "Direct skill overlap with domain fallback when niche briefs have zero exact matches." },
    { label: "Academic Vulnerability Index (AVI)", pct: "30%", width: "w-[30%]", note: "Standardized institutional readiness score that keeps raw CGPAs private." },
    { label: "Verified Faculty Endorsements", pct: "20%", width: "w-[20%]", note: "Lecturer-approved endorsements tied directly to the brief's requested skills." },
    { label: "Real-Time Availability & Exam Guard", pct: "10%", width: "w-[10%]", note: "Declared weekly hours plus automatic flagging of upcoming exam overlaps." },
  ];

  const portals = [
    {
      icon: <GraduationCap className="w-4 h-4" />,
      role: "Student Scholars",
      summary: "Pre-filtered AI job feed, 0 to 100 match rings, Profile Strength feedback loop, and exam-aware availability.",
    },
    {
      icon: <Briefcase className="w-4 h-4" />,
      role: "Employers",
      summary: "LLM brief refiner with 3 tone directives, ranked top candidate matches, MFA wallet funding, and milestone escrow.",
    },
    {
      icon: <BookOpen className="w-4 h-4" />,
      role: "University Staff",
      summary: "Faculty endorsement approvals that feed the AI engine, contract supervision, consultations, and academic briefs.",
    },
    {
      icon: <ShieldCheck className="w-4 h-4" />,
      role: "Platform Admins",
      summary: "AI-flagged chat moderation review queue, immutable consent versioning, dispute resolution, and split calculators.",
    },
  ];

  const dashboardScreens = [
    {
      title: "1. Student Dashboard & AI Match Hub",
      tag: "Live Dashboard",
      desc: "Surfaces the student's 85% AVI matching score, Tier 1 institutional badge, top AI-ranked opportunities with circular match rings (98, 92), and a Profile Strength loop showing how new work samples raise future match scores.",
      image: "/images/projects/jobtry/07_student_dashboard.png",
    },
    {
      title: "2. Explainable AI Matched Jobs Feed",
      tag: "AI Matching UX",
      desc: "Unqualified briefs are filtered out before students see them. Each card shows a transparent 0 to 100 match ring, estimated win probability (64% Fair), escrow-funded badge, and an expandable Why You Matched breakdown.",
      image: "/images/projects/jobtry/08_student_find_job.png",
    },
    {
      title: "3. AI-Ready Verified Portfolio & Exam Guard",
      tag: "Privacy & Guardrails",
      desc: "Institution-verified skills, Tier 1 cohort band (with exact grades hidden), and an automatic exam-period guardrail that flags overlapping briefs before a student applies.",
      image: "/images/projects/jobtry/10_student_portfolio.png",
    },
    {
      title: "4. Escrow-Backed Contracts & Milestones",
      tag: "Delivery & Trust",
      desc: "Tracks locked escrow ($1.2k), milestone progression, offer reviews, and AI-moderated contract messaging in one structured workspace.",
      image: "/images/projects/jobtry/09_student_contracts.png",
    },
    {
      title: "5. Faculty Oversight & Advisory Dashboard",
      tag: "Staff Portal",
      desc: "Gives lecturers a dedicated command center for supervised talent averages (95%), active paid consultations, milestone sign-offs, and departmental job postings.",
      image: "/images/projects/jobtry/11_staff_dashboard.png",
    },
    {
      title: "6. Academic Job Commissioning & Live Splits",
      tag: "Workflow UX",
      desc: "Guided 3-step commissioning wizard with real-time compensation splits across student stipend (75%), platform fee, and faculty oversight pool under university milestone protection.",
      image: "/images/projects/jobtry/12_staff_post_job.png",
    },
  ];

  const publicSurfaces = [
    {
      title: "3-Step AI Matching & Escrow Flow",
      tag: "Onboarding Narrative",
      image: "/images/projects/jobtry/02_how_it_works.png",
    },
    {
      title: "Academic Privacy & Standardized Tiers",
      tag: "Trust Policy",
      image: "/images/projects/jobtry/03_talent_tiers.png",
    },
    {
      title: "Asymmetric Skill Category Discovery",
      tag: "Discovery UI",
      image: "/images/projects/jobtry/04_categories.png",
    },
  ];

  const designTokens = [
    { name: "SchoolTry Yellow", hex: "#FCCA04", swatch: "#fcca04", usage: "Primary brand accent, AI match rings & key CTAs" },
    { name: "Soft Gold Tint", hex: "#FEF4CD", swatch: "#fef4cd", usage: "Active nav states, tier badges & summary strips" },
    { name: "Deep Ink", hex: "#181918", swatch: "#181918", usage: "High-contrast headings, dark panels & typography" },
    { name: "Neutral Canvas", hex: "#F9F9F9", swatch: "#f9f9f9", usage: "Clean breathable workspace background across portals" },
    { name: "Verified Green", hex: "#00C247", swatch: "#00c247", usage: "Escrow funded states, endorsements & approvals" },
    { name: "Academic Blue", hex: "#1B7FDC", swatch: "#1b7fdc", usage: "Faculty & staff badges, system info & analytics" },
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-secondary">
      {/* Breadcrumb Back Link */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work Overview</span>
        </Link>
      </div>

      {/* Hero Header */}
      <header className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">
        <span className="section-label">Case Study: AI Product Build · Talent Matching &amp; LLM Workflows</span>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-text-primary">
          JobTry AI
        </h1>

        <p className="text-xl sm:text-2xl text-text-secondary max-w-4xl leading-snug font-normal">
          An AI-first university talent and project marketplace by SchoolTry, combining an explainable 4-factor AI matching engine, tone-directed LLM brief refinement, automated chat moderation, and privacy-preserving academic tiers.
        </p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border-muted max-w-4xl text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Role</span>
            <span className="text-text-primary font-bold">Lead Product Designer (UI/UX, Design System &amp; Frontend)</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Timeline</span>
            <span className="text-text-primary font-bold">2026</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Domain</span>
            <span className="text-text-primary font-bold">AI Product Build / EdTech Marketplace</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Scope</span>
            <span className="text-text-primary font-bold">35+ Views · 4 Role-Aware Portals</span>
          </div>
        </div>
      </header>

      {/* Main Full-Bleed Hero Image Showcase */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div
          className="fabrica-card relative group aspect-[16/9] w-full cursor-pointer bg-[#181918]"
          onClick={() =>
            setActiveImage({
              src: "/images/projects/jobtry/01_landing_hero.png",
              alt: "JobTry AI by SchoolTry: AI Campus Talent Marketplace Hero",
            })
          }
        >
          <img
            src="/images/projects/jobtry/01_landing_hero.png"
            alt="JobTry AI Hero Interface"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
          <div className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-xs">
            <ZoomIn className="w-4 h-4" />
            <span>Click to View High-Res Screen</span>
          </div>
        </div>
      </section>

      {/* Key Metric Cards: split-card hover-merge layout */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((m, idx) => (
            <div key={idx} className="group flex flex-col">
              {/* Upper card */}
              <div
                className="
                  border border-border-muted bg-bg-secondary fabrica-shadow
                  rounded-2xl group-hover:rounded-b-none
                  p-6 mb-[5px] group-hover:mb-0
                  group-hover:[border-bottom-color:transparent]
                  transition-all duration-300 ease-in-out
                "
              >
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-4xl font-extrabold text-text-primary leading-none tracking-tight">
                      {m.value}
                    </span>
                    <span className="text-4xl font-normal text-text-secondary leading-none tracking-tight">
                      {m.unit}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-text-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Lower card */}
              <div
                className="
                  border border-border-muted bg-bg-secondary fabrica-shadow
                  rounded-2xl group-hover:rounded-t-none
                  p-6 flex flex-col justify-between min-h-[240px]
                  group-hover:[border-top-color:transparent]
                  transition-all duration-300 ease-in-out
                "
              >
                <span className="text-xl font-semibold text-text-secondary text-right leading-snug">
                  {m.label}
                </span>
                <p className="text-xs text-text-secondary leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Narrative */}
      <article className="max-w-7xl mx-auto px-6 flex flex-col gap-24 pb-24">
        {/* Section 01: AI Product Architecture */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="section-label">01. AI Product Design &amp; Architecture</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight">
              Designing Explainable, Fair, and Guardrailed AI Systems
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Rather than bolting a generic chatbot onto a job board, JobTry AI embeds intelligence directly into the three highest-friction moments of campus hiring: scoping vague project briefs, matching verified talent without exposing grades, and keeping contract communication safe.
            </p>
          </div>

          {/* Weighted AI Matching Engine Visual Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 rounded-3xl bg-bg-secondary border border-border-muted fabrica-shadow">
            <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-tertiary border border-border-muted text-xs font-semibold text-text-primary w-fit">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Core AI Engine · heuristic-weighted-v1</span>
                </div>
                <h3 className="text-2xl font-bold text-text-primary tracking-tight">
                  Explainable 4-Factor Candidate Matching
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Every published project triggers <code className="text-text-primary">AiMatchingService</code> across verified students and academic staff. Candidates only see jobs they genuinely qualify for, paired with a transparent 0 to 100 match ring and plain-language reasoning.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-primary border border-border-muted flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Built-In Fairness Imputation
                </span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Because faculty staff have no student AVI or lecturer endorsements, the engine imputes the student pool&apos;s average for both factors so staff are neither penalized as zero nor unfairly favored over students.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4 justify-center">
              {matchingWeights.map((w) => (
                <div key={w.label} className="p-4 rounded-2xl bg-bg-primary border border-border-muted flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-text-primary">{w.label}</span>
                    <span className="font-mono text-xs font-bold text-text-primary px-2 py-0.5 rounded-md bg-[#FEF4CD] text-[#7E6502]">
                      {w.pct}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-bg-tertiary overflow-hidden">
                    <div className={`h-full rounded-full bg-[#FCCA04] ${w.width}`} />
                  </div>
                  <p className="text-[11px] text-text-secondary leading-relaxed">{w.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 AI Capability Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-3">
              <div className="w-9 h-9 rounded-xl bg-bg-tertiary border border-border-muted flex items-center justify-center text-text-primary">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Tone-Directed LLM Brief Refiner</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Employers turn rough notes into structured student-ready briefs using three selectable prompt directives: <strong>Technical</strong>, <strong>Academic</strong>, or <strong>Milestone-Driven</strong>.
              </p>
              <ul className="mt-1 flex flex-col gap-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Anti-hallucination rule: never invents unrequested skills</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>4-model OpenRouter fallback chain with 6s timeout</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-3">
              <div className="w-9 h-9 rounded-xl bg-bg-tertiary border border-border-muted flex items-center justify-center text-text-primary">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">Profile Strength &amp; Win Probability</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Instead of opaque black-box rejections, the UI translates AI signals into actionable student coaching: Profile Strength rings, estimated chance of winning, and overnight re-matching when skills or work samples are added.
              </p>
              <ul className="mt-1 flex flex-col gap-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Zero raw CGPA or star ratings exposed to recruiters</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Exam-calendar overlap warnings before applying</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-3">
              <div className="w-9 h-9 rounded-xl bg-bg-tertiary border border-border-muted flex items-center justify-center text-text-primary">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-text-primary">AI Chat Moderation &amp; Safety</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Contract conversations run automated safety classification (<code className="text-text-primary">ai_flagged</code> + reason logging) to detect off-platform payment solicitation or policy breaches, routing cases straight to the Admin moderation queue.
              </p>
              <ul className="mt-1 flex flex-col gap-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Protects students from escrow circumvention</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Human-in-the-loop admin review &amp; audit trail</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 02: Live Production Dashboards */}
        <section className="flex flex-col gap-10">
          <div>
            <span className="section-label">02. Live Product Dashboards</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Real Authenticated Views from the Running Application
            </h2>
            <p className="text-sm text-text-secondary max-w-2xl mt-2 leading-relaxed">
              Captured directly from the live Vue 3 frontend backed by Docker and Laravel. Click any dashboard screen to inspect full-resolution AI match rings, escrow states, and faculty oversight flows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dashboardScreens.map((screen, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-border-muted overflow-hidden fabrica-shadow flex flex-col"
              >
                <div
                  className="relative group aspect-[16/9] bg-white border-b border-border-muted cursor-pointer overflow-hidden"
                  onClick={() => setActiveImage({ src: screen.image, alt: screen.title })}
                >
                  <img
                    src={screen.image}
                    alt={screen.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold text-text-primary border border-black/10">
                    {screen.tag}
                  </span>
                  <div className="absolute top-3 right-3 p-2 rounded-lg bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-2 bg-bg-secondary flex-grow">
                  <h3 className="text-lg font-bold text-text-primary">{screen.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{screen.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 03: Multi-Portal Ecosystem & Public Trust Surfaces */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl">
            <span className="section-label">03. Multi-Portal Ecosystem &amp; Acquisition UX</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Four Role-Aware Portals Backed by Transparent Trust Positioning
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {portals.map((p, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-bg-tertiary border border-border-muted flex items-center justify-center text-text-primary">
                  {p.icon}
                </div>
                <h3 className="text-sm font-bold text-text-primary">{p.role}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{p.summary}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publicSurfaces.map((s, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-border-muted overflow-hidden fabrica-shadow flex flex-col"
              >
                <div
                  className="relative group aspect-[16/9] bg-white border-b border-border-muted cursor-pointer overflow-hidden"
                  onClick={() => setActiveImage({ src: s.image, alt: s.title })}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-semibold text-text-primary border border-black/10">
                    {s.tag}
                  </span>
                  <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="p-4 bg-bg-secondary">
                  <h4 className="text-xs font-bold text-text-primary">{s.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 04: Visual Language & Design System */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl">
            <span className="section-label">04. Design System &amp; Brand Tokens</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              SchoolTry Yellow, High-Contrast Ink, and Instrument Sans
            </h2>
            <p className="text-sm text-text-secondary mt-3 leading-relaxed">
              Unified the marketing site and all four authenticated portals under a semantic Tailwind v4 token architecture. High-visibility <strong>SchoolTry Yellow (#FCCA04)</strong> anchors AI match rings and primary actions against calm <strong>#F9F9F9</strong> surfaces and crisp <strong>#181918</strong> typography set in <strong>Instrument Sans</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {designTokens.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border-muted bg-bg-secondary overflow-hidden flex flex-col"
              >
                <div
                  className="h-20 w-full border-b border-border-muted"
                  style={{ backgroundColor: t.swatch }}
                />
                <div className="p-3.5 flex flex-col gap-1">
                  <span className="text-xs font-bold text-text-primary">{t.name}</span>
                  <span className="font-mono text-[10px] text-text-muted">{t.hex}</span>
                  <span className="text-[11px] text-text-secondary leading-snug mt-1">{t.usage}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 05: Research, Discovery & Product Validation */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl">
            <span className="section-label">05. Research, Discovery &amp; Product Validation</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Solving the Campus Portfolio Catch-22 Without Compromising Academics
            </h2>
            <p className="text-sm text-text-secondary mt-3 leading-relaxed">
              Every core UX and AI decision traced back to three validated tensions across SchoolTry&apos;s student, lecturer, and employer ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">Insight 01 · Student Supply</span>
              <h3 className="text-base font-bold text-text-primary">The Campus Portfolio Catch-22</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Students need flexible campus income for sustenance, yet cannot get hired without a portfolio and cannot build one without getting hired. On generalist platforms, they burn out competing against seasoned professionals.
              </p>
              <div className="pt-3 mt-auto border-t border-border-muted text-xs text-text-primary">
                <span className="font-semibold">Product Response:</span> A shielded peer-only marketplace at a standardized $10 to $15/hr tier with Behance-inspired portfolios that auto-generate verified artifacts on project completion.
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">Insight 02 · Academic Safeguard</span>
              <h3 className="text-base font-bold text-text-primary">Academic Vulnerability Index (AVI) Gating</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Partner institutions needed assurance that freelance work would not derail struggling students, while students needed their raw CGPAs protected from external recruiters.
              </p>
              <div className="pt-3 mt-auto border-t border-border-muted text-xs text-text-primary">
                <span className="font-semibold">Product Response:</span> Integrated CGPA stability into the AI matching engine as standardized AVI tiers, automatically gating high-vulnerability students from taking jobs while keeping raw grades private.
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">Insight 03 · Demand &amp; Trust</span>
              <h3 className="text-base font-bold text-text-primary">Low-Risk Delegation &amp; Platform Integrity</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Agile SMEs and founders needed affordable delegation without hiring full-time staff, while lecturers sought structured consulting income and oversight without off-platform leakage.
              </p>
              <div className="pt-3 mt-auto border-t border-border-muted text-xs text-text-primary">
                <span className="font-semibold">Product Response:</span> Service-Bridge SSO with SchoolTry, MFA-gated escrow splits (75% student / 25% platform; 10% institutional lecturer consultancy fee), and AI chat monitoring against circumvention.
              </div>
            </div>
          </div>

          {/* Target KPIs & Success Benchmarks */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: "$10-$15/hr", label: "Standardized Fair Student Tier" },
              { value: ">60%", label: "Target Monthly Liquidity Index" },
              { value: ">30%", label: "Eligible SchoolTry Adoption Target" },
              { value: ">60%", label: "Senior-Year Full-Time Conversion Goal" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="p-4 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-1"
              >
                <span className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight">
                  {kpi.value}
                </span>
                <span className="text-[11px] text-text-muted leading-snug">{kpi.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 06: Full-Stack AI Architecture */}
        <section>
          <div className="dark-panel px-6 sm:px-12 py-10 sm:py-12 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">
                06. Full-Stack AI Build
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Vue 3 Frontend + Laravel API + OpenRouter AI Bridge.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Cpu className="w-4 h-4 text-white/70" />
                  <span>AI Services &amp; LLM Worker</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Weighted <code className="text-white/80">AiMatchingService</code>, Python <code className="text-white/80">ai_bridge_worker.py</code> routing OpenRouter fallback models (Gemma 4, LFM 2.5, Dots 3, Nemotron Ultra), and automated chat moderation.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Layers className="w-4 h-4 text-white/70" />
                  <span>Vue 3 &amp; Tokenized UI</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  TypeScript, Vite, Pinia, Tailwind CSS v4 semantic tokens, role-guarded Vue Router across 35+ views, Clerk Vue auth, and Stripe.js.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Database className="w-4 h-4 text-white/70" />
                  <span>Laravel API &amp; SchoolTry SSO</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Sanctum session security, server-to-server institution sync, immutable consent versioning, and dual Stripe/Paystack escrow webhooks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Next Case Study Navigation */}
        <section className="pt-8 border-t border-border-muted flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
              Next Case Study
            </span>
            <span className="text-xl font-bold text-text-primary">
              Modda Sörmland VR: Social VR Classroom &amp; Spatial UX
            </span>
          </div>
          <Link
            href="/projects/modda-sormland"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bg-tertiary border border-border-muted text-text-primary hover:bg-text-primary hover:text-bg-secondary transition-all text-xs font-semibold w-fit"
          >
            <span>Explore Modda Sörmland VR</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </article>

      {/* Lightbox Modal */}
      {activeImage && (
        <ImageLightbox
          src={activeImage.src}
          alt={activeImage.alt}
          isOpen={!!activeImage}
          onClose={() => setActiveImage(null)}
        />
      )}
    </div>
  );
}
