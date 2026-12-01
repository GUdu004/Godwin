"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  ZoomIn,
  ShieldCheck,
  Users,
  Globe,
  CheckCircle2,
  Code2,
  Database,
  Smartphone,
} from "lucide-react";
import { ImageLightbox } from "./ImageLightbox";

export default function MyContributionCaseStudy() {
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  const walkthroughFlows = [
    {
      step: "01",
      title: "Non-Custodial Onboarding",
      duration: "16s",
      copy: "Clarifies bank-to-bank direct transfers and dual confirmations before asking for account creation.",
      gif: "/images/projects/my-contribution/preview_1_onboarding_16s.gif",
    },
    {
      step: "02",
      title: "Zero-Cost Auth & Sign-Up",
      duration: "19s",
      copy: "Email/password + Google OAuth with local language selection and receiving bank setup.",
      gif: "/images/projects/my-contribution/preview_2_auth_signup_19s.gif",
    },
    {
      step: "03",
      title: "4-Step Circle Creation",
      duration: "28s",
      copy: "Defines contribution amount, cadence, custom charter rules, and rotation mode before invite sharing.",
      gif: "/images/projects/my-contribution/preview_3_circle_creation_28s.gif",
    },
  ];

  const onboardingScreens = [
    {
      title: "Save Together, Receive on Trust",
      image: "/images/projects/my-contribution/playstore_onboarding_01_save_together.png",
    },
    {
      title: "Two Confirmations on Every Transfer",
      image: "/images/projects/my-contribution/playstore_onboarding_02_two_confirmations.png",
    },
    {
      title: "100% Non-Custodial Promise",
      image: "/images/projects/my-contribution/playstore_onboarding_03_non_custodial.png",
    },
  ];

  const metrics = [
    {
      label: "Non-Custodial Architecture",
      value: "0%",
      unit: "Fund Custody",
      desc: "Never holds, pools, or routes fiat currency. Eliminates financial licensing overhead while preserving peer-to-peer bank trust.",
    },
    {
      label: "End-to-End Ownership",
      value: "Solo",
      unit: "0→1 Ship",
      desc: "Owned product strategy, Lumina design system, React Native mobile app, Supabase backend, and Play Store release compliance.",
    },
    {
      label: "Inclusive Coordination",
      value: "3 Modes",
      unit: "4 Languages",
      desc: "Supports Fixed Order, Fair Lottery, and Live Bid Auction rotations across English, Yoruba, Igbo, and Hausa.",
    },
  ];

  const personas = [
    {
      icon: <ShieldCheck className="w-4 h-4" />,
      role: "The Organizer (Admin)",
      need: "Runs the group, sets the charter, chases late payers, and carries social accountability.",
      solution: "Charter gating, automated readiness checks, escalating due reminders, and co-verification authority.",
    },
    {
      icon: <Users className="w-4 h-4" />,
      role: "The Local Contributor",
      need: "Transfers directly via their own bank app and wants transparent proof that payments were counted.",
      solution: "1-tap recipient bank copy, receipt evidence upload, dual-verification badges, and on-time trust streaks.",
    },
    {
      icon: <Globe className="w-4 h-4" />,
      role: "The Diaspora Contributor",
      need: "Participates from the UK, US, or Canada using remittance apps without local Nigerian banking friction.",
      solution: "Structured FX & remittance provider tagging (LemFi, Wise, etc.) with transparent currency conversion display.",
    },
  ];

  const designTokens = [
    { name: "Primary Mint", hex: "#3E6750", swatch: "#3e6750", usage: "Trust, growth, primary actions & verified states" },
    { name: "Mint Container", hex: "#B7E4C7", swatch: "#b7e4c7", usage: "Primary CTAs, active indicators & paid badges" },
    { name: "Secondary Lavender", hex: "#65587A", swatch: "#65587a", usage: "Community identity, streaks & secondary actions" },
    { name: "Lavender Tint", hex: "#E7D6FE", swatch: "#e7d6fe", usage: "Invite banners, badges & soft card gradients" },
    { name: "Warm Surface", hex: "#F9FAF6", swatch: "#f9faf6", usage: "Breathable neutral canvas reducing financial stress" },
    { name: "Dispute Amber", hex: "#FFB703", swatch: "#ffb703", usage: "Non-punitive dispute flagging & pending states" },
  ];

  const storyboardScreens = [
    {
      title: "1. Home Dashboard & Active Beneficiary",
      tag: "Core Loop",
      desc: "Surfaces the current rotation's collector, exact contribution amount, 1-tap bank reference, and on-time streak status above the fold.",
      image: "/images/projects/my-contribution/playstore_01_home_dashboard.png",
    },
    {
      title: "2. Rotation Schedule & Payout Timeline",
      tag: "Transparency",
      desc: "Gives every member an open, chronological view of past payouts, active collection status, and upcoming beneficiary turns.",
      image: "/images/projects/my-contribution/playstore_02_rotation_schedule.png",
    },
    {
      title: "3. Circles Hub & Multi-Group Overview",
      tag: "Information Architecture",
      desc: "Centralizes active and draft circles with pot totals, member counts, and quick entry into pending verification or setup tasks.",
      image: "/images/projects/my-contribution/playstore_03_groups_hub.png",
    },
    {
      title: "4. Circle Terms & Contribution Setup",
      tag: "Guided Wizard",
      desc: "Clean, high-legibility setup flow defining currency, contribution size, cadence, and member slots without cognitive overload.",
      image: "/images/projects/my-contribution/playstore_04_create_group_terms.png",
    },
    {
      title: "5. Flexible Rotation Modes",
      tag: "Product Strategy",
      desc: "Organizers choose Fixed Order (consensus), Fair Random Selection, or Bid Auction to match how their community already operates.",
      image: "/images/projects/my-contribution/playstore_05_rotation_modes.png",
    },
    {
      title: "6. Group Readiness Gate & WhatsApp Invite",
      tag: "Activation UX",
      desc: "Prevents premature launches until every member joins via invite code or WhatsApp link and explicitly accepts the circle's rules.",
      image: "/images/projects/my-contribution/playstore_06_group_readiness_gate.png",
    },
    {
      title: "7. Group Charter & Policy Agreement",
      tag: "Trust Governance",
      desc: "Codifies contribution cadence, grace periods, and dropout handling up front so expectations are shared before money moves.",
      image: "/images/projects/my-contribution/playstore_07_group_charter_policy.png",
    },
    {
      title: "8. Payment Discipline & Escalating Nudges",
      tag: "Retention & Trust",
      desc: "Automated due reminders and structured late-payment nudges remove the social awkwardness of organizers chasing friends in group chats.",
      image: "/images/projects/my-contribution/playstore_08_payment_discipline_nudges.png",
    },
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
        <span className="section-label">Case Study: Non-Custodial FinTech & Social Ledger (0→1)</span>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-text-primary">
          My Contribution
        </h1>

        <p className="text-xl sm:text-2xl text-text-secondary max-w-4xl leading-snug font-normal">
          A non-custodial mobile social ledger digitizing rotating savings circles (Ajo, Esusu, Chama, ROSCA) for Nigerian and diaspora communities — owned, designed, and built solo from 0→1.
        </p>

        {/* Live Product Site CTA */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://my-contribution-docs.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-text-primary text-bg-primary text-xs sm:text-sm font-semibold hover:opacity-90 transition-all"
          >
            <span>View Live Product Site</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border-muted max-w-4xl text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Role</span>
            <span className="text-text-primary font-bold">Product Owner, Design Lead & Developer</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Timeline</span>
            <span className="text-text-primary font-bold">2026 (0→1 Solo Build)</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Domain</span>
            <span className="text-text-primary font-bold">Non-Custodial FinTech / Mobile UX</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Status</span>
            <span className="text-text-primary font-bold">v1.0 Built · Play Store Beta</span>
          </div>
        </div>
      </header>

      {/* Main Full-Bleed Hero Image Showcase */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div
          className="fabrica-card relative group aspect-[16/9] w-full cursor-pointer bg-[#102715]"
          onClick={() =>
            setActiveImage({
              src: "/images/projects/my-contribution/playstore_feature_graphic_1024x500.png",
              alt: "My Contribution — Peer-to-Peer Rotating Savings & Trust Ledger",
            })
          }
        >
          <img
            src="/images/projects/my-contribution/playstore_feature_graphic_1024x500.png"
            alt="My Contribution Feature Showcase"
            className="w-full h-full object-contain bg-[#102715] group-hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
          <div className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-xs">
            <ZoomIn className="w-4 h-4" />
            <span>Click to View High-Res Showcase</span>
          </div>
        </div>
      </section>

      {/* Key Metric Cards — split-card hover-merge layout */}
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
        {/* Section 01: Product Problem & Non-Custodial Strategy */}
        <section className="flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="section-label">01. Product Strategy & Problem Framing</span>
              <h2 className="text-3xl font-bold text-text-primary tracking-tight">
                Digitizing Trust Without Touching the Money
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                Millions of people across Nigeria and the global diaspora rely on rotating savings groups (Ajo, Esusu, Chama) to fund rent, tuition, and business capital. Yet most circles still coordinate in chaotic WhatsApp threads and fragile spreadsheets — leading to lost receipts, awkward payment chasing, and broken trust.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                As Product Owner, my core strategic insight was that <strong>existing circles don&apos;t want a fintech app holding their pooled money</strong> — they already trust their personal banks and each other. By designing a strictly <strong>non-custodial coordination and trust ledger</strong>, My Contribution removes regulatory friction, unlocks instant diaspora participation, and focuses 100% on administrative clarity.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {personas.map((p, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-4"
                >
                  <div className="w-9 h-9 rounded-xl bg-bg-tertiary border border-border-muted flex items-center justify-center text-text-primary">
                    {p.icon}
                  </div>
                  <h3 className="text-base font-bold text-text-primary">{p.role}</h3>
                  <div className="flex flex-col gap-2 text-xs leading-relaxed">
                    <p className="text-text-muted">
                      <span className="font-semibold text-text-primary">Pain:</span> {p.need}
                    </p>
                    <p className="text-text-secondary">
                      <span className="font-semibold text-text-primary">Design:</span> {p.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 02: Designing the Dual-Verification Trust Loop */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl">
            <span className="section-label">02. Core Interaction Architecture</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Designing Around Real-World Social Friction
            </h2>
            <p className="text-sm text-text-secondary mt-3 leading-relaxed">
              Because funds move off-app via personal bank transfers and remittance apps, the UX had to make off-app reality legible, verifiable, and emotionally safe — without feeling punitive or bureaucratic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">Mechanism 01</span>
              <h3 className="text-lg font-bold text-text-primary">Dual-Verification Protocol</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                When a member uploads a bank receipt, it enters a dedicated verification queue. Both the <strong>Receiving Collector</strong> and the <strong>Circle Organizer</strong> independently confirm receipt. Only then does the pot progress update and award an on-time trust streak.
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Supports partial &amp; proxy payments</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Receipts visible only to uploader &amp; verifiers</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">Mechanism 02</span>
              <h3 className="text-lg font-bold text-text-primary">Three Native Rotation Modes</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Different communities organize payouts differently. Rather than forcing one model, the circle setup flow adapts cleanly across <strong>Fixed Order</strong> (consensus), <strong>Random Lottery</strong> (auditable reveal), and <strong>Bid Auction</strong> (competitive discount bidding for early liquidity).
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Immutable audit trail for every draw &amp; bid</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Mid-rotation restructuring for dropouts</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">Mechanism 03</span>
              <h3 className="text-lg font-bold text-text-primary">Non-Arbitrating Dispute UX</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                When a transfer hasn&apos;t landed yet, harsh red &ldquo;fraud&rdquo; alerts damage community morale. Disputes use a calm, non-punitive amber state that pauses verification, surfaces the exact bank reference, and lets members resolve discrepancies transparently.
              </p>
              <ul className="mt-2 flex flex-col gap-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Clear 0/2 → 1/2 → 2/2 verification states</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-text-primary shrink-0" />
                  <span>Escalating reminders without social awkwardness</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 03: Live Product Walkthroughs (Side-by-Side GIFs) */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl">
            <span className="section-label">03. Live Product Walkthroughs</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Zero-Friction Onboarding to Circle Launch
            </h2>
            <p className="text-sm text-text-secondary mt-3 leading-relaxed">
              Real device captures of the first-run experience — from establishing the non-custodial trust promise through zero-cost sign-up and configuring a live contribution circle. Click any flow to inspect full-screen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {walkthroughFlows.map((flow) => (
              <div
                key={flow.step}
                className="glass-card rounded-2xl border border-border-muted overflow-hidden fabrica-shadow flex flex-col"
              >
                <div
                  className="relative group bg-[#f3f4f0] border-b border-border-muted p-6 flex items-center justify-center cursor-pointer"
                  onClick={() =>
                    setActiveImage({
                      src: flow.gif,
                      alt: `My Contribution — ${flow.title}`,
                    })
                  }
                >
                  <div className="w-[210px] sm:w-[230px] rounded-[1.75rem] overflow-hidden border-4 border-text-primary/10 bg-[#f9faf6] shadow-lg group-hover:scale-[1.02] transition-transform duration-500">
                    <img
                      src={flow.gif}
                      alt={`My Contribution live mobile walkthrough: ${flow.title}`}
                      className="w-full h-auto block"
                    />
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-mono font-semibold text-text-primary border border-black/10">
                    {flow.step} · {flow.duration} GIF
                  </span>
                  <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-2 bg-bg-secondary flex-grow">
                  <h3 className="text-base font-bold text-text-primary">{flow.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{flow.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 04: The Lumina Design System */}
        <section className="flex flex-col gap-10">
          <div className="max-w-3xl">
            <span className="section-label">04. Visual Language &amp; Design System</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Lumina: Calm, Breathable Social Finance
            </h2>
            <p className="text-sm text-text-secondary mt-3 leading-relaxed">
              Financial tools often feel cold, dense, or anxiety-inducing. I created the <strong>Lumina</strong> design system to blend modern minimalism with soft elevation — pairing <strong>Mint Green</strong> (growth and verified savings) with <strong>Lavender</strong> (community and social streaks), geometric <strong>Outfit</strong> display headings, and high-legibility <strong>Inter</strong> tabular figures.
            </p>
          </div>

          {/* Color Token Swatches */}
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

        {/* Section 05: High-Fidelity Mobile Storyboard */}
        <section className="flex flex-col gap-10">
          <div>
            <span className="section-label">05. High-Fidelity Mobile Gallery</span>
            <h2 className="text-3xl font-bold text-text-primary tracking-tight mt-1">
              Key User Journeys &amp; Screen Storyboard
            </h2>
            <p className="text-sm text-text-secondary max-w-2xl mt-2 leading-relaxed">
              Production captures from the live React Native application. Click any screen to inspect full-resolution typography, hierarchy, and state details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {storyboardScreens.map((screen, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-border-muted overflow-hidden fabrica-shadow flex flex-col"
              >
                <div
                  className="relative group aspect-[9/16] bg-[#f3f4f0] border-b border-border-muted cursor-pointer overflow-hidden p-3 flex items-center justify-center"
                  onClick={() => setActiveImage({ src: screen.image, alt: screen.title })}
                >
                  <img
                    src={screen.image}
                    alt={screen.title}
                    className="w-full h-full object-contain rounded-xl shadow-sm group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-semibold text-text-primary border border-black/10">
                    {screen.tag}
                  </span>
                  <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-1.5 bg-bg-secondary flex-grow">
                  <h3 className="text-sm font-bold text-text-primary leading-snug">{screen.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{screen.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Trust-First Onboarding Triptych */}
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-text-primary">Trust-First Onboarding Sequence</h3>
              <span className="text-xs text-text-muted">3-Screen First-Run Experience</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {onboardingScreens.map((screen, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl border border-border-muted overflow-hidden fabrica-shadow flex flex-col"
                >
                  <div
                    className="relative group aspect-[9/16] bg-[#f3f4f0] border-b border-border-muted cursor-pointer overflow-hidden p-3 flex items-center justify-center"
                    onClick={() => setActiveImage({ src: screen.image, alt: screen.title })}
                  >
                    <img
                      src={screen.image}
                      alt={screen.title}
                      className="w-full h-full object-contain rounded-xl shadow-sm group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div className="p-4 bg-bg-secondary">
                    <h4 className="text-xs font-bold text-text-primary">{screen.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 06: Compact "Built & Shipped" Engineering Callout */}
        <section>
          <div className="dark-panel px-6 sm:px-12 py-10 sm:py-14 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">
                06. Built &amp; Shipped Solo
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                From Figma Tokens to Production Android Bundle.
              </h2>
              <p className="text-sm text-white/60 max-w-2xl leading-relaxed">
                Rather than stopping at static prototypes, I engineered the full production mobile app and serverless backend myself — closing the gap between design intent and shipped behavior.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Smartphone className="w-4 h-4 text-white/70" />
                  <span>React Native &amp; Expo</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Strict TypeScript codebase, tokenized Lumina UI component library, TanStack Query state management, floating tab navigation, and 4-language i18n.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Database className="w-4 h-4 text-white/70" />
                  <span>Supabase &amp; Postgres RLS</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  14 SQL migrations, Row-Level Security isolating private receipt storage, atomic <code className="text-white/80">dual_verify_contribution</code> RPC, and Realtime in-app notifications.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Code2 className="w-4 h-4 text-white/70" />
                  <span>Store Readiness &amp; Compliance</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  EAS production Android <code className="text-white/80">.aab</code> build, in-app account deletion &amp; erasure RPC, and live Vercel legal/privacy documentation portal.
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
              Proptii — B2B PropTech SaaS &amp; Notification Architecture
            </span>
          </div>
          <Link
            href="/projects/proptii"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bg-tertiary border border-border-muted text-text-primary hover:bg-text-primary hover:text-bg-secondary transition-all text-xs font-semibold w-fit"
          >
            <span>Explore Proptii</span>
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
