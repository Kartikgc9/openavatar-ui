import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureCard {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}

export interface MemoryTier {
  name: string;
  tech: string;
  description: string;
  latency: string;
  color: string;
}

export interface AgentNode {
  id: string;
  label: string;
  description: string;
  isOrchestrator?: boolean;
}

export interface MetricCard {
  value: string;
  label: string;
  sublabel: string;
}
