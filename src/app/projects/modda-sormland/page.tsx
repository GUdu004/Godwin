import React from "react";
import type { Metadata } from "next";
import ModdaSormlandCaseStudy from "@/components/ModdaSormlandCaseStudy";

export const metadata: Metadata = {
  title: "Modda Sörmland Social VR Case Study | Godwin Udu Portfolio",
  description:
    "Social VR classroom for Region Sörmland's digiphysical science center: Unity XR, Meta Quest, 14-person usability testing, and single-button point-and-click spatial UX.",
};

export default function ModdaSormlandPage() {
  return <ModdaSormlandCaseStudy />;
}
