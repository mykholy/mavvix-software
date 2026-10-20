"use client";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/lib/types";
const storageKey="mavvix-theme";
export function ThemeToggle({locale}:{locale:Locale}) {
 function toggle() {
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=next;
  document.documentElement.style.colorScheme=next;
  try { localStorage.setItem(storageKey,next); } catch {}
 }
 return <button type="button" onClick={toggle}
   aria-label={locale==="ar"?"التبديل بين الوضع الفاتح والداكن":"Toggle light and dark appearance"}
   title={locale==="ar"?"تغيير المظهر":"Toggle theme"}
   className="theme-toggle inline-flex size-10 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">
   <Moon size={19} className="theme-icon-moon" aria-hidden="true"/>
   <Sun size={19} className="theme-icon-sun" aria-hidden="true"/>
 </button>;
}
