import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import ApresentacaoClient from "@/app/apresentacao/ApresentacaoClient";

export const metadata = {
    title: "Proposta Técnica — Residencial Terapêutico (SRT)",
    description:
        "Conheça a proposta técnica do Residencial Terapêutico Salomão: eixos de cuidado, plano de reabilitação psicossocial de 12 meses, base normativa e unidades ativas em SC.",
    keywords: [
        "Proposta Técnica Residencial Terapêutico",
        "Eixos de Cuidado SRT",
        "Plano de Reabilitação Psicossocial",
        "Portaria 3090",
        "RAPS",
        "Rede Salomão",
    ],
};

export default function ApresentacaoPage() {
    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Residencial Terapêutico (SRT)", href: "/residencial-terapeutico" },
                    { label: "Proposta Técnica" },
                ]}
            />
            <ServiceSubnav serviceKey="SRT" />
            <ApresentacaoClient />
        </>
    );
}
