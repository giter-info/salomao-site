"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaChevronDown, FaTimes, FaWhatsapp } from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import ThemeToggle from "@/app/components/layout/ThemeToggle";
import { MAIN_NAV } from "@/app/config/navigation.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

const CTA_WHATSAPP_URL = buildWhatsappUrl(
    "Olá! Gostaria de falar com a equipe de acolhimento da Rede Salomão."
);

export default function SiteHeader() {
    const pathname = usePathname();
    const [mobileOpenPath, setMobileOpenPath] = useState(null);
    const [servicesOpenPath, setServicesOpenPath] = useState(null);
    const dropdownRef = useRef(null);

    const mobileOpen = mobileOpenPath === pathname;
    const servicesOpen = servicesOpenPath === pathname;
    const setMobileOpen = (next) =>
        setMobileOpenPath((prev) => {
            const open = typeof next === "function" ? next(prev === pathname) : next;
            return open ? pathname : null;
        });
    const setServicesOpen = (next) =>
        setServicesOpenPath((prev) => {
            const open = typeof next === "function" ? next(prev === pathname) : next;
            return open ? pathname : null;
        });

    // Fechar menus ao pressionar Escape ou clicar fora
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setServicesOpenPath(null);
                setMobileOpenPath(null);
            }
        };
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setServicesOpenPath(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Bloquear scroll do body com drawer aberto
    useEffect(() => {
        if (!mobileOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [mobileOpen]);

    const isServicesActive =
        pathname?.startsWith("/residencial-terapeutico") ||
        pathname?.startsWith("/residencia-inclusiva") ||
        pathname === "/apresentacao" ||
        pathname === "/apresentacao-ri";

    const isActiveHref = (href) => {
        if (!href) return false;
        if (href === "/") return pathname === "/";
        return pathname === href || pathname?.startsWith(`${href}/`);
    };

    return (
        <>
            <header className="sticky top-0 z-50 w-full bg-brand-offwhite/95 dark:bg-brand-green/95 text-brand-green dark:text-brand-offwhite border-b border-brand-divider dark:border-brand-gold/25 shadow-sm backdrop-blur-md transition-colors duration-300 no-print">
            <div className="container mx-auto px-4 h-[72px] flex items-center justify-between gap-4">
                {/* Logo Institucional Único (sem duplicação de texto acessível) */}
                <Link
                    href="/"
                    aria-label="Rede Salomão — Início"
                    className="inline-flex items-center min-h-[44px] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    onClick={() => {
                        setServicesOpen(false);
                        setMobileOpen(false);
                    }}
                >
                    <BrandLogo variant="header" priority />
                </Link>

                {/* Navegação Desktop (máx. 5 itens) */}
                <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
                    {MAIN_NAV.map((item) => {
                        if (item.children) {
                            return (
                                <div key={item.id} className="relative" ref={dropdownRef}>
                                    <button
                                        type="button"
                                        aria-expanded={servicesOpen}
                                        aria-haspopup="menu"
                                        aria-controls="nav-servicos-menu"
                                        onClick={() => setServicesOpen((prev) => !prev)}
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full text-sm font-semibold transition-colors ${
                                            isServicesActive || servicesOpen
                                                ? "text-brand-green bg-brand-green/10 dark:text-brand-gold-light dark:bg-brand-gold/15"
                                                : "text-brand-ink/85 dark:text-brand-offwhite/90 hover:text-brand-green hover:bg-brand-green/5 dark:hover:text-brand-gold-light dark:hover:bg-brand-gold/10"
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        <FaChevronDown
                                            aria-hidden="true"
                                            className={`text-[11px] transition-transform duration-200 ${
                                                servicesOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    <AnimatePresence>
                                        {servicesOpen && (
                                            <motion.div
                                                id="nav-servicos-menu"
                                                role="menu"
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 6 }}
                                                transition={{ duration: 0.16 }}
                                                className="absolute left-0 mt-2 w-80 rounded-2xl bg-white dark:bg-brand-green-dark border border-brand-divider dark:border-brand-gold/25 shadow-2xl p-2 z-50"
                                            >
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        role="menuitem"
                                                        onClick={() => setServicesOpen(false)}
                                                        className="block rounded-xl px-4 py-3 hover:bg-brand-offwhite dark:hover:bg-brand-green transition-colors"
                                                    >
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="font-semibold text-sm text-brand-green dark:text-brand-offwhite">
                                                                {child.label}
                                                            </span>
                                                            {child.badge && (
                                                                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold-text dark:text-brand-gold-light">
                                                                    {child.badge}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-xs text-brand-ink/70 dark:text-brand-offwhite/70 mt-0.5 leading-snug">
                                                            {child.description}
                                                        </p>
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        const active = isActiveHref(item.href);
                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                onClick={() => setServicesOpen(false)}
                                className={`inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-full text-sm font-semibold transition-colors ${
                                    active
                                        ? "text-brand-green bg-brand-green/10 dark:text-brand-gold-light dark:bg-brand-gold/15"
                                        : "text-brand-ink/85 dark:text-brand-offwhite/90 hover:text-brand-green hover:bg-brand-green/5 dark:hover:text-brand-gold-light dark:hover:bg-brand-gold/10"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Ações Desktop: ThemeToggle + CTA Primário */}
                <div className="hidden lg:flex items-center gap-3">
                    <ThemeToggle />
                    <a
                        href={CTA_WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-location="header_cta"
                        className="inline-flex items-center gap-2 bg-brand-gold text-brand-green font-bold text-sm px-5 py-2.5 min-h-[44px] rounded-full shadow-md hover:bg-brand-gold-light transition-all duration-200 whitespace-nowrap"
                    >
                        <FaWhatsapp aria-hidden="true" className="text-brand-green shrink-0" size={16} />
                        <span>Falar com Acolhimento</span>
                    </a>
                </div>

                {/* Controles Mobile */}
                <div className="flex lg:hidden items-center gap-2">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        aria-label="Abrir menu de navegação"
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-nav-drawer"
                        className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-brand-green/20 dark:border-brand-gold/30 text-brand-green dark:text-brand-offwhite hover:bg-brand-green/5 dark:hover:bg-brand-gold/10 transition-colors"
                    >
                        <FaBars aria-hidden="true" size={18} />
                    </button>
                </div>
            </div>
            </header>

            {/* Drawer Mobile Acessível (fora do header para não ficar preso no backdrop-blur) */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        id="mobile-nav-drawer"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu de navegação"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[100] lg:hidden bg-brand-green-dark/95 backdrop-blur-xl text-brand-offwhite overflow-y-auto no-print"
                    >
                        <div className="container mx-auto px-5 py-5 flex flex-col min-h-full">
                            <div className="flex items-center justify-between pb-4 border-b border-brand-gold/20">
                                <Link
                                    href="/"
                                    aria-label="Rede Salomão — Início"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <BrandLogo variant="header" forceTheme="dark" />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setMobileOpen(false)}
                                    aria-label="Fechar menu de navegação"
                                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand-offwhite/10 text-brand-offwhite hover:bg-brand-gold/20 hover:text-brand-gold-light transition-colors"
                                >
                                    <FaTimes aria-hidden="true" size={20} />
                                </button>
                            </div>

                            <nav aria-label="Navegação móvel" className="flex-grow py-6 space-y-2">
                                {MAIN_NAV.map((item) => {
                                    if (item.children) {
                                        return (
                                            <div key={item.id} className="pb-2">
                                                <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                                                    {item.label}
                                                </p>
                                                <div className="space-y-1 pl-2">
                                                    {item.children.map((child) => (
                                                        <Link
                                                            key={child.href}
                                                            href={child.href}
                                                            onClick={() => setMobileOpen(false)}
                                                            className="flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-base font-medium text-brand-offwhite hover:bg-brand-gold/15 hover:text-brand-gold-light transition-colors"
                                                        >
                                                            <span>{child.label}</span>
                                                            {child.badge && (
                                                                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-gold/20 text-brand-gold-light">
                                                                    {child.badge}
                                                                </span>
                                                            )}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={item.id}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="flex items-center px-4 py-3.5 min-h-[44px] rounded-xl font-serif text-xl font-semibold text-brand-offwhite hover:bg-brand-gold/15 hover:text-brand-gold-light transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}

                                <div className="pt-4 border-t border-brand-gold/20">
                                    <Link
                                        href="/parcerias-publicas"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-brand-gold-light hover:bg-brand-gold/15 transition-colors"
                                    >
                                        Para Municípios e Gestores (RAPS / SUAS)
                                    </Link>
                                </div>
                            </nav>

                            <div className="pt-4 pb-6 border-t border-brand-gold/20">
                                <a
                                    href={CTA_WHATSAPP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-track-location="mobile_drawer_cta"
                                    onClick={() => setMobileOpen(false)}
                                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-green font-bold text-base px-6 py-3.5 min-h-[48px] rounded-full shadow-lg hover:bg-brand-gold-light transition-colors"
                                >
                                    <FaWhatsapp aria-hidden="true" size={18} />
                                    <span>Falar com Acolhimento</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
