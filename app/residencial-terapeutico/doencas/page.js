import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import DoencasPageComponent from "@/app/components/rt/doencas/PageComponent";

export const metadata = {
    title: "Transtornos Atendidos — Residencial Terapêutico (SRT)",
    description:
        "Conheça os principais transtornos psicóticos e de humor acolhidos pelo Residencial Terapêutico Salomão: esquizofrenia, transtorno afetivo bipolar, transtorno esquizoafetivo e outros.",
    keywords: [
        "Transtornos Atendidos",
        "Transtornos Psicóticos",
        "Esquizofrenia",
        "Transtorno Afetivo Bipolar",
        "Depressão Grave com Sintomas Psicóticos",
        "Residencial Terapêutico",
    ],
};

export default function DoencasPage() {
    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Residencial Terapêutico (SRT)", href: "/residencial-terapeutico" },
                    { label: "Transtornos Atendidos" },
                ]}
            />
            <ServiceSubnav serviceKey="SRT" />
            <DoencasPageComponent />
        </>
    );
}
