"use client";

import {
  GraduationCap,
  Building2,
  Briefcase,
  ShieldCheck,
} from "lucide-react";

export interface Role {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  route: string;
}

export const roles: Role[] = [
  {
    title: "Student",
    description: "Manage credentials and share proof securely",
    icon: GraduationCap,
    route: "/login?role=student",
  },
  {
    title: "Institution",
    description: "Issue and revoke blockchain credentials",
    icon: Building2,
    route: "/login?role=institution",
  },
  {
    title: "Employer",
    description: "Verify candidate credentials instantly",
    icon: Briefcase,
    route: "/login?role=employer",
  },
  {
    title: "Admin",
    description: "Manage issuer approvals",
    icon: ShieldCheck,
    route: "/login?role=admin",
  },
];
