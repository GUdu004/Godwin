"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ZoomIn,
  CheckCircle2,
  Glasses,
  Users,
  MousePointerClick,
  Layers,
  Cpu,
  Compass,
  Quote,
  ExternalLink,
  PlayCircle,
} from "lucide-react";
import { ImageLightbox } from "./ImageLightbox";

const LINKEDIN_POST_URL =
  "https://www.linkedin.com/feed/update/urn:li:activity:7366027532057448448/";

export default function ModdaSormlandCaseStudy() {
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  const metrics = [
    {
      label: "Regional Reach",
      value: "9",
      unit: "Municipalities",
      desc: "Designed to connect students and teachers across all 9 Region Sörmland municipalities and 25 physical Modda nodes in a shared virtual classroom.",
    },
    {
      label: "In-Headset Validation",
      value: "14-Person",
      unit: "Usability Test",
      desc: "Tested the live Meta Quest prototype with 4 teachers and 10 students, uncovering multi-button controller friction that blocked novice VR learners.",
    },
    {
      label: "Interaction Pivot",
      value: "1-Button",
      unit: "Point & Click",
      desc: "Replaced multi-button chords with a single-button raycast point-and-click model and diegetic controller tooltips for zero-tutorial onboarding.",
    },
  ];

  const storyboardScreens = [
    {
      title: "1. Single-Button Portal & Teleport Entry",
      tag: "Locomotion & Onboarding",
      desc: "Ground-ring raycast teleportation guides first-time VR users smoothly through the arched portal into the Modda Sörmland lobby with a single trigger click.",
      image: "/images/projects/modda-sormland/01_portal_lobby.png",
    },
    {
      title: "2. Frictionless Room Discovery & Quick Join",
      tag: "Multiplayer Entry",
      desc: "A minimal floating Unity multiplayer panel lets teachers and students enter a shared room code, quick-join a public classroom, or spin up a new session without nested menus.",
      image: "/images/projects/modda-sormland/02_public_rooms.png",
    },
    {
      title: "3. 20-Participant Social Classroom Lobby",
      tag: "Social Presence",
      desc: "Live participant roster supporting up to 20 concurrent users per room (Room Code WCML9M) with one-click voice mute controls anchored at ergonomic reading distance.",
      image: "/images/projects/modda-sormland/03_multiplayer_room.png",
    },
    {
      title: "4. Scandinavian-Modern STEM Environment",
      tag: "Spatial Architecture",
      desc: "An open, daylight-filled classroom with curved workstations, interactive 3D Earth globe, floating spatial orbs, and familiar Swedish school cues designed to reduce VR visual fatigue.",
      image: "/images/projects/modda-sormland/04_classroom_workspace.png",
    },
    {
      title: "5. Collaborative Whiteboard & Diegetic Tooltips",
      tag: "Direct Manipulation",
      desc: "Shared spatial drawing surface paired with live on-controller affordance labels (UI Press, Grab) so students never have to guess or memorize button mappings while collaborating.",
      image: "/images/projects/modda-sormland/05_spatial_whiteboard.png",
    },
    {
      title: "6. Floating Spatial Media & Lounge Zone",
      tag: "Ergonomic Spatial UI",
      desc: "High-contrast dark-glass utility panels (such as the shared spatial music player) use generous hit targets tuned specifically for single-button raycast selection.",
      image: "/images/projects/modda-sormland/06_spatial_audio_ui.png",
    },
  ];

  const competitiveBenchmarks = [
    {
      platform: "Rec Room",
      strengths: "Playful avatar expression, approachable multiplayer rooms, and rapid social creation tools.",
      gaps: "Game-centric lobby noise and complex creator palettes distract from structured Grade 4–8 classroom instruction.",
    },
    {
      platform: "VRChat",
      strengths: "Rich user-generated worlds and strong sense of co-presence across remote communities.",
      gaps: "Steep controller learning curve, deep radial menus, and unmoderated public spaces unsuitable for municipal schools.",
    },
    {
      platform: "Virtual Science Labs",
      strengths: "Purpose-built STEM props (beakers, circuits, lab benches) tied directly to curriculum objectives.",
      gaps: "Frequently single-player or desktop-ported interfaces that lack social peer-to-peer collaboration across nodes.",
    },
  ];

  const teamRoles = [
    { name: "Godwin Udu", role: "Project Manager, XR UX/UI Designer & Client Liaison" },
    { name: "Deepa Adidamu", role: "Research Guide & Group Lead" },
    { name: "Nargis", role: "Energy / Caretaker & Time Management" },
    { name: "Tomalika", role: "Research & Project Documenter" },
  ];

  const miroPrimaryFrames = [
    {
      label: "Client, Brief & Ideations",
      image: "/images/projects/modda-sormland/research_03_brief_and_ideation.png",
      colClass: "lg:col-span-3",
    },
    {
      label: "Reference: Social VR",
      image: "/images/projects/modda-sormland/research_01_social_vr_benchmarks.png",
      colClass: "lg:col-span-3",
    },
    {
      label: "Moodboard: Virtual Classroom",
      image: "/images/projects/modda-sormland/research_02_virtual_classrooms.png",
      colClass: "lg:col-span-4",
    },
    {
      label: "Client Feedback & Roles",
      image: "/images/projects/modda-sormland/research_05_feedback_and_roles.png",
      colClass: "lg:col-span-2",
    },
  ];

  const miroCharterFrames = [
    {
      label: "Workshop Synthesis (HMW & Rose-Thorn-Bud)",
      image: "/images/projects/modda-sormland/research_04_workshop_synthesis.png",
    },
    {
      label: "Que 1-3: Purpose, Outcomes & Collaboration",
      image: "/images/projects/modda-sormland/miro_que_1_3.jpg",
    },
    {
      label: "Que 4-6: Success Criteria & Cadence",
      image: "/images/projects/modda-sormland/miro_que_4_6.jpg",
    },
    {
      label: "Que 7-8: Roles & 7-Week Sprint Plan",
      image: "/images/projects/modda-sormland/miro_que_7_8.png",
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
        <span className="section-label">
          Case Study: Social VR · Spatial UX &amp; Experience-Based STEM Learning
        </span>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-text-primary">
          Modda Sörmland Social VR
        </h1>

        <p className="text-xl sm:text-2xl text-text-secondary max-w-4xl leading-snug font-normal">
          A multiplayer virtual reality classroom uniting students and teachers across nine municipalities in Region Sörmland, simplified to single-button point-and-click after a 14-person usability test.
        </p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border-muted max-w-4xl text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Role</span>
            <span className="text-text-primary font-bold">
              Project Manager, XR UX/UI Designer &amp; Client Liaison
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Client</span>
            <span className="text-text-primary font-bold">
              Modda Sörmland (Region Sörmland)
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Platform</span>
            <span className="text-text-primary font-bold">
              Unity XR · Meta Quest · 20/Room
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-text-muted font-mono uppercase tracking-wider">Validation</span>
            <span className="text-text-primary font-bold">
              14-Person In-Headset Usability Test
            </span>
          </div>
        </div>
      </header>

      {/* Main Full-Bleed Hero Video Showcase */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="fabrica-card overflow-hidden bg-[#0F131A] border border-border-muted">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Native HTML5 VR Walkthrough Video */}
            <div className="lg:col-span-8 bg-black flex items-center justify-center relative">
              <video
                src="/videos/modda-sormland-demo.mp4"
                poster="/images/projects/modda-sormland/cover_hero.png"
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[540px] object-contain bg-black"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Video Companion Guide */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#131720] text-white border-t lg:border-t-0 lg:border-l border-white/10">
              <div className="flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-white/50">
                  <PlayCircle className="w-4 h-4 text-white/70" />
                  <span>In-Headset Meta Quest Capture · 3m 46s</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Live Multiplayer VR Classroom Walkthrough
                </h2>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                  Recorded directly inside the Meta Quest headset. Watch the full end-to-end flow designed for first-time VR students and educators:
                </p>
                <ul className="flex flex-col gap-2.5 text-xs text-white/75 pt-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0 mt-0.5" />
                    <span>Single-button raycast teleportation &amp; portal room entry</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0 mt-0.5" />
                    <span>Room-code multiplayer lobby (up to 20 participants + voice toggle)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0 mt-0.5" />
                    <span>Spatial whiteboard drawing with diegetic controller tooltips</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0 mt-0.5" />
                    <span>Branded Modda Sörmland classroom with 3D STEM artifacts</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                <a
                  href={LINKEDIN_POST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#131720] hover:bg-white/90 transition-colors text-xs font-semibold"
                >
                  <span>View LinkedIn Post</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() =>
                    setActiveImage({
                      src: "/images/projects/modda-sormland/07_modda_branded_space.png",
                      alt: "Modda Sörmland Branded Virtual Classroom Space",
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors text-xs font-medium"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Inspect Space Still</span>
                </button>
              </div>
            </div>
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
                  p-6 flex flex-col justify-between min-h-[210px]
                  group-hover:[border-top-color:transparent]
                  transition-all duration-300 ease-in-out
                "
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                    {m.label}
                  </span>
                  <p className="text-sm text-text-secondary leading-relaxed">{m.desc}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-border-muted flex items-center justify-between text-[11px] text-text-muted">
                  <span>Modda Sörmland XR</span>
                  <span className="font-mono">0{idx + 1} / 03</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Flow */}
      <article className="max-w-7xl mx-auto px-6 flex flex-col gap-24 pb-24">
        {/* Section 01: Regional Context & The Problem */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="section-label">01. Context &amp; Problem Statement</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Bridging Nine Municipalities to Reverse the Grade 4–8 STEM Drop.
            </h2>
            <p className="text-base text-text-secondary max-w-3xl leading-relaxed mt-1">
              Modda Sörmland is Region Sörmland&apos;s digiphysical science center, uniting all nine municipalities in the region around experience-based XR learning. Regional labour forecasts to 2035 show a widening technical talent gap, and local education data pinpointed a critical inflection point: <strong className="text-text-primary">every other student loses confidence in science between Grade 4 and Grade 8</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">
                The Brief · 01
              </span>
              <h3 className="text-base font-bold text-text-primary">
                Unite Dispersed Physical Nodes
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Modda Sörmland operates across 25 physical nodes (libraries, KomTek hubs, and schools) spanning nine municipalities. Students rarely got to collaborate across towns without costly field trips.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">
                The Brief · 02
              </span>
              <h3 className="text-base font-bold text-text-primary">
                A Virtual Classroom for Everyone
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Create an inclusive social VR space where both tech-shy teachers and Grade 4–8 students can enter together, run live classroom sessions, and feel safe exploring STEM subjects.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-3">
              <span className="font-mono text-[11px] text-text-muted uppercase tracking-wider">
                The Brief · 03
              </span>
              <h3 className="text-base font-bold text-text-primary">
                Experience-Based STEM Pedagogy
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Modda Sörmland curates 150+ open, curriculum-linked digital experiences and has trained 150 practitioners across Region Sörmland. The social VR classroom was designed to extend those hands-on STEM sessions into a shared multiplayer space.
              </p>
            </div>
          </div>
        </section>

        {/* Section 02: Discovery, Competitive Benchmarks & Team */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="section-label">02. Discovery &amp; Competitive Benchmarking</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Why Off-the-Shelf Social VR Fails Classroom Accessibility.
            </h2>
            <p className="text-base text-text-secondary max-w-3xl leading-relaxed mt-1">
              Before prototyping in Unity, our team audited leading social VR platforms and virtual science labs alongside Rose-Thorn-Bud synthesis, How Might We ideation, and weekly stakeholder reviews with Modda Sörmland.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {competitiveBenchmarks.map((item) => (
              <div
                key={item.platform}
                className="p-6 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-text-primary">{item.platform}</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-bg-tertiary border border-border-muted text-[10px] font-mono text-text-muted">
                    Benchmark
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                    What Works
                  </span>
                  <p className="text-xs text-text-secondary leading-relaxed">{item.strengths}</p>
                </div>
                <div className="pt-3 mt-auto border-t border-border-muted flex flex-col gap-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                    Classroom Gap
                  </span>
                  <p className="text-xs text-text-primary leading-relaxed">{item.gaps}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Single Unified Miro-Style Research Documentation Canvas */}
          <div className="rounded-3xl border border-border-muted overflow-hidden fabrica-shadow bg-[#F7F8FA]">
            {/* Miro-style top toolbar */}
            <div className="px-5 py-3.5 bg-white border-b border-black/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#FFD02F] text-[#050038] text-xs font-extrabold tracking-tight">
                  M
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
                  <span className="text-xs font-bold text-[#050038]">
                    Group 8 POD · Research &amp; Discovery Board
                  </span>
                  <span className="hidden sm:inline text-black/25">|</span>
                  <span className="text-[11px] text-black/55">
                    Brief, Social VR Benchmarks, Classroom Moodboard &amp; Team Charter (Que 1-8)
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-black/55 bg-black/[0.04] px-2.5 py-1 rounded-full">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Click any frame to zoom</span>
              </span>
            </div>

            {/* Miro dot/grid canvas */}
            <div
              className="p-5 sm:p-8 flex flex-col gap-8"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(15, 23, 42, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.055) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            >
              {/* Row 1: 4-Frame Horizontal Miro Spread */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-start">
                {miroPrimaryFrames.map((frame) => (
                  <div
                    key={frame.label}
                    className={`${frame.colClass} flex flex-col gap-1.5 group cursor-pointer`}
                    onClick={() =>
                      setActiveImage({ src: frame.image, alt: frame.label })
                    }
                  >
                    <span className="text-[11px] font-semibold text-[#050038]/65 px-0.5 truncate">
                      {frame.label}
                    </span>
                    <div className="relative bg-white rounded-lg border border-black/10 shadow-[0_2px_10px_rgba(15,23,42,0.06)] overflow-hidden transition-all duration-300 group-hover:shadow-[0_8px_24px_rgba(15,23,42,0.12)] group-hover:border-[#4262FF]/60">
                      <img
                        src={frame.image}
                        alt={frame.label}
                        className="w-full h-auto block"
                      />
                      <div className="absolute inset-0 bg-[#4262FF]/0 group-hover:bg-[#4262FF]/[0.04] transition-colors" />
                      <div className="absolute top-2 right-2 p-1.5 rounded-md bg-[#050038]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 2: Workshop Synthesis & Team Charter Sticky Notes (Que 1-8) */}
              <div className="pt-6 border-t border-black/10 flex flex-col gap-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#050038]/55">
                  Team Charter Sticky Notes (Que 1-8) &amp; Workshop Synthesis
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
                  {miroCharterFrames.map((frame) => (
                    <div
                      key={frame.label}
                      className="flex flex-col gap-1.5 group cursor-pointer"
                      onClick={() =>
                        setActiveImage({ src: frame.image, alt: frame.label })
                      }
                    >
                      <span className="text-[11px] font-semibold text-[#050038]/65 px-0.5 truncate">
                        {frame.label}
                      </span>
                      <div className="relative bg-white rounded-lg border border-black/10 shadow-[0_2px_10px_rgba(15,23,42,0.06)] overflow-hidden aspect-[4/3] flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_8px_24px_rgba(15,23,42,0.12)] group-hover:border-[#4262FF]/60">
                        <img
                          src={frame.image}
                          alt={frame.label}
                          className="w-full h-full object-contain p-1.5"
                        />
                        <div className="absolute inset-0 bg-[#4262FF]/0 group-hover:bg-[#4262FF]/[0.04] transition-colors" />
                        <div className="absolute top-2 right-2 p-1.5 rounded-md bg-[#050038]/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Role & Team Cadence Strip */}
          <div className="p-6 sm:p-8 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                  My Role &amp; Cross-Functional Team
                </span>
                <h3 className="text-xl font-bold text-text-primary mt-1">
                  Project Manager, XR UX/UI Designer &amp; Client Liaison
                </h3>
              </div>
              <span className="text-xs font-mono text-text-muted">
                Daily Standups · Weekly Modda Sörmland Reviews
              </span>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed max-w-4xl">
              I served as Project Manager, XR UX/UI Designer, and primary client communicator with Modda Sörmland, leading spatial UI design and usability iteration in Unity XR. Working closely with Emelie Fågelstedt&apos;s team, and supported by Industry Lead Gunnlaugur Egilsson and Mentor Henrique Luiz de Freitas Benedito, we translated Modda&apos;s digiphysical mission into a testable Meta Quest multiplayer prototype.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {teamRoles.map((member) => (
                <div
                  key={member.name}
                  className="p-4 rounded-xl bg-bg-tertiary border border-border-muted flex flex-col gap-1"
                >
                  <span className="text-sm font-bold text-text-primary">{member.name}</span>
                  <span className="text-xs text-text-muted">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03: The 14-Person Usability Test & Single-Button Pivot */}
        <section className="flex flex-col gap-8">
          <div className="dark-panel px-6 sm:px-12 py-10 sm:py-14 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-3xl">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-white/45">
                03. Core Craft Decision · 14-Person Usability Test
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Cutting Controller Friction: The Switch to Single-Button Point-and-Click.
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed mt-1">
                In VR for education and training, every extra button binding is a barrier between the learner and the lesson. Putting our working multiplayer prototype on 14 testers (4 teachers and 10 students) revealed that conventional VR controls broke down immediately for novice users.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Step 1: Before */}
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                    01 · Initial Prototype
                  </span>
                  <Glasses className="w-4 h-4 text-white/50" />
                </div>
                <h3 className="text-base font-bold text-white">
                  Multi-Button VR Controls
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  Our first build followed standard XR conventions: thumbstick locomotion, separate grip-to-grab triggers, secondary buttons for menus, and multi-step room joining. It felt natural to VR developers, yet overwhelming to everyone else.
                </p>
              </div>

              {/* Step 2: The 14-Person Test Finding */}
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                    02 · 14-Person Test Finding
                  </span>
                  <Users className="w-4 h-4 text-white/50" />
                </div>
                <h3 className="text-base font-bold text-white">
                  Cognitive Load on Hardware, Not Learning
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  During in-headset testing with 4 teachers and 10 students, novice users repeatedly paused to ask which button to press, accidentally dropped objects, or got stuck before entering the classroom. Controller mechanics stole attention from peer collaboration.
                </p>
              </div>

              {/* Step 3: The Pivot */}
              <div className="p-6 rounded-2xl bg-white/[0.08] border border-white/25 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/75">
                    03 · The Redesign Pivot
                  </span>
                  <MousePointerClick className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-base font-bold text-white">
                  Single-Button Point-and-Click + Diegetic Labels
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  We consolidated navigation, teleportation, portal entry, room joining, and floating UI controls into a unified <strong className="text-white">single-button point-and-click raycast</strong> paradigm, with live <strong className="text-white">UI Press / Grab</strong> tooltips anchored to the virtual controller for whiteboard drawing. After the switch, teachers and students moved through rooms and used classroom tools without stopping for controller walkthroughs, keeping focus on the STEM session rather than the hardware.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Interactive VR Walkthrough & Spatial UI Storyboard */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="section-label">04. In-Headset Storyboard &amp; Spatial UI</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Inside the Modda Sörmland Virtual Classroom.
            </h2>
            <p className="text-base text-text-secondary max-w-3xl leading-relaxed mt-1">
              Every frame below is captured directly from the running Meta Quest Unity build. Click any screen to inspect the spatial UI hierarchy, diegetic controller cues, and classroom layout in high resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {storyboardScreens.map((screen) => (
              <div
                key={screen.title}
                className="group flex flex-col gap-4 p-5 rounded-2xl bg-bg-secondary border border-border-muted fabrica-shadow"
              >
                <div
                  className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0F131A] cursor-pointer"
                  onClick={() =>
                    setActiveImage({ src: screen.image, alt: screen.title })
                  }
                >
                  <img
                    src={screen.image}
                    alt={screen.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-white">
                    {screen.tag}
                  </div>
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-black/65 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 px-1">
                  <h3 className="text-base font-bold text-text-primary">{screen.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{screen.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 05: Stakeholder Validation & Emelie Fågelstedt Quote */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="section-label">05. Client Reception &amp; Impact</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Validated by Modda Sörmland Leadership.
            </h2>
          </div>

          {/* Attributed Quote Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-bg-secondary border border-border-muted fabrica-shadow flex flex-col gap-6 relative overflow-hidden">
            <Quote className="w-10 h-10 text-text-muted/30" />
            <blockquote className="text-xl sm:text-2xl font-semibold text-text-primary leading-snug max-w-4xl tracking-tight">
              &ldquo;It was a true privilege to follow along in the process and see what you and the team created. This is exactly the type of prototypes we need to show the larger community the true possibilities and impact of XR and experience based learning!&rdquo;
            </blockquote>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border-muted">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-bold text-text-primary">
                  Emelie Fågelstedt
                </span>
                <span className="text-xs text-text-muted">
                  Modda Sörmland (Region Sörmland) · Future of Work &amp; Ecosystem Builder
                </span>
              </div>
              <a
                href={LINKEDIN_POST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-tertiary border border-border-muted text-text-primary hover:bg-text-primary hover:text-bg-secondary transition-all text-xs font-semibold w-fit"
              >
                <span>Read Original LinkedIn Thread</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 4 Impact Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Regional Node Connectivity",
                desc: "Links classrooms across all 9 municipalities in Region Sörmland without physical travel barriers.",
              },
              {
                title: "Zero-Tutorial Spatial UX",
                desc: "Single-button point-and-click lets first-time VR teachers and students start collaborating in seconds.",
              },
              {
                title: "Curriculum-Aligned XR",
                desc: "Designed to plug into Modda Sörmland's ecosystem of 150+ open, license-free STEM experiences.",
              },
              {
                title: "National Scaling Blueprint",
                desc: "Demonstrated a repeatable multiplayer classroom model ready to expand beyond Sörmland.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-bg-secondary border border-border-muted flex flex-col gap-2"
              >
                <div className="flex items-center gap-2 text-text-primary font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-text-primary shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 06: Spatial XR Architecture & Stack */}
        <section>
          <div className="dark-panel px-6 sm:px-12 py-10 sm:py-12 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">
                06. XR Architecture &amp; Craft Toolkit
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Unity XR + Meta Quest + Human-Centered Spatial Design.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Cpu className="w-4 h-4 text-white/70" />
                  <span>Unity XR &amp; Multiplayer</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Built in Unity for standalone Meta Quest headsets with room-code multiplayer lobbies supporting up to 20 concurrent participants, real-time voice controls, and portal-based scene switching.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Layers className="w-4 h-4 text-white/70" />
                  <span>Ergonomic Spatial UI</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Single-button raycast point-and-click interaction, high-contrast dark-glass floating canvases sized for comfortable headset legibility, and diegetic on-controller button tooltips.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <Compass className="w-4 h-4 text-white/70" />
                  <span>Research &amp; Testing Rigor</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Competitive VR audits (Rec Room, VRChat, Virtual Labs), Rose-Thorn-Bud &amp; How Might We workshops, weekly client alignment, and 14-participant in-headset usability validation.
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
              Proptii: B2B PropTech SaaS &amp; Notification Architecture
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
