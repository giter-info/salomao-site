import { Suspense } from "react";
import BrandLogo from "@/app/components/layout/BrandLogo";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import GoldMesh from "@/app/components/layout/GoldMesh";
import JsonLd from "@/app/components/layout/JsonLd";
import FaqClient from "@/app/faq/FaqClient";
import { FAQ_ITEMS } from "@/app/config/faq.config";
import { faqPageSchema } from "@/app/config/seo.config";

export const metadata = {
    title: "Dúvidas Frequentes (FAQ)",
    description:
        "Tire suas dúvidas sobre Residencial Terapêutico (SRT), Residência Inclusiva (SRI), admissão, visitas familiares, urgência psiquiátrica e parcerias públicas RAPS/SUAS.",
    keywords: [
        "Dúvidas Frequentes Rede Salomão",
        "FAQ Residencial Terapêutico",
        "FAQ Residência Inclusiva",
        "Diferença SRT e Clínica Psiquiátrica",
        "Pessoas com Deficiência SUAS",
    ],
};

export default function FaqPage() {
    return (
        <>
            <JsonLd data={faqPageSchema(FAQ_ITEMS)} />
            <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Dúvidas Frequentes" }]} />

            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
                <GoldMesh />
                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <BrandLogo variant="emblem" forceTheme="dark" priority className="mb-6" />
                    <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        Central de Esclarecimentos
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
                        Dúvidas Frequentes
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Respostas claras sobre o funcionamento do Residencial Terapêutico (SRT), da Residência Inclusiva (SRI), admissão, rotina e atendimento público.
                    </p>
                </div>
            </section>

            <Suspense
                fallback={
                    <div className="py-24 text-center text-brand-ink/70 dark:text-brand-offwhite/80">
                        Carregando perguntas frequentes...
                    </div>
                }
            >
                <FaqClient />
            </Suspense>
        </>
    );
}
