"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

export default function FaqAccordion({ items = [], defaultOpenFirst = false }) {
    const [openId, setOpenId] = useState(defaultOpenFirst && items[0] ? items[0].id : null);

    if (!items.length) return null;

    return (
        <div className="space-y-4">
            {items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const btnId = `faq-btn-${item.id}`;

                return (
                    <div
                        key={item.id}
                        className="rounded-3xl bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/25 shadow-sm overflow-hidden transition-colors"
                    >
                        <h3 className="m-0">
                            <button
                                id={btnId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpenId(isOpen ? null : item.id)}
                                className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 hover:bg-brand-offwhite/60 dark:hover:bg-brand-green-light/40 transition-colors"
                            >
                                <span className="font-serif text-lg sm:text-xl font-bold text-brand-green dark:text-brand-gold-light leading-snug">
                                    {item.question}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 bg-brand-offwhite dark:bg-brand-green-dark text-brand-green dark:text-brand-gold-light ${
                                        isOpen ? "rotate-180" : ""
                                    }`}
                                >
                                    <FaChevronDown size={13} />
                                </span>
                            </button>
                        </h3>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={btnId}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: "easeInOut" }}
                                    className="overflow-hidden border-t border-brand-divider dark:border-brand-gold/20 bg-brand-offwhite/50 dark:bg-brand-green-dark/50"
                                >
                                    <div className="p-6 sm:p-7 space-y-3">
                                        {(Array.isArray(item.answer) ? item.answer : [item.answer]).map(
                                            (paragraph, idx) => (
                                                <p
                                                    key={idx}
                                                    className="text-brand-ink/80 dark:text-brand-offwhite/85 text-sm sm:text-base leading-relaxed prose-measure"
                                                >
                                                    {paragraph}
                                                </p>
                                            )
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
