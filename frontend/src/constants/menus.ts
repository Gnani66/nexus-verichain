"use client";

import {
  LayoutDashboard,
  FilePlus,
  Files,
  ShieldAlert,
  BarChart3,
  Settings,
  Wallet,
  Award,
  Share2,
  History,
  ShieldCheck,
  Bookmark,
  ScrollText,
  Clock,
  CheckCircle,
  FileText,
  Upload,
  ClipboardList,
  XCircle,
} from "lucide-react";

export interface MenuItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

export const roleMenus: Record<string, MenuItem[]> = {
  student: [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/student" },
    { label: "Identity Wallet", icon: Wallet, href: "/dashboard/student/identity" },
    { label: "Credentials", icon: Award, href: "/dashboard/student/credentials" },
    { label: "Share Center", icon: Share2, href: "/dashboard/student/share" },
    { label: "Verification History", icon: History, href: "/dashboard/student/history" },
    { label: "Settings", icon: Settings, href: "/dashboard/student/settings" },
  ],
  institution: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard/institution" },
    { label: "Issue Certificate", icon: Award, href: "/dashboard/institution/issue" },
    { label: "Upload Students", icon: Upload, href: "/dashboard/institution/upload-students" },
    { label: "Upload History", icon: ClipboardList, href: "/dashboard/institution/upload-history" },
    { label: "Revoked Credentials", icon: XCircle, href: "/dashboard/institution/revoked" },
    { label: "Audit Trail", icon: ScrollText, href: "/dashboard/institution/audit" },
  ],
  employer: [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/employer" },
    { label: "Verify Credentials", icon: ShieldCheck, href: "/dashboard/employer/verify" },
    { label: "Saved Candidates", icon: Bookmark, href: "/dashboard/employer/candidates" },
    { label: "Verification Logs", icon: ScrollText, href: "/dashboard/employer/logs" },
    { label: "Settings", icon: Settings, href: "/dashboard/employer/settings" },
  ],
  admin: [
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/admin" },
    { label: "Pending Issuers", icon: Clock, href: "/dashboard/admin/pending" },
    { label: "Approved Issuers", icon: CheckCircle, href: "/dashboard/admin/approved" },
    { label: "Reports", icon: FileText, href: "/dashboard/admin/reports" },
    { label: "Platform Analytics", icon: BarChart3, href: "/dashboard/admin/analytics" },
    { label: "Settings", icon: Settings, href: "/dashboard/admin/settings" },
  ],
};
