"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaArrowRight,
    FaCheck,
    FaClock,
    FaCopy,
    FaExternalLinkAlt,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaWhatsapp,
} from "react-icons/fa";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

export default function UnitCard({ unit, showRegulatory = true }) {
    const [copied, setCopied] = useState(false);
    const isComingSoon = unit.status === "coming_soon";

    const handleCopy = async () => {
        if (!unit.fullAddress) return;
        try {
            await navigator.clipboard.writeText(unit.fullAddress);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback silencioso caso clipboard não esteja disponível
        }
    };

    return (
        <article className="surface-card overflow-hidden flex flex-col h-full">
            <div className="relative h-56 w-full bg-brand-offwhite dark:bg-brand-green-dark overflow-hidden">
                <Image
                    src={unit.coverImage}
                    alt={unit.coverAlt || unit.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-green text-brand-offwhite shadow-md">
                        {unit.shortLabel}
                    </span>
                    {isComingSoon ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-gold text-brand-green shadow-md">
                            {unit.statusLabel || "Em breve"}
                        </span>
                    ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/95 dark:bg-brand-green-dark/95 text-brand-green dark:text-brand-gold-light border border-brand-green/10 dark:border-brand-gold/30 shadow-md">
                            Ativa · 24h
                        </span>
                    )}
                </div>
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <div className="mb-3">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text dark:text-brand-gold-light">
                        {unit.city}/{unit.state} {unit.neighborhood ? `· Bairro ${unit.neighborhood}` : ""}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-offwhite mt-1">
                        {unit.name}
                    </h3>
                </div>

                <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed mb-5">
                    {unit.summary}
                </p>

                {!isComingSoon && (
                    <div className="space-y-2.5 text-sm text-brand-ink/80 dark:text-brand-offwhite/85 mb-5 pt-4 border-t border-brand-divider dark:border-brand-gold/20">
                        <p className="flex items-start gap-2.5">
                            <FaMapMarkerAlt
                                aria-hidden="true"
                                className="mt-1 shrink-0 text-brand-gold-text dark:text-brand-gold"
                            />
                            <span>{unit.fullAddress}</span>
                        </p>
                        <p className="flex items-center gap-2.5">
                            <FaClock
                                aria-hidden="true"
                                className="shrink-0 text-brand-gold-text dark:text-brand-gold"
                            />
                            <span>{unit.hours}</span>
                        </p>
                    </div>
                )}

                {showRegulatory && unit.regulatory && (
                    <div className="mb-5 p-3.5 rounded-2xl bg-brand-offwhite dark:bg-brand-green-dark/70 border border-brand-divider dark:border-brand-gold/20 text-xs space-y-1">
                        <p className="font-bold text-brand-green dark:text-brand-gold-light flex items-center gap-1.5">
                            <FaShieldAlt aria-hidden="true" /> Credenciais Regulatórias
                        </p>
                        <p className="text-brand-ink/80 dark:text-brand-offwhite/80">
                            <strong>CNES:</strong> {unit.regulatory.cnes} · <strong>Alvará Sanitário:</strong>{" "}
                            {unit.regulatory.alvaraSanitario}
                        </p>
                        <p className="text-brand-ink/75 dark:text-brand-offwhite/75">
                            <strong>CNPJ:</strong> {unit.regulatory.cnpj}
                        </p>
                    </div>
                )}

                <div className="mt-auto pt-4 space-y-2.5">
                    {!isComingSoon ? (
                        <>
                            <div className="flex flex-wrap gap-2">
                                <Link
                                    href={unit.structurePath}
                                    className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-light text-brand-offwhite dark:bg-brand-gold dark:text-brand-green dark:hover:bg-brand-gold-light font-bold text-xs sm:text-sm px-4 py-2.5 min-h-[44px] rounded-full transition-colors"
                                >
                                    <span>{unit.hasFullGallery ? "Ver fotos da estrutura" : "Ver detalhes"}</span>
                                    <FaArrowRight aria-hidden="true" size={12} />
                                </Link>
                                <a
                                    href={buildWhatsappUrl(unit.whatsMsg)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-track-location="unit_card"
                                    data-track-unit={unit.slug}
                                    aria-label={`Falar no WhatsApp sobre ${unit.name}`}
                                    className="inline-flex items-center justify-center gap-1.5 border border-brand-green/30 dark:border-brand-gold/40 text-brand-green dark:text-brand-gold-light hover:bg-brand-green/5 dark:hover:bg-brand-gold/15 font-bold text-xs sm:text-sm px-4 py-2.5 min-h-[44px] rounded-full transition-colors"
                                >
                                    <FaWhatsapp aria-hidden="true" size={15} />
                                    <span>WhatsApp</span>
                                </a>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                                <a
                                    href={unit.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green dark:text-brand-gold-light hover:underline min-h-[36px]"
                                >
                                    <span>Abrir no Google Maps</span>
                                    <FaExternalLinkAlt aria-hidden="true" size={10} />
                                </a>
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink/75 dark:text-brand-offwhite/80 hover:text-brand-green dark:hover:text-brand-gold-light min-h-[36px]"
                                >
                                    {copied ? (
                                        <>
                                            <FaCheck aria-hidden="true" className="text-emerald-600 dark:text-brand-gold-light" size={11} />
                                            <span role="status">Endereço copiado!</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaCopy aria-hidden="true" size={11} />
                                            <span>Copiar endereço</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </>
                    ) : (
                        <a
                            href={buildWhatsappUrl(unit.whatsMsg)}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-track-location="upcoming_unit_card"
                            data-track-unit={unit.slug}
                            className="w-full inline-flex items-center justify-center gap-2 border border-brand-green/30 dark:border-brand-gold/40 text-brand-green dark:text-brand-gold-light hover:bg-brand-green/5 dark:hover:bg-brand-gold/15 font-bold text-xs sm:text-sm px-4 py-2.5 min-h-[44px] rounded-full transition-colors"
                        >
                            <FaWhatsapp aria-hidden="true" size={15} />
                            <span>Receber aviso de abertura</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
