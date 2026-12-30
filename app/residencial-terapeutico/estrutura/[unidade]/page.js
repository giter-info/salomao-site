import { notFound } from "next/navigation";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import JsonLd from "@/app/components/layout/JsonLd";
import EstruturaPageComponent, { EstruturaContent } from "@/app/components/rt/estrutura/PageComponent";
import EstruturaGridComponent from "@/app/components/rt/estrutura/EstruturaGridComponent";
import { getActiveUnitsByService, getUnitByServiceAndId } from "@/app/config/units.config";
import { localBusinessSchema } from "@/app/config/seo.config";

export function generateStaticParams() {
    return getActiveUnitsByService("SRT").map((unit) => ({ unidade: unit.id }));
}

export async function generateMetadata({ params }) {
    const { unidade: unidadeId } = await params;
    const unit = getUnitByServiceAndId("SRT", unidadeId);

    if (!unit) {
        return { title: "Estrutura — Residencial Terapêutico (SRT)" };
    }

    return {
        title: `Estrutura — ${unit.name}`,
        description: `${unit.summary} Endereço: ${unit.fullAddress}.`,
        keywords: [unit.name, unit.city, "Residencial Terapêutico", "Estrutura", "Rede Salomão"],
    };
}

export default async function UnidadeEstruturaRtPage({ params }) {
    const { unidade: unidadeId } = await params;
    const unit = getUnitByServiceAndId("SRT", unidadeId);

    if (!unit) {
        notFound();
    }

    return (
        <>
            <JsonLd data={localBusinessSchema(unit, unit.structurePath)} />
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Residencial Terapêutico (SRT)", href: "/residencial-terapeutico" },
                    { label: "Unidades", href: "/unidades?servico=SRT" },
                    { label: unit.name },
                ]}
            />
            <ServiceSubnav serviceKey="SRT" />
            <EstruturaPageComponent unit={unit} />
            <EstruturaContent>
                <EstruturaGridComponent images={unit.gallery} unit={unit} />
            </EstruturaContent>
        </>
    );
}
