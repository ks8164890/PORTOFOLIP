"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Connect", href: "#connect" },
];

export default function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = links.map((l) =>
      document.querySelector(l.href) as HTMLElement
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { threshold: 0.4 }
    );

    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center gap-8 py-4 bg-black/60 backdrop-blur-md border-b border-white/5">
      {links.map((l) => {
        const id = l.href.slice(1);
        const isActive = active === id;
        return (
          <a
            key={id}
            href={l.href}
            className={`text-sm font-medium tracking-wider uppercase transition-colors relative pb-1 ${
              isActive ? "text-white" : "text-white/40 hover:text-white/70"
            }`}
          >
            {l.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400 shadow-[0_0_8px_rgba(0,255,255,0.6)]" />
            )}
          </a>
        );
      })}
    </nav>
  );
}
