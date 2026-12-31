import type { Metadata, Viewport } from "next";
import { Source_Serif_4 } from "next/font/google";

const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-agents" });

export const metadata: Metadata = {
  title: "AI Agents: From Zero to Production — a free course",
  description: "A free, step-by-step course on building AI agents. One module at a time, one project each.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0b6b4a" };

export default function AgentsLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} agents-root`}>{children}</div>;
}
