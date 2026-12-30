import { FaCheckCircle, FaCloudSun, FaMoon, FaSun } from "react-icons/fa";
import { DAILY_ROUTINE } from "@/app/config/services.config";

const PERIOD_ICONS = [FaSun, FaCloudSun, FaMoon];

export default function DailyRoutineTimeline({
    eyebrow = "Transparência no Cuidado",
    title = "Como é um dia na Rede Salomão",
    subtitle = "Uma rotina estruturada com cara de lar, equilibrando autonomia, terapias integrativas, convivência comunitária e suporte 24 horas.",
    darkSection = false,
}) {
    return (
        <section
            aria-labelledby="daily-routine-heading"
            className={`py-20 sm:py-24 ${
                darkSection
                    ? "bg-brand-green text-brand-offwhite"
                    : "bg-brand-offwhite dark:bg-brand-green-dark text-brand-ink dark:text-brand-offwhite"
            }`}
        >
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span
                        className={`text-xs sm:text-sm font-bold uppercase tracking-[0.2em] ${
                            darkSection ? "text-brand-gold-light" : "text-brand-gold-text dark:text-brand-gold-light"
                        }`}
                    >
                        {eyebrow}
                    </span>
                    <h2
                        id="daily-routine-heading"
                        className={`font-serif text-3xl sm:text-5xl font-bold mt-3 mb-4 ${
                            darkSection ? "text-white" : "text-brand-green dark:text-brand-offwhite"
                        }`}
                    >
                        {title}
                    </h2>
                    <p
                        className={`text-base sm:text-lg leading-relaxed mx-auto prose-measure ${
                            darkSection ? "text-brand-offwhite/85" : "text-brand-ink/75 dark:text-brand-offwhite/80"
                        }`}
                    >
                        {subtitle}
                    </p>
                </div>

                <ol className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {DAILY_ROUTINE.map((slot, index) => {
                        const Icon = PERIOD_ICONS[index] || FaSun;
                        return (
                            <li
                                key={slot.period}
                                className={`rounded-3xl p-7 sm:p-8 flex flex-col border transition-all duration-300 ${
                                    darkSection
                                        ? "bg-brand-green-dark/80 border-brand-gold/25"
                                        : "bg-white dark:bg-brand-green border-brand-divider dark:border-brand-gold/25 shadow-sm hover:shadow-xl"
                                }`}
                            >
                                <div className="flex items-center justify-between gap-3 mb-5">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                                                darkSection
                                                    ? "bg-brand-gold/15 text-brand-gold-light"
                                                    : "bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light"
                                            }`}
                                        >
                                            <Icon aria-hidden="true" size={20} />
                                        </span>
                                        <div>
                                            <span
                                                className={`block text-xs font-bold uppercase tracking-[0.18em] ${
                                                    darkSection
                                                        ? "text-brand-gold-light"
                                                        : "text-brand-gold-text dark:text-brand-gold-light"
                                                }`}
                                            >
                                                {slot.period}
                                            </span>
                                            <span
                                                className={`text-xs ${
                                                    darkSection
                                                        ? "text-brand-offwhite/70"
                                                        : "text-brand-ink/60 dark:text-brand-offwhite/70"
                                                }`}
                                            >
                                                {slot.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <h3
                                    className={`font-serif text-xl font-bold mb-4 ${
                                        darkSection ? "text-white" : "text-brand-green dark:text-brand-offwhite"
                                    }`}
                                >
                                    {slot.title}
                                </h3>

                                <ul className="space-y-3 mt-auto">
                                    {slot.activities.map((activity) => (
                                        <li
                                            key={activity}
                                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                                                darkSection
                                                    ? "text-brand-offwhite/85"
                                                    : "text-brand-ink/80 dark:text-brand-offwhite/85"
                                            }`}
                                        >
                                            <FaCheckCircle
                                                aria-hidden="true"
                                                className={`shrink-0 mt-1 ${
                                                    darkSection
                                                        ? "text-brand-gold"
                                                        : "text-brand-gold-text dark:text-brand-gold"
                                                }`}
                                                size={14}
                                            />
                                            <span>{activity}</span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
