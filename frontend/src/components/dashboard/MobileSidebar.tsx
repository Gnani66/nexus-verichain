"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { roleMenus } from "@/src/constants/menus";
import SidebarItem from "./SidebarItem";

export default function MobileSidebar({
  role,
  isOpen,
  onClose,
}: {
  role: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const menuItems = roleMenus[role] || roleMenus.student;

  useEffect(() => {
    onClose();
  }, [pathname]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-[#151515]/10 bg-[#FFFEFA] transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#151515]/10 px-6">
          <div className="flex items-center gap-2.5">
            <div className="size-2.5 rounded-full bg-[#135E59]" />
            <span className="text-base font-semibold tracking-tight text-[#151515]">
              VeriChain
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#62605A] transition-colors hover:bg-[#EDEAE2]"
          >
            <X className="size-5" />
          </button>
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
    </>
  );
}
