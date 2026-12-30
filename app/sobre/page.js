import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import AboutHeroSection from "@/app/components/root/AboutHeroSection";
import AboutCards from "@/app/components/root/AboutCards";

export const metadata = {
    title: "Sobre a Rede",
    description:
        "Conheça a história, missão, valores, governança e base normativa da Rede Salomão no cuidado em Saúde Mental (SRT) e Inclusão Social (SRI) em Santa Catarina.",
    keywords: [
        "Sobre a Rede Salomão",
        "Missão Visão Valores",
        "Saúde Mental Santa Catarina",
        "Residencial Terapêutico",
        "Residência Inclusiva",
        "ILPIs",
        "RAPS",
        "SUAS",
    ],
};

export default function SobrePage() {
    return (
        <>
            <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Sobre a Rede" }]} />
            <AboutHeroSection />
            <AboutCards />
        </>
    );
}
