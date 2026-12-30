export const FAQ_CATEGORIES = [
    { id: "all", label: "Todas as dúvidas" },
    { id: "geral", label: "Geral e Acolhimento" },
    { id: "srt", label: "Residencial Terapêutico (SRT)" },
    { id: "sri", label: "Residência Inclusiva (SRI)" },
];

export const FAQ_ITEMS = [
    // GERAL
    {
        id: "diferenca-srt-sri",
        category: "geral",
        featured: [],
        question: "Qual é a diferença entre Residencial Terapêutico (SRT) e Residência Inclusiva (SRI)?",
        answer: [
            "O Residencial Terapêutico (SRT) integra a Rede de Atenção Psicossocial (RAPS/SUS) e acolhe pessoas com transtornos mentais graves e persistentes, egressas de internações psiquiátricas ou sem suporte habitacional.",
            "Já a Residência Inclusiva (SRI) integra o Sistema Único de Assistência Social (SUAS) e acolhe jovens e adultos com deficiência (PcD), entre 18 e 59 anos, em situação de dependência, oferecendo moradia adaptada (NBR 9050) focada em autonomia e cidadania.",
        ],
    },
    {
        id: "como-iniciar-admissao",
        category: "geral",
        featured: ["srt", "sri"],
        question: "Como funciona o processo para conhecer uma unidade e iniciar o acolhimento?",
        answer: [
            "O processo começa com um primeiro contato pelo WhatsApp (47) 98808-0041 ou pela página de Contato. Nossa equipe escuta a demanda, explica a modalidade adequada e agenda uma visita técnica e presencial.",
            "Após avaliação multidisciplinar (clínica e social), elaboramos o Plano de Atendimento Singular (PAS) e o Projeto Terapêutico Singular (PTS) junto ao residente e à família ou rede encaminhadora.",
        ],
    },
    {
        id: "visitas-e-comunicacao-familias",
        category: "geral",
        featured: ["srt", "sri"],
        question: "As famílias podem visitar e acompanhar o dia a dia do residente?",
        answer: [
            "Sim. O fortalecimento de vínculos familiares é um pilar central da Rede Salomão. As visitas são incentivadas e organizadas de forma a respeitar o bem-estar da casa e de cada morador.",
            "Além disso, oferecemos acolhimento psicológico aos familiares e mantemos comunicação transparente e atualizações periódicas sobre a rotina, atividades e conquistas dos moradores.",
        ],
    },
    {
        id: "municipios-parcerias",
        category: "geral",
        featured: [],
        question: "A Rede Salomão atende encaminhamentos de municípios, CAPS, RAPS e SUAS?",
        answer: [
            "Sim. Atuamos em articulação com prefeituras, Secretarias de Saúde, Secretarias de Assistência Social, CAPS, CRAS e CREAS em Santa Catarina, em conformidade com as normativas federais (Portaria GM/MS nº 3.090/2011 e Resolução CNAS nº 109/2009).",
            "Gestores públicos podem acessar a página Para Municípios e RAPS/SUAS ou entrar em contato diretamente para solicitar apresentação institucional e documentação técnica.",
        ],
    },

    // SRT
    {
        id: "srt-o-que-e",
        category: "srt",
        featured: ["srt"],
        question: "O que é um Residencial Terapêutico (SRT)?",
        answer: [
            "Um Residencial Terapêutico é uma moradia assistida inserida na comunidade, projetada para acolher pessoas com transtornos mentais que não têm condições de morar sozinhas ou com familiares, ou que estão sem alternativa de moradia após a alta de hospitais psiquiátricos.",
            "Ele oferece um lar estruturado e seguro, com apoio de equipe multidisciplinar 24 horas, garantindo o acompanhamento necessário para viver com dignidade, recuperar autonomia e se reintegrar à sociedade.",
        ],
    },
    {
        id: "srt-clinica-psiquiatrica",
        category: "srt",
        featured: ["srt"],
        question: "O Residencial Terapêutico é uma clínica psiquiátrica?",
        answer: [
            "Não. Ao contrário de uma clínica ou hospital psiquiátrico, não há internações fechadas voltadas a tratamentos hospitalares intensivos.",
            "O Residencial Terapêutico oferece moradia contínua com cara de lar, suporte especializado e cuidado focado em reabilitação psicossocial e liberdade. Aqui, as pessoas são acolhidas para viver, não para ser hospitalizadas.",
        ],
    },
    {
        id: "srt-surto-psiquiatrico",
        category: "srt",
        featured: ["srt"],
        question: "Meu familiar está em surto psiquiátrico agora. Posso acionar o residencial?",
        answer: [
            "O Residencial Terapêutico acolhe pessoas clinicamente estáveis. Em caso de surto psiquiátrico agudo ou risco imediato, o familiar deve ser encaminhado primeiramente pelo SAMU (192) a um serviço de urgência (UPA, hospital ou CAPS) para estabilização clínica.",
            "Após a estabilização e alta médica, a equipe técnica pode avaliar o encaminhamento e a admissão no Serviço Residencial Terapêutico.",
        ],
    },
    {
        id: "srt-lar-idosos",
        category: "srt",
        featured: [],
        question: "O Residencial Terapêutico é um lar de idosos?",
        answer: [
            "Não. Embora possa acolher adultos de diferentes faixas etárias, o foco do Residencial Terapêutico é o cuidado em saúde mental para pessoas com transtornos mentais graves, promovendo autonomia, reabilitação psicossocial e qualidade de vida.",
            "Para o cuidado específico de pessoas idosas, a Rede Salomão está estruturando sua frente de Instituições de Longa Permanência para Idosos (ILPIs — Em breve).",
        ],
    },
    {
        id: "srt-comunidade-terapeutica",
        category: "srt",
        featured: [],
        question: "O Residencial Terapêutico é uma comunidade terapêutica para dependência química?",
        answer: [
            "Não. Diferente das comunidades terapêuticas voltadas especificamente ao tratamento de dependência de substâncias, o Residencial Terapêutico é uma moradia assistida em saúde mental voltada a pessoas com transtornos mentais persistentes, em articulação com a RAPS.",
        ],
    },

    // SRI
    {
        id: "sri-quem-pode-ser-acolhido",
        category: "sri",
        featured: ["sri"],
        question: "Quem pode ser acolhido na Residência Inclusiva (SRI)?",
        answer: [
            "A Residência Inclusiva destina-se a jovens e adultos com deficiência (PcD), de 18 a 59 anos, em situação de dependência, cujos vínculos familiares estejam fragilizados, rompidos ou sem condições de oferecer a retaguarda de cuidado necessária.",
            "O serviço atua alinhado à Lei Brasileira de Inclusão (Lei nº 13.146/2015) e à Tipificação Nacional dos Serviços Socioassistenciais (Resolução CNAS nº 109/2009).",
        ],
    },
    {
        id: "sri-acessibilidade-estrutura",
        category: "sri",
        featured: ["sri"],
        question: "A estrutura da Residência Inclusiva é acessível para pessoas com mobilidade reduzida?",
        answer: [
            "Sim. A unidade é planejada e adaptada seguindo rigorosamente a norma ABNT NBR 9050, com rampas, rotas livres de barreiras, barras de apoio, banheiros adaptados e dormitórios confortáveis para no máximo 2 ou 3 residentes.",
            "Cada residência acolhe até 10 moradores, preservando o clima de casa, a privacidade e o atendimento personalizado 24 horas.",
        ],
    },
    {
        id: "sri-protagonismo-autonomia",
        category: "sri",
        featured: ["sri"],
        question: "Como a Residência Inclusiva estimula a autonomia e a inclusão comunitária?",
        answer: [
            "Cada morador conta com um Plano de Atendimento Singular (PAS) construído de forma participativa, respeitando suas escolhas, rotina e potencialidades.",
            "Estimulamos o protagonismo nas decisões da casa, o desenvolvimento de habilidades para a vida diária e a participação ativa na comunidade, em articulação com serviços de Saúde (SUS), Educação, Cultura e Lazer.",
        ],
    },
];

export function getFeaturedFaq(serviceKey) {
    return FAQ_ITEMS.filter((item) => item.featured.includes(serviceKey));
}
