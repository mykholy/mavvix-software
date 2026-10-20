"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";

type Theme = "light" | "dark";
const key = "mavvix-theme";

export function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    const stored = localStorage.getItem(key);
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const current: Theme = stored === "light" || stored === "dark" ? stored : system;
    document.documentElement.dataset.theme = current;
    document.documentElement.style.colorScheme = current;
    setTheme(current);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (localStorage.getItem(key)) return;
      const next = media.matches ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem(key, next); } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark"
        ? (locale === "ar" ? "تفعيل الوضع الفاتح" : "Switch to light mode")
        : (locale === "ar" ? "تفعيل الوضع الداكن" : "Switch to dark mode")}
      title={theme === "dark" ? "Light" : "Dark"}
      className="theme-toggle inline-flex size-10 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
    >
      {theme === "dark" ? <Sun aria-hidden="true" size={19}/> : <Moon aria-hidden="true" size={19}/>}
    </button>
  );
}
