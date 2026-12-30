export const MAIN_NAV = [
    {
        id: "servicos",
        label: "Serviços",
        children: [
            {
                label: "Residencial Terapêutico (SRT)",
                description: "Moradia assistida 24h em saúde mental (RAPS/SUS)",
                href: "/residencial-terapeutico",
            },
            {
                label: "Residência Inclusiva (SRI)",
                description: "Acolhimento acessível para Pessoas com Deficiência (SUAS)",
                href: "/residencia-inclusiva",
            },
            {
                label: "ILPIs — Cuidado para Idosos",
                description: "Instituições de Longa Permanência para pessoas idosas",
                href: "/sobre#ilpis",
                badge: "Em breve",
            },
        ],
    },
    { id: "unidades", label: "Unidades", href: "/unidades" },
    { id: "sobre", label: "Sobre a Rede", href: "/sobre" },
    { id: "faq", label: "Dúvidas Frequentes", href: "/faq" },
    { id: "contato", label: "Contato", href: "/contato" },
];

export const SERVICE_SUBNAVS = {
    SRT: {
        label: "Residencial Terapêutico (SRT)",
        baseHref: "/residencial-terapeutico",
        items: [
            { label: "Visão Geral", href: "/residencial-terapeutico" },
            { label: "Proposta Técnica", href: "/apresentacao" },
            { label: "Transtornos Atendidos", href: "/residencial-terapeutico/doencas" },
            { label: "Unidades SRT", href: "/unidades?servico=SRT" },
            { label: "Materiais e Leis", href: "/residencial-terapeutico/materiais" },
            { label: "FAQ SRT", href: "/faq?categoria=srt" },
        ],
    },
    SRI: {
        label: "Residência Inclusiva (SRI)",
        baseHref: "/residencia-inclusiva",
        items: [
            { label: "Visão Geral", href: "/residencia-inclusiva" },
            { label: "Proposta Técnica", href: "/apresentacao-ri" },
            { label: "Unidades SRI", href: "/unidades?servico=SRI" },
            { label: "FAQ SRI", href: "/faq?categoria=sri" },
        ],
    },
};

export const FOOTER_LINKS = {
    servicos: [
        { label: "Residencial Terapêutico (SRT)", href: "/residencial-terapeutico" },
        { label: "Residência Inclusiva (SRI)", href: "/residencia-inclusiva" },
        { label: "Transtornos Atendidos", href: "/residencial-terapeutico/doencas" },
        { label: "Dúvidas Frequentes", href: "/faq" },
        { label: "Materiais e Normativas", href: "/residencial-terapeutico/materiais" },
    ],
    institucional: [
        { label: "Sobre a Rede", href: "/sobre" },
        { label: "Para Municípios e RAPS/SUAS", href: "/parcerias-publicas" },
        { label: "Marketing Salomão (Soluções B2B)", href: "/marketing-salomao" },
        { label: "Política de Privacidade (LGPD)", href: "/privacidade" },
    ],
};
