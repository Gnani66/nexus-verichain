"use client";

import { roles } from "@/src/constants/roles";
import RoleCard from "./RoleCard";

export default function RoleGrid() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2">
      {roles.map((role, index) => (
        <RoleCard key={role.title} role={role} index={index} />
      ))}
    </div>
  );
}
