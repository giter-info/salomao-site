import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import ApresentacaoRiClient from "@/app/apresentacao-ri/ApresentacaoRiClient";

export const metadata = {
    title: "Proposta Técnica — Residência Inclusiva (SRI)",
    description:
        "Conheça a proposta técnica da Residência Inclusiva Salomão para Pessoas com Deficiência (PcD): objetivos, acessibilidade NBR 9050, equipe de referência e unidade em Blumenau.",
    keywords: [
        "Proposta Técnica Residência Inclusiva",
        "Residência Inclusiva Salomão",
        "Pessoas com Deficiência",
        "Acessibilidade NBR 9050",
        "Resolução CNAS 109",
        "LBI",
    ],
};

export default function ApresentacaoRiPage() {
    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Residência Inclusiva (SRI)", href: "/residencia-inclusiva" },
                    { label: "Proposta Técnica" },
                ]}
            />
            <ServiceSubnav serviceKey="SRI" />
            <ApresentacaoRiClient />
        </>
    );
}
