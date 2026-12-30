export const SITE_CONFIG = {
    name: "Rede Salomão",
    url: "https://redesalomao.com.br",
    motto: "Juntos somos mais fortes!",
    slogan: "Respeitando o normal de cada um",
    description:
        "Acolhimento residencial humanizado em Saúde Mental (Serviço Residencial Terapêutico — SRT) e Inclusão Social para Pessoas com Deficiência (Residência Inclusiva — SRI) em Santa Catarina.",
    region: "Santa Catarina",
    email: "contato@redesalomao.com.br",
    phoneDisplay: "(47) 98808-0041",
    phoneRaw: "5547988080041",
    phoneIntl: "+5547988080041",
    hours: "Atendimento residencial 24 horas",
    legal: {
        // Preencha estes campos quando quiser exibir Razão Social e CNPJ da matriz no rodapé
        razaoSocial: "",
        cnpj: "",
        copyrightOwner: "Rede Salomão",
    },
    socials: [
        {
            id: "instagram-srt",
            label: "Instagram — Residencial Terapêutico (@residencial.salomao)",
            shortLabel: "Instagram SRT",
            href: "https://www.instagram.com/residencial.salomao/",
            icon: "instagram",
        },
        {
            id: "instagram-sri",
            label: "Instagram — Residência Inclusiva (@inclusiva.salomao)",
            shortLabel: "Instagram SRI",
            href: "https://www.instagram.com/inclusiva.salomao/",
            icon: "instagram",
        },
        {
            id: "facebook",
            label: "Facebook — Rede Salomão",
            shortLabel: "Facebook",
            href: "https://www.facebook.com/profile.php?id=61565632582956",
            icon: "facebook",
        },
    ],
    emergency: {
        title: "Em caso de urgência ou surto psiquiátrico agudo",
        summary:
            "O Residencial Terapêutico e a Residência Inclusiva acolhem pessoas clinicamente estáveis. Em situações de crise aguda, risco imediato ou emergência médica, acione primeiro a rede de urgência:",
        channels: [
            { name: "SAMU", number: "192", href: "tel:192", detail: "Urgência e emergência médica 24h" },
            { name: "CVV", number: "188", href: "tel:188", detail: "Apoio emocional gratuito 24h" },
            { name: "UPA / CAPS", number: "Rede SUS", href: null, detail: "Estabilização clínica antes da admissão residencial" },
        ],
    },
};
