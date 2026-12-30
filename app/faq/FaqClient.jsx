"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaSearch, FaTimes, FaWhatsapp } from "react-icons/fa";
import FaqAccordion from "@/app/components/shared/FaqAccordion";
import EmergencyNotice from "@/app/components/shared/EmergencyNotice";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "@/app/config/faq.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

export default function FaqClient() {
    const searchParams = useSearchParams();
    const paramKey = searchParams.toString();
    const paramCatRaw = (searchParams.get("categoria") || "all").toLowerCase();
    const paramCat = FAQ_CATEGORIES.some((c) => c.id === paramCatRaw) ? paramCatRaw : "all";

    const [catOverride, setCatOverride] = useState(null);
    const activeCategory = catOverride && catOverride.key === paramKey ? catOverride.value : paramCat;
    const setActiveCategory = (value) => setCatOverride({ key: paramKey, value });
    const [query, setQuery] = useState("");

    const filteredItems = useMemo(() => {
        const q = query.trim().toLowerCase();
        return FAQ_ITEMS.filter((item) => {
            const matchCat = activeCategory === "all" || item.category === activeCategory;
            if (!matchCat) return false;
            if (!q) return true;
            const text = `${item.question} ${item.answer.join(" ")}`.toLowerCase();
            return text.includes(q);
        });
    }, [activeCategory, query]);

    return (
        <section className="bg-brand-offwhite dark:bg-brand-green-dark py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-4xl space-y-10">
                    {/* Busca + Abas */}
                    <div className="space-y-5">
                        <div className="relative">
                            <label htmlFor="faq-search" className="sr-only">
                                Buscar dúvida frequente
                            </label>
                            <FaSearch
                                aria-hidden="true"
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-ink/45 dark:text-brand-offwhite/50"
                            />
                            <input
                                id="faq-search"
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Buscar por palavra-chave (ex.: clínica, surto, PcD, visitas, CAPS)..."
                                className="w-full pl-12 pr-12 py-3.5 rounded-full bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/25 text-brand-ink dark:text-brand-offwhite placeholder:text-brand-ink/50 dark:placeholder:text-brand-offwhite/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
                            />
                            {query && (
                                <button
                                    type="button"
                                    aria-label="Limpar busca"
                                    onClick={() => setQuery("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-brand-ink/60 dark:text-brand-offwhite/70 hover:bg-brand-green/5"
                                >
                                    <FaTimes aria-hidden="true" size={13} />
                                </button>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label="Categorias de perguntas">
                            {FAQ_CATEGORIES.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    aria-pressed={activeCategory === cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                        activeCategory === cat.id
                                            ? "bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green shadow-sm"
                                            : "bg-white dark:bg-brand-green text-brand-ink/80 dark:text-brand-offwhite/85 border border-brand-divider dark:border-brand-gold/25 hover:border-brand-green"
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Lista de Accordions */}
                    {filteredItems.length > 0 ? (
                        <FaqAccordion items={filteredItems} defaultOpenFirst />
                    ) : (
                        <div className="surface-card p-10 text-center space-y-4">
                            <p className="text-brand-ink/80 dark:text-brand-offwhite/85">
                                Nenhuma pergunta encontrada para &ldquo;{query}&rdquo;.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery("");
                                    setActiveCategory("all");
                                }}
                                className="btn-primary text-sm"
                            >
                                Limpar filtros
                            </button>
                        </div>
                    )}

                    {/* CTA + Aviso de Emergência */}
                    <div className="surface-card p-8 text-center space-y-4">
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green dark:text-brand-offwhite">
                            Não encontrou sua dúvida?
                        </h2>
                        <p className="text-brand-ink/80 dark:text-brand-offwhite/80 text-sm sm:text-base max-w-xl mx-auto">
                            Nossa equipe de acolhimento está disponível para conversar com você com total sigilo e clareza.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3 pt-2">
                            <a
                                href={buildWhatsappUrl("Olá! Tenho uma dúvida sobre o acolhimento na Rede Salomão.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary text-sm"
                            >
                                <FaWhatsapp aria-hidden="true" size={17} />
                                <span>Tirar dúvida no WhatsApp</span>
                            </a>
                            <Link href="/contato" className="btn-secondary text-sm">
                                Ir para página de Contato
                            </Link>
                        </div>
                    </div>

                    <EmergencyNotice />
                </div>
            </section>
    );
}
