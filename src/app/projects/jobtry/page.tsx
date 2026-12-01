import React from "react";
import type { Metadata } from "next";
import JobTryCaseStudy from "@/components/JobTryCaseStudy";

export const metadata: Metadata = {
  title: "JobTry AI Case Study | Godwin Udu Portfolio",
  description:
    "Case study of JobTry AI by SchoolTry: a 4-portal university talent marketplace with AI matching, academic privacy tiers, SchoolTry SSO, and dual escrow.",
};

export default function JobTryPage() {
  return <JobTryCaseStudy />;
}
