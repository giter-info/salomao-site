import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import ServiceSubnav from "@/app/components/layout/ServiceSubnav";
import MateriaisPageComponent from "@/app/components/rt/materiais/PageComponent";

export const metadata = {
    title: "Materiais e Legislação — RAPS e SUAS",
    description:
        "Acesse as principais portarias, leis e normativas federais sobre Serviços Residenciais Terapêuticos (SRT) e Residências Inclusivas (SRI): Portarias 106/2000 e 3.090/2011, Lei 10.216/2001, LBI e Resolução CNAS 109/2009.",
    keywords: [
        "Portaria 3090",
        "Portaria 106",
        "Lei 10216",
        "Lei Brasileira de Inclusão",
        "Resolução CNAS 109",
        "Materiais RAPS SUAS",
    ],
};

export default function MateriaisPage() {
    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Residencial Terapêutico (SRT)", href: "/residencial-terapeutico" },
                    { label: "Materiais e Normativas" },
                ]}
            />
            <ServiceSubnav serviceKey="SRT" />
            <MateriaisPageComponent />
        </>
    );
}
