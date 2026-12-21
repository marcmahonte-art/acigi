"use client";

import { withBasePath } from "@/lib/paths";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const panelTransition = {
    duration: reduce ? 0.15 : 0.2,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || openMenu || mobileOpen
          ? "border-b border-navy-line bg-navy/95 shadow-card backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="shrink-0 rounded-sm p-1"
          aria-label="ACIGI, retour à l'accueil"
        >
          <Image
            src={withBasePath("/brand/acigi-header-white.png")}
            alt="Logo ACIGI, Alpha Complexe Ingénierie Groupe International"
            width={1106}
            height={379}
            priority
            className="h-14 w-auto md:h-16"
          />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = pathname === item.href;
              const hasMenu = item.label === "Expertises" || item.label === "Secteurs";
              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasMenu && setOpenMenu(item.label)}
                >
                  {hasMenu ? (
                    <button
                      type="button"
                      aria-expanded={openMenu === item.label}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenMenu(openMenu === item.label ? null : item.label)
                      }
                      className={cn(
                        "flex h-11 items-center gap-1.5 rounded-sm px-3.5 font-display text-sm font-semibold transition-colors",
                        active || openMenu === item.label
                          ? "text-yellow"
                          : "text-paper/85 hover:text-paper"
                      )}
                    >
                      {item.label}
                      <svg
                        aria-hidden
                        viewBox="0 0 12 12"
                        className={cn(
                          "size-3 transition-transform duration-200",
                          openMenu === item.label && "rotate-180"
                        )}
                      >
                        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex h-11 items-center rounded-sm px-3.5 font-display text-sm font-semibold transition-colors",
                        active ? "text-yellow" : "text-paper/85 hover:text-paper"
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/contact" variant="outline-light" className="max-sm:hidden">
            Nous contacter
          </Button>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-sm text-paper lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={panelTransition}
            className="absolute inset-x-0 top-full hidden border-b border-navy-line bg-navy-soft shadow-lift lg:block"
          >
            <MegaMenu type={openMenu === "Expertises" ? "expertises" : "secteurs"} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    {/* Hors du header : le backdrop-blur du header créerait un bloc contenant
        et casserait le positionnement fixed du panneau mobile. */}
    <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}