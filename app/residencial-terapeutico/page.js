import ServicePageTemplate from "@/app/components/shared/ServicePageTemplate";

export const metadata = {
    title: "Residencial Terapêutico (SRT)",
    description:
        "Moradia assistida 24h em saúde mental para pessoas com transtornos mentais egressas de internações psiquiátricas. Unidades ativas em Blumenau, Chapecó e Joinville (SC).",
    keywords: [
        "Residencial Terapêutico",
        "SRT Santa Catarina",
        "Saúde Mental",
        "Moradia Assistida",
        "Reabilitação Psicossocial",
        "Portaria 3090",
        "RAPS",
        "Blumenau",
        "Chapecó",
        "Joinville",
    ],
};

export default function ResidencialTerapeuticoPage() {
    return <ServicePageTemplate serviceKey="SRT" />;
}
