import type { Metadata } from "next";
import AboutClient from "./about-client";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI Engineer & Full-Stack Developer. Incoming M.S. in CSIE at National Cheng Kung University (Sep. 2027); B.S. in Computer Science from National Taiwan Ocean University.",
};

export default function Page() {
  return <AboutClient />;
}
