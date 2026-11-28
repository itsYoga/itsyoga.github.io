import type { Metadata } from "next";
import PortfolioClient from "./portfolio-client";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected works: RiffNode (WWDC26 Swift Student Challenge Winner), Soredemo, single-camera volleyball analytics, ToneLeak, and oops.",
};

export default function Page() {
  return <PortfolioClient />;
}
