export type MilestoneStatus = "Completed" | "In Progress" | "At Risk";
export type InvoiceStatus = "Paid" | "Pending" | "Overdue";
export type HealthStatus = "Healthy" | "Watch";

export interface Milestone {
  id: string;
  title: string;
  owner: string;
  targetDate: string;
  status: MilestoneStatus;
  progress: number;
}

export interface SlaMetric {
  id: string;
  name: string;
  target: string;
  current: string;
  percent: number;
  health: HealthStatus;
}

export interface SprintOutcome {
  id: string;
  sprint: string;
  focus: string;
  deliveredValue: string;
  impactMetric: string;
}

export interface RetainerSummary {
  planName: string;
  monthlyFee: number;
  hoursAllocated: number;
  hoursConsumed: number;
  cycleLabel: string;
}

export interface Invoice {
  id: string;
  period: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
}

export const engagementMeta = {
  clientName: "Apex FinTech Solutions",
  programName: "Enterprise RAG & API Modernization",
  phase: "Phase 4 — Production Rollout",
  baselineTag: "v0.1.0-baseline",
};

export const milestones: Milestone[] = [
  {
    id: "M-101",
    title: "GitHub Spec Kit & Constitution Baseline",
    owner: "Platform Lead",
    targetDate: "Dec 05, 2026",
    status: "Completed",
    progress: 100,
  },
  {
    id: "M-102",
    title: "Playwright Visual Regression Suite",
    owner: "QA Engineering",
    targetDate: "Dec 18, 2026",
    status: "Completed",
    progress: 100,
  },
  {
    id: "M-103",
    title: "Invoice & Retainer Tracker Rollout",
    owner: "Product Delivery",
    targetDate: "Jan 10, 2027",
    status: "In Progress",
    progress: 78,
  },
  {
    id: "M-104",
    title: "SSO & Role-Based Audit Export",
    owner: "Security Arch",
    targetDate: "Jan 22, 2027",
    status: "At Risk",
    progress: 42,
  },
];

export const slaMetrics: SlaMetric[] = [
  {
    id: "SLA-1",
    name: "Production Availability",
    target: "99.9%",
    current: "99.96%",
    percent: 99.96,
    health: "Healthy",
  },
  {
    id: "SLA-2",
    name: "P1 Incident Response",
    target: "< 15 min",
    current: "9 min",
    percent: 94,
    health: "Healthy",
  },
  {
    id: "SLA-3",
    name: "PR CI & Visual Gate Lead Time",
    target: "< 10 min",
    current: "11.2 min",
    percent: 82,
    health: "Watch",
  },
];

export const sprintOutcomes: SprintOutcome[] = [
  {
    id: "SP-14",
    sprint: "Sprint 14",
    focus: "Spec-Driven API Scaffolding",
    deliveredValue: "Automated OpenAPI contract checks and Playwright fixtures.",
    impactMetric: "-34% PR rework rate",
  },
  {
    id: "SP-13",
    sprint: "Sprint 13",
    focus: "Tailwind v4 Design Token Migration",
    deliveredValue: "Unified semantic tokens across desktop and mobile views.",
    impactMetric: "0 visual regressions",
  },
  {
    id: "SP-12",
    sprint: "Sprint 12",
    focus: "Retainer Billing Model",
    deliveredValue: "Defined milestone acceptance criteria and automated alerts.",
    impactMetric: "+18% forecast accuracy",
  },
];

export const retainerSummary: RetainerSummary = {
  planName: "Architecture & Delivery Retainer (Tier A)",
  monthlyFee: 18500,
  hoursAllocated: 160,
  hoursConsumed: 124,
  cycleLabel: "December 2026 Cycle",
};

export const invoices: Invoice[] = [
  {
    id: "INV-2026-12",
    period: "Dec 2026",
    amount: 18500,
    dueDate: "Jan 05, 2027",
    status: "Pending",
  },
  {
    id: "INV-2026-11",
    period: "Nov 2026",
    amount: 18500,
    dueDate: "Dec 05, 2026",
    status: "Paid",
  },
  {
    id: "INV-2026-10",
    period: "Oct 2026",
    amount: 18500,
    dueDate: "Nov 05, 2026",
    status: "Paid",
  },
  {
    id: "INV-2026-09",
    period: "Sep 2026",
    amount: 4200,
    dueDate: "Oct 01, 2026",
    status: "Overdue",
  },
];
