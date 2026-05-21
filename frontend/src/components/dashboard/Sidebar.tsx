"use client";

import { usePathname } from "next/navigation";
import { roleMenus } from "@/src/constants/menus";
import SidebarItem from "./SidebarItem";

export default function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();
  const menuItems = roleMenus[role] || roleMenus.student;

  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-[280px] flex-col border-r border-[#151515]/10 bg-[#FFFEFA] lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-[#151515]/10 px-6">
        <div className="size-2.5 rounded-full bg-[#135E59]" />
        <span className="text-base font-semibold tracking-tight text-[#151515]">
          VeriChain Nexus
        </span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.href}
            {...item}
            isActive={pathname === item.href}
          />
        ))}
      </nav>

      <div className="border-t border-[#151515]/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-full bg-[#EFECE3] text-sm font-medium text-[#151515]">
            G
          </div>
          <div>
            <p className="text-sm font-medium text-[#151515]">Gnanesh</p>
            <p className="text-xs text-[#62605A]">
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
