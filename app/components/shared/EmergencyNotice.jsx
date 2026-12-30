import { FaExclamationTriangle, FaPhoneAlt } from "react-icons/fa";
import { SITE_CONFIG } from "@/app/config/site.config";

export default function EmergencyNotice({ compact = false, darkSurface = false, className = "" }) {
    const { emergency } = SITE_CONFIG;

    return (
        <aside
            aria-label="Orientações de urgência e emergência"
            className={`rounded-3xl border p-6 sm:p-8 ${
                darkSurface
                    ? "bg-brand-green-dark/80 border-brand-gold/30 text-brand-offwhite"
                    : "bg-white dark:bg-brand-green border-brand-divider dark:border-brand-gold/25 text-brand-ink dark:text-brand-offwhite"
            } ${className}`}
        >
            <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        darkSurface
                            ? "bg-brand-gold/15 text-brand-gold-light"
                            : "bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light"
                    }`}
                >
                    <FaExclamationTriangle aria-hidden="true" size={20} />
                </div>

                <div className="flex-grow space-y-3">
                    <h2
                        className={`font-serif text-xl sm:text-2xl font-bold ${
                            darkSurface ? "text-white" : "text-brand-green dark:text-brand-gold-light"
                        }`}
                    >
                        {emergency.title}
                    </h2>
                    <p
                        className={`text-sm sm:text-base leading-relaxed prose-measure ${
                            darkSurface
                                ? "text-brand-offwhite/85"
                                : "text-brand-ink/80 dark:text-brand-offwhite/85"
                        }`}
                    >
                        {emergency.summary}
                    </p>

                    {!compact && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                            {emergency.channels.map((ch) => (
                                <div
                                    key={ch.name}
                                    className={`rounded-2xl p-4 border ${
                                        darkSurface
                                            ? "bg-brand-green/60 border-brand-gold/20"
                                            : "bg-brand-offwhite dark:bg-brand-green-dark/70 border-brand-divider dark:border-brand-gold/20"
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <span className="text-xs font-bold uppercase tracking-wider text-brand-gold-text dark:text-brand-gold-light">
                                            {ch.name}
                                        </span>
                                        {ch.href ? (
                                            <a
                                                href={ch.href}
                                                className="inline-flex items-center gap-1.5 font-bold text-sm text-brand-green dark:text-brand-gold-light hover:underline"
                                            >
                                                <FaPhoneAlt aria-hidden="true" size={11} />
                                                <span>{ch.number}</span>
                                            </a>
                                        ) : (
                                            <span className="font-bold text-sm text-brand-green dark:text-brand-gold-light">
                                                {ch.number}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-brand-ink/75 dark:text-brand-offwhite/75 leading-snug">
                                        {ch.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
