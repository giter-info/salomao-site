import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import JsonLd from "@/app/components/layout/JsonLd";
import { breadcrumbSchema } from "@/app/config/seo.config";

export default function Breadcrumbs({ items = [], darkSurface = false }) {
    if (!items.length) return null;

    return (
        <>
            <JsonLd data={breadcrumbSchema(items)} />
            <nav
                aria-label="Breadcrumb"
                className={`w-full border-b no-print ${
                    darkSurface
                        ? "bg-brand-green-dark/90 border-brand-gold/20 text-brand-offwhite/80"
                        : "bg-white/80 dark:bg-brand-green-dark/90 border-brand-divider dark:border-brand-gold/20 text-brand-ink/75 dark:text-brand-offwhite/80"
                }`}
            >
                <div className="container mx-auto px-4 py-3">
                    <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
                        {items.map((item, idx) => {
                            const isLast = idx === items.length - 1;
                            return (
                                <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                                    {idx > 0 && (
                                        <FaChevronRight
                                            aria-hidden="true"
                                            className="text-[10px] opacity-55 shrink-0"
                                        />
                                    )}
                                    {isLast || !item.href ? (
                                        <span
                                            aria-current="page"
                                            className={`font-semibold ${
                                                darkSurface
                                                    ? "text-brand-gold-light"
                                                    : "text-brand-green dark:text-brand-gold-light"
                                            }`}
                                        >
                                            {item.label}
                                        </span>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className={`hover:underline transition-colors ${
                                                darkSurface
                                                    ? "text-brand-offwhite/80 hover:text-brand-gold-light"
                                                    : "text-brand-ink/70 dark:text-brand-offwhite/75 hover:text-brand-green dark:hover:text-brand-gold-light"
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </nav>
        </>
    );
}
