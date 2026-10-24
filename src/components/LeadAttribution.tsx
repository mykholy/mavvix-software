"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { rememberLeadAttribution } from "@/lib/lead-attribution";
export function LeadAttribution() {
  const pathname = usePathname();
  useEffect(() => { rememberLeadAttribution(); }, [pathname]);
  return null;
}
