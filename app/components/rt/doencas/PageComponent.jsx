"use client";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";
import CardsGrid from "@/app/components/rt/doencas/CardsGrid";
import EmergencyNotice from "@/app/components/shared/EmergencyNotice";

export default function DoencasPageComponent() {
    const scrollToContent = () => {
        document.getElementById("doencas-content")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-24 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/bg-rt.webp"
                        alt=""
                        aria-hidden="true"
                        fill
                        priority
                        className="object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-green-dark/95 via-brand-green/92 to-brand-green-dark/95" />
                </div>
                <GoldMesh />

                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <BrandLogo variant="emblem" forceTheme="dark" className="mb-6" />
                    <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        Saúde Mental · Classificação CID-10
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
                        Transtornos Atendidos
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Informações claras sobre os principais transtornos psicóticos e de humor acompanhados no Serviço Residencial Terapêutico.
                    </p>
                    <button
                        type="button"
                        onClick={scrollToContent}
                        className="mt-8 btn-outline-dark text-sm"
                    >
                        <span>Consultar transtornos</span>
                        <FaChevronDown aria-hidden="true" size={13} />
                    </button>
                </div>
            </section>

            <section id="doencas-content" className="py-16 sm:py-20 bg-brand-offwhite dark:bg-brand-green-dark scroll-mt-20">
                <div className="container mx-auto px-4 max-w-4xl space-y-12">
                    <div className="surface-card p-7 sm:p-8 text-center">
                        <p className="text-brand-ink/85 dark:text-brand-offwhite/85 text-base sm:text-lg leading-relaxed">
                            Os <strong className="text-brand-green dark:text-brand-gold-light">Transtornos Psicóticos</strong>, principal enfoque do Residencial Terapêutico Salomão, caracterizam-se por alterações do pensamento e da percepção que requerem cuidado contínuo, medicação assistida e suporte psicossocial em ambiente de lar.
                        </p>
                    </div>

                    <CardsGrid />

                    <EmergencyNotice />
                </div>
            </section>
        </>
    );
}
