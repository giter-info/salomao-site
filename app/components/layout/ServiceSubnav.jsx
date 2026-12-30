"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICE_SUBNAVS } from "@/app/config/navigation.config";

export default function ServiceSubnav({ serviceKey }) {
    const pathname = usePathname();
    const config = SERVICE_SUBNAVS[serviceKey];
    if (!config) return null;

    return (
        <div className="w-full bg-brand-offwhite dark:bg-brand-green-dark border-b border-brand-divider dark:border-brand-gold/20 no-print">
            <div className="container mx-auto px-4 py-2.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text dark:text-brand-gold-light shrink-0">
                    {config.label}
                </span>
                <nav
                    aria-label={`Subnavegação — ${config.label}`}
                    className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
                >
                    {config.items.map((item) => {
                        const baseHref = item.href.split("?")[0];
                        const isStructureGallery =
                            baseHref === "/unidades" &&
                            pathname?.startsWith(`${config.baseHref}/estrutura`);
                        const isActive =
                            (pathname === baseHref && !item.href.includes("?")) || isStructureGallery;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`whitespace-nowrap px-3.5 py-1.5 min-h-[36px] inline-flex items-center rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                    isActive
                                        ? "bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green shadow-sm"
                                        : "bg-white dark:bg-brand-green text-brand-ink/80 dark:text-brand-offwhite/85 border border-brand-divider dark:border-brand-gold/25 hover:border-brand-green dark:hover:border-brand-gold"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
}
