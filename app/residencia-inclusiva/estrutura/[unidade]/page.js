import { notFound } from "next/navigation";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import JsonLd from "@/app/components/layout/JsonLd";
import EstruturaPageComponent, { EstruturaContent } from "@/app/components/rt/estrutura/PageComponent";
import EstruturaGridComponent from "@/app/components/rt/estrutura/EstruturaGridComponent";
import { getActiveUnitsByService, getUnitByServiceAndId } from "@/app/config/units.config";
import { localBusinessSchema } from "@/app/config/seo.config";

export function generateStaticParams() {
    return getActiveUnitsByService("SRI").map((unit) => ({ unidade: unit.id }));
}

export async function generateMetadata({ params }) {
    const { unidade: unidadeId } = await params;
    const unit = getUnitByServiceAndId("SRI", unidadeId);

    if (!unit) {
        return { title: "Estrutura — Residência Inclusiva (SRI)" };
    }

    return {
        title: `Estrutura — ${unit.name}`,
        description: `${unit.summary} Endereço: ${unit.fullAddress}.`,
        keywords: [unit.name, unit.city, "Residência Inclusiva", "Acessibilidade NBR 9050", "Rede Salomão"],
    };
}

export default async function UnidadeEstruturaRiPage({ params }) {
    const { unidade: unidadeId } = await params;
    const unit = getUnitByServiceAndId("SRI", unidadeId);

    if (!unit) {
        notFound();
    }

    return (
        <>
            <JsonLd data={localBusinessSchema(unit, unit.structurePath)} />
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Residência Inclusiva (SRI)", href: "/residencia-inclusiva" },
                    { label: "Unidades", href: "/unidades?servico=SRI" },
                    { label: unit.name },
                ]}
            />
            <ServiceSubnav serviceKey="SRI" />
            <EstruturaPageComponent unit={unit} />
            <EstruturaContent>
                <EstruturaGridComponent images={unit.gallery} unit={unit} />
            </EstruturaContent>
        </>
    );
}
