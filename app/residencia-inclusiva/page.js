import ServicePageTemplate from "@/app/components/shared/ServicePageTemplate";

export const metadata = {
    title: "Residência Inclusiva (SRI) para Pessoas com Deficiência",
    description:
        "Serviço de acolhimento institucional acessível (NBR 9050) para jovens e adultos com deficiência (PcD) em Santa Catarina, conforme LBI e Resolução CNAS 109/2009.",
    keywords: [
        "Residência Inclusiva",
        "Pessoas com Deficiência",
        "PcD",
        "Inclusão Social Blumenau",
        "SUAS",
        "LBI",
        "NBR 9050",
        "Rede Salomão",
    ],
};

export default function ResidenciaInclusivaPage() {
    return <ServicePageTemplate serviceKey="SRI" />;
}
