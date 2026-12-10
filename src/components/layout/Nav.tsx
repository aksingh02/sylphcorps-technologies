"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Briefcase, Cpu, House, Layers, Mail, Users, type LucideIcon } from "lucide-react";
import { mainNav, site } from "@/lib/site";
import { Wordmark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

const menuIcons: Record<string, LucideIcon> = {
  Home: House,
  Services: Layers,
  Expertise: Cpu,
  Work: Briefcase,
  About: Users,
  Insights: BookOpen,
  Contact: Mail,
};

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which home section is in view for aria-current + underline.
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["top", "services", "expertise", "work", "about"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Lock scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" && href.slice(2) === active;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 max-w-[1320px] items-center justify-between rounded-full px-3 pl-4 transition-all duration-700 ease-[var(--ease-out-expo)] md:h-16 md:pl-5 ${
            scrolled || open
              ? "glass soft-glass"
              : ""
          }`}
        >
          <Link href="/#top" aria-label={`${site.name} — home`} className="relative z-10 rounded-lg">
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
            {mainNav.map((item) => (
              <li key={item.href} className="relative">
                {/* Glass pill that glides between links as you hover */}
                {hovered === item.href && (
                  <motion.span
                    layoutId="nav-hover"
                    aria-hidden
                    className="soft-chip absolute inset-0 rounded-full bg-ink-2/60"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Link
                  href={item.href}
                  aria-label={item.label}
                  onMouseEnter={() => setHovered(item.href)}
                  onFocus={() => setHovered(item.href)}
                  aria-current={isActive(item.href) ? "true" : undefined}
                  className="nav-link relative block rounded-full px-3.5 py-2 text-[0.84rem] text-muted transition-colors duration-300 hover:text-fg active:scale-95 aria-[current=true]:text-fg"
                >
                  <span className="roll">
                    <span data-text={item.label}>{item.label}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle className="relative z-10" />
            <div className="hidden sm:block">
              <ButtonLink href="/#contact" className="!h-10 !px-5">
                Let&apos;s Talk
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 flex h-10 w-10 items-center justify-center soft-chip rounded-full bg-ink-2/70 lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-px w-4 bg-fg transition-all duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-fg transition-all duration-500 ease-[var(--ease-out-expo)] ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="scrim"
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[6px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
            <motion.div
              key="sheet"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="menu-glass fixed inset-x-3 top-[4.75rem] z-40 overflow-hidden rounded-[1.9rem] p-2 md:inset-x-auto md:right-5 md:top-[5.5rem] md:w-[22rem] lg:hidden"
              initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 70% round 1.9rem)", filter: "blur(10px)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1.9rem)", filter: "blur(0px)" }}
              exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 60% round 1.9rem)", filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: easeOut }}
            >
              {/* Light caught in the glass */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-fg/[0.08] blur-3xl"
                animate={{ x: [0, -30, 0], y: [0, 24, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              />
              <p className="eyebrow relative px-4 pb-2 pt-3 text-[0.6rem]">Navigate</p>
              <ul className="relative">
                {[...mainNav, { label: "Contact", href: "/#contact" }].map((item, i) => {
                  const Icon = menuIcons[item.label] ?? House;
                  const current = isActive(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
                      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, x: 12, transition: { duration: 0.2, delay: (6 - i) * 0.02 } }}
                      transition={{ delay: 0.12 + i * 0.05, duration: 0.55, ease: easeOut }}
                    >
                      <motion.div whileTap={{ scale: 0.97 }}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-label={item.label}
                          aria-current={current ? "true" : undefined}
                          className="group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.92rem] tracking-tight text-muted transition-colors duration-300 hover:text-fg aria-[current=true]:text-fg"
                        >
                          {current && (
                            <motion.span
                              layoutId="menu-current"
                              aria-hidden
                              className="soft-chip absolute inset-0 rounded-2xl bg-ink-2/50"
                            />
                          )}
                          <motion.span
                            className="soft-chip relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ink-2/70"
                            initial={{ scale: 0.4, rotate: -25 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.2 + i * 0.05, type: "spring", stiffness: 320, damping: 18 }}
                          >
                            <Icon
                              aria-hidden
                              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:scale-110"
                              strokeWidth={1.6}
                            />
                          </motion.span>
                          <span className="roll relative">
                            <span data-text={item.label}>{item.label}</span>
                          </span>
                        </Link>
                      </motion.div>
                    </motion.li>
                  );
                })}
              </ul>
              <motion.div
                className="relative mt-2 flex items-center justify-between gap-3 soft-chip rounded-[1.35rem] p-2 pl-4"
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: easeOut }}
              >
                <a href={`mailto:${site.email}`} className="truncate text-xs text-muted hover:text-fg">
                  {site.email}
                </a>
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="btn-soft shrink-0 rounded-full bg-fg px-4 py-2 text-xs font-medium text-ink"
                >
                  Let&apos;s Talk
                </Link>
              </motion.div>
              <p className="relative px-4 pb-2 pt-3 text-[0.68rem] italic text-dim">{site.tagline}</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
