import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import MarketingClient from "@/app/marketing-salomao/MarketingClient";

export const metadata = {
    title: "Marketing Salomão — Soluções Corporativas B2B",
    description:
        "Frente de marketing corporativo B2B do ecossistema Salomão: estratégia, autoridade de marca, performance e expansão de mercado em Santa Catarina.",
    keywords: [
        "Marketing Salomão",
        "Marketing Corporativo",
        "Marketing B2B",
        "Posicionamento de Marca",
        "Santa Catarina",
    ],
};

export default function MarketingSalomaoPage() {
    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Ecossistema Corporativo" },
                    { label: "Marketing Salomão" },
                ]}
            />
            <MarketingClient />
        </>
    );
}
