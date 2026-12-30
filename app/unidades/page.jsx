import { Suspense } from "react";
import BrandLogo from "@/app/components/layout/BrandLogo";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import GoldMesh from "@/app/components/layout/GoldMesh";
import JsonLd from "@/app/components/layout/JsonLd";
import UnidadesClient from "@/app/unidades/UnidadesClient";
import { ACTIVE_UNITS } from "@/app/config/units.config";
import { localBusinessSchema } from "@/app/config/seo.config";

export const metadata = {
    title: "Unidades em Santa Catarina",
    description:
        "Conheça todas as unidades ativas e em expansão da Rede Salomão em Blumenau, Chapecó, Joinville, Gaspar e Xanxerê (SC). Endereços validados, fotos e Google Maps.",
    keywords: [
        "Unidades Rede Salomão",
        "Residencial Terapêutico Blumenau",
        "Residencial Terapêutico Chapecó",
        "Residencial Terapêutico Joinville",
        "Residência Inclusiva Blumenau",
        "Unidades Saúde Mental SC",
    ],
};

export default function UnidadesPage() {
    const schemas = ACTIVE_UNITS.map((unit) => localBusinessSchema(unit, "/unidades"));

    return (
        <>
            {schemas.map((schema, idx) => (
                <JsonLd key={idx} data={schema} />
            ))}
            <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Unidades" }]} />

            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
                <GoldMesh />
                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <BrandLogo variant="emblem" forceTheme="dark" priority className="mb-6" />
                    <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        Cobertura em Santa Catarina
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
                        Nossas Unidades
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Consulte endereços validados, credenciais regulatórias, links do Google Maps e galerias de estrutura das nossas unidades ativas e em expansão.
                    </p>
                </div>
            </section>

            <Suspense
                fallback={
                    <div className="py-24 text-center text-brand-ink/70 dark:text-brand-offwhite/80">
                        Carregando unidades...
                    </div>
                }
            >
                <UnidadesClient />
            </Suspense>
        </>
    );
}
