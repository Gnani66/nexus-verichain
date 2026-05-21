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
    { label: "Overview", icon: LayoutDashboard, href: "/dashboard/institution" },
    { label: "Issue Credential", icon: FilePlus, href: "/dashboard/institution/onboarding" },
    { label: "Issued Credentials", icon: Files, href: "/dashboard/institution/issued" },
    { label: "Revoked Credentials", icon: ShieldAlert, href: "/dashboard/institution/revoked" },
    { label: "Analytics", icon: BarChart3, href: "/dashboard/institution/analytics" },
    { label: "Settings", icon: Settings, href: "/dashboard/institution/settings" },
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
