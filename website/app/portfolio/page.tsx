import type { Metadata } from "next";
import PortfolioClient from "./portfolio-client";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected works: RiffNode (WWDC26 Swift Student Challenge Winner), single-camera volleyball analytics, Soredemo, Weight to Reveal, and ToneLeak.",
};

export default function Page() {
  return <PortfolioClient />;
}
