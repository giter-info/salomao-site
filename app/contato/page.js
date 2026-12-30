import { Suspense } from "react";
import BrandLogo from "@/app/components/layout/BrandLogo";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import GoldMesh from "@/app/components/layout/GoldMesh";
import ContatoClient from "@/app/contato/ContatoClient";
import { SITE_CONFIG } from "@/app/config/site.config";

export const metadata = {
    title: "Contato e Acolhimento",
    description:
        "Fale com a equipe da Rede Salomão em Santa Catarina. Atendimento para familiares, gestores públicos (RAPS/SUAS) e parcerias. Endereços validados e WhatsApp (47) 98808-0041.",
    keywords: [
        "Contato Rede Salomão",
        "WhatsApp Rede Salomão",
        "Acolhimento Blumenau",
        "Acolhimento Chapecó",
        "Acolhimento Joinville",
        "Residencial Terapêutico",
        "Residência Inclusiva",
    ],
};

export default function ContatoPage() {
    return (
        <>
            <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Contato" }]} />

            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
                <GoldMesh />
                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <BrandLogo variant="emblem" forceTheme="dark" priority className="mb-6" />
                    <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        Canal de Acolhimento e Parcerias
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
                        Fale com a Rede Salomão
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Selecione seu perfil para agilizar o atendimento, ou acione diretamente nosso WhatsApp central{" "}
                        <strong className="text-brand-gold-light">{SITE_CONFIG.phoneDisplay}</strong>.
                    </p>
                </div>
            </section>

            <Suspense
                fallback={
                    <div className="py-24 text-center text-brand-ink/70 dark:text-brand-offwhite/80">
                        Carregando formulário de contato...
                    </div>
                }
            >
                <ContatoClient />
            </Suspense>
        </>
    );
}
