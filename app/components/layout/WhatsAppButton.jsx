"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaWhatsapp } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

function getContextCopy(pathname) {
    if (pathname?.startsWith("/residencia-inclusiva") || pathname === "/apresentacao-ri") {
        return {
            balloonText: "Dúvidas sobre Residência Inclusiva (SRI)? Fale com nossa equipe!",
            message: "Olá! Gostaria de falar com a equipe sobre a Residência Inclusiva (SRI).",
        };
    }
    if (pathname?.startsWith("/residencial-terapeutico") || pathname === "/apresentacao") {
        return {
            balloonText: "Dúvidas sobre Residencial Terapêutico (SRT)? Fale com nossa equipe!",
            message: "Olá! Gostaria de falar com a equipe sobre o Residencial Terapêutico (SRT).",
        };
    }
    if (pathname?.startsWith("/parcerias-publicas")) {
        return {
            balloonText: "Gestor público ou equipe RAPS/SUAS? Fale direto conosco.",
            message: "Olá! Sou gestor/profissional da rede pública (RAPS/SUAS) e gostaria de informações institucionais.",
        };
    }
    if (pathname?.startsWith("/marketing-salomao")) {
        return {
            balloonText: "Quer conversar sobre soluções B2B da Marketing Salomão?",
            message: "Olá! Gostaria de falar sobre soluções da Marketing Salomão.",
        };
    }
    return {
        balloonText: "Precisa de orientação sobre acolhimento? Estamos aqui para ajudar.",
        message: "Olá! Vim pelo site da Rede Salomão e gostaria de conversar com a equipe de acolhimento.",
    };
}

export default function WhatsAppButton() {
    const pathname = usePathname();
    const [showBalloon, setShowBalloon] = useState(false);
    const [balloonDismissed, setBalloonDismissed] = useState(false);

    const { balloonText, message } = getContextCopy(pathname);
    const whatsLink = buildWhatsappUrl(message);

    useEffect(() => {
        if (balloonDismissed) return;
        const onScroll = () => {
            if (window.scrollY > 420) {
                setShowBalloon(true);
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [balloonDismissed]);

    const dismissBalloon = () => {
        setShowBalloon(false);
        setBalloonDismissed(true);
    };

    return (
        <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end no-print">
            <AnimatePresence>
                {showBalloon && !balloonDismissed && (
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        className="mb-3 max-w-xs bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/30 rounded-2xl shadow-2xl p-4"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <a
                                href={whatsLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-track-location="floating_balloon"
                                className="block"
                            >
                                <p className="text-brand-green dark:text-brand-gold-light font-bold text-sm">
                                    Acolhimento Rede Salomão
                                </p>
                                <p className="text-brand-ink/75 dark:text-brand-offwhite/80 text-xs mt-1 leading-relaxed">
                                    {balloonText}
                                </p>
                            </a>
                            <button
                                type="button"
                                onClick={dismissBalloon}
                                aria-label="Fechar aviso do WhatsApp"
                                className="inline-flex items-center justify-center w-8 h-8 -mt-1 -mr-1 rounded-full text-brand-ink/50 dark:text-brand-offwhite/60 hover:bg-brand-green/5 dark:hover:bg-brand-gold/15 transition-colors shrink-0"
                            >
                                <FaTimes aria-hidden="true" size={12} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <a
                href={whatsLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar no WhatsApp com a Rede Salomão"
                data-track-location="floating_button"
                className="inline-flex items-center gap-2.5 bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm px-5 py-3 min-h-[48px] rounded-full shadow-xl transition-transform hover:scale-105 active:scale-95"
            >
                <FaWhatsapp aria-hidden="true" size={22} />
                <span className="hidden sm:inline">WhatsApp</span>
            </a>
        </div>
    );
}
