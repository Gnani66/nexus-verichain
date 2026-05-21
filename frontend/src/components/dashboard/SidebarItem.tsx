import Link from "next/link";
import type { MenuItem } from "@/src/constants/menus";

interface SidebarItemProps extends MenuItem {
  isActive: boolean;
}

export default function SidebarItem({ label, icon: Icon, href, isActive }: SidebarItemProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
        isActive
          ? "bg-[#E5F3EA] text-[#17623B]"
          : "text-[#4B4A45] hover:bg-[#F2EFE6] hover:text-[#151515]"
      }`}
    >
      <Icon className="size-4 shrink-0" />
      {label}
    </Link>
  );
}
