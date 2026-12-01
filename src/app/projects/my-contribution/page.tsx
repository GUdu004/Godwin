import React from "react";
import type { Metadata } from "next";
import MyContributionCaseStudy from "@/components/MyContributionCaseStudy";

export const metadata: Metadata = {
  title: "My Contribution Case Study | Godwin Udu Portfolio",
  description:
    "Design-led 0→1 case study of My Contribution: non-custodial rotating savings (Ajo/Esusu/ROSCA) mobile app owned, designed, and built solo.",
};

export default function MyContributionPage() {
  return <MyContributionCaseStudy />;
}
