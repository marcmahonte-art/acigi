"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { mainNav, site } from "@/data/site";
import { expertises } from "@/data/expertises";
import { secteurs } from "@/data/secteurs";
import { cn, formatPhoneHref } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const groups: Record<string, { label: string; href: string }[]> = {
    Expertises: expertises.map((e) => ({ label: e.title, href: `/expertises#${e.slug}` })),
    Secteurs: secteurs.map((s) => ({ label: s.title, href: `/secteurs#${s.slug}` })),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          initial={reduce ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 top-20 z-40 overflow-y-auto bg-navy lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="container-site flex min-h-full flex-col py-8">
            <ul className="divide-y divide-navy-line">
              {mainNav.map((item) => {
                const group = groups[item.label];
                return (
                  <li key={item.href} className="py-1">
                    {group ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={expanded === item.label}
                          onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                          className="flex w-full items-center justify-between py-3.5 font-display text-lg font-semibold text-paper"
                        >
                          {item.label}
                          <ChevronDown
                            aria-hidden
                            className={cn("size-5 text-gray transition-transform duration-200", expanded === item.label && "rotate-180")}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded === item.label && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: reduce ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <li>
                                <Link href={item.href} onClick={onClose} className="block py-2.5 pl-4 text-sm font-semibold text-blue">
                                  Vue d'ensemble
                                </Link>
                              </li>
                              {group.map((child) => (
                                <li key={child.href}>
                                  <Link href={child.href} onClick={onClose} className="block py-2.5 pl-4 text-base text-gray hover:text-paper">
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} onClick={onClose} className="block py-3.5 font-display text-lg font-semibold text-paper">
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 space-y-4 border-t border-navy-line pt-8">
              <Button href="/contact" variant="accent" size="lg" arrow className="w-full" >
                Nous contacter
              </Button>
              <div className="space-y-2">
                {site.phones.map((p) => (
                  <a key={p} href={formatPhoneHref(p)} className="flex items-center gap-3 py-1 text-sm text-gray hover:text-paper">
                    <Phone aria-hidden className="size-4 text-blue" />
                    <span className="font-mono">{p}</span>
                  </a>
                ))}
                <p className="pt-2 text-xs leading-relaxed text-gray">{site.headquarters}</p>
              </div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}