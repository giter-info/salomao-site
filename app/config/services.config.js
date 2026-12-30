export const ADMISSION_STEPS = [
    {
        step: "01",
        title: "Primeiro Contato e Escuta",
        description:
            "Acolhemos familiares, responsáveis ou equipes técnicas (CAPS/SUAS) pelo WhatsApp ou formulário, tirando dúvidas iniciais com sigilo e empatia.",
    },
    {
        step: "02",
        title: "Avaliação Técnica e Visita",
        description:
            "Nossa equipe interdisciplinar analisa o histórico clínico/social e agenda a visita à unidade para apresentar a casa e a rotina.",
    },
    {
        step: "03",
        title: "Plano Terapêutico Singular",
        description:
            "Construímos o Plano de Atendimento (PAS) e o Projeto Terapêutico Singular (PTS) respeitando a história, os desejos e o ritmo do residente.",
    },
    {
        step: "04",
        title: "Acolhimento e Acompanhamento Contínuo",
        description:
            "Início da moradia assistida 24h com suporte multidisciplinar, integração comunitária e comunicação transparente com a família e a rede pública.",
    },
];

export const DAILY_ROUTINE = [
    {
        period: "Manhã",
        time: "07h30 — 12h00",
        title: "Despertar tranquilo e cuidados cotidianos",
        activities: [
            "Café da manhã compartilhado em ambiente de lar",
            "Organização pessoal e incentivo à autonomia nas rotinas da casa",
            "Acompanhamento de saúde, medicação assistida e consultas na rede (UBS/CAPS)",
            "Oficinas leves de estimulação cognitiva e autocuidado",
        ],
    },
    {
        period: "Tarde",
        time: "12h00 — 18h00",
        title: "Terapias integrativas e convivência comunitária",
        activities: [
            "Almoço balanceado preparado na própria residência",
            "Sessões de arteterapia, musicoterapia e atividades expressivas",
            "Assembleias semanais de moradores (autogestão e escuta ativa)",
            "Passeios terapêuticos, lazer comunitário e visitas familiares agendadas",
        ],
    },
    {
        period: "Noite",
        time: "18h00 — 07h30",
        title: "Jantar acolhedor e descanso com suporte 24h",
        activities: [
            "Jantar em clima familiar e roda de conversa sobre o dia",
            "Momentos de relaxamento, leitura, música ou filmes",
            "Cuidadores em plantão noturno garantindo segurança, conforto e sono tranquilo",
            "Atualizações periódicas às famílias sobre a rotina e conquistas da semana",
        ],
    },
];

export const MODEL_DIFFERENTIALS = [
    {
        icon: "home",
        title: "Rotina com cara de lar",
        description:
            "Casas inseridas na comunidade, sem estética hospitalar ou asilar, preservando a privacidade e o pertencimento.",
    },
    {
        icon: "users",
        title: "Autogestão e Assembleias",
        description:
            "Moradores participam das decisões da casa e do próprio plano de cuidados, fortalecendo protagonismo e cidadania.",
    },
    {
        icon: "palette",
        title: "Terapias Integrativas",
        description:
            "Arteterapia, musicoterapia, oficinas culturais e saídas comunitárias integradas ao cotidiano terapêutico.",
    },
    {
        icon: "heart",
        title: "Apoio Psicológico às Famílias",
        description:
            "Escuta qualificada e orientação contínua aos familiares para reconstrução e fortalecimento de vínculos.",
    },
    {
        icon: "camera",
        title: "Transparência no Dia a Dia",
        description:
            "Acompanhamento próximo com atualizações da rotina, fotos e vídeos compartilhados de forma responsável com os familiares.",
    },
    {
        icon: "shield",
        title: "Articulação RAPS e SUAS",
        description:
            "Trabalho integrado a CAPS, UBS, CRAS, CREAS e secretarias municipais, em conformidade normativa federal.",
    },
];

export const SERVICES_CONFIG = {
    SRT: {
        key: "SRT",
        slug: "residencial-terapeutico",
        eyebrow: "Saúde Mental — RAPS / SUS",
        name: "Residencial Terapêutico (SRT)",
        shortName: "SRT",
        h1: "Residencial Terapêutico: acolhimento digno em saúde mental",
        subtitle:
            "Moradia assistida 24 horas criada para oferecer um ambiente seguro, humano e estruturado a pacientes com transtornos mentais egressos de internações psiquiátricas ou sem suporte habitacional.",
        heroBg: "/bg-rt.webp",
        ctaPrimary: "Falar com o Acolhimento SRT",
        ctaSecondary: "Ver Proposta Técnica",
        secondaryHref: "/apresentacao",
        whatsappMsg: "Olá! Gostaria de falar com a equipe sobre o Residencial Terapêutico (SRT).",
        whoIsItForTitle: "Para quem é o Residencial Terapêutico?",
        whoIsItForIntro:
            "O Serviço Residencial Terapêutico (SRT) é uma moradia inserida na comunidade — não uma clínica de internação nem um hospital. Foi criado para pessoas clinicamente estáveis que precisam de suporte diário contínuo.",
        whoIsItForItems: [
            "Pessoas com transtornos mentais graves e persistentes (como esquizofrenia, transtorno afetivo bipolar e transtornos psicóticos) egressas de internações psiquiátricas.",
            "Pessoas em processo de desinstitucionalização provenientes de hospitais psiquiátricos ou Hospitais de Custódia e Tratamento Psiquiátrico.",
            "Pessoas acompanhadas pela Rede de Atenção Psicossocial (CAPS) cujas famílias não conseguem sustentar sozinhas a rotina de cuidados 24h.",
            "Municípios e secretarias de saúde que buscam vagas qualificadas em conformidade com a Portaria GM/MS nº 3.090/2011.",
        ],
        differentials: [
            "Acolhimento humanizado 24 horas com rotina de lar",
            "Serviços de psicologia e acolhimento aos familiares",
            "Articulação contínua com CAPS e Rede de Atenção Psicossocial (RAPS)",
            "Arteterapia e Musicoterapia integradas ao PTS",
            "Autogestão, assembleias de moradores e reinserção comunitária",
            "Atualização transparente da rotina para os familiares",
        ],
        team: [
            { role: "Coordenação Técnica", detail: "Gestão assistencial, articulação RAPS e supervisão diária." },
            { role: "Psicologia", detail: "Acompanhamento individual, grupal e apoio psicológico às famílias." },
            { role: "Serviço Social", detail: "Garantia de direitos, documentação civil, benefícios e vínculos." },
            { role: "Cuidadores em Saúde (24h)", detail: "Apoio contínuo no cotidiano, autocuidado e rotina da casa." },
            { role: "Musicoterapeuta e Oficineiros", detail: "Atividades expressivas, arteterapia e convivência cultural." },
            { role: "Nutrição / Cozinha", detail: "Alimentação balanceada preparada diariamente no próprio lar." },
        ],
        normativeBasis: [
            {
                code: "Lei nº 10.216/2001",
                title: "Reforma Psiquiátrica",
                description: "Dispõe sobre a proteção e os direitos das pessoas com transtornos mentais e redireciona o modelo assistencial.",
            },
            {
                code: "Portaria GM/MS nº 106/2000",
                title: "Criação dos SRTs",
                description: "Institui os Serviços Residenciais Terapêuticos no âmbito do SUS como estratégia central de desospitalização.",
            },
            {
                code: "Portaria GM/MS nº 3.090/2011",
                title: "Estrutura e Custeio na RAPS",
                description: "Estabelece diretrizes de funcionamento, estrutura residencial e financiamento no âmbito da RAPS.",
            },
        ],
        extraLinks: [
            { label: "Ver Transtornos Atendidos", href: "/residencial-terapeutico/doencas" },
            { label: "Ver Proposta Técnica (SRT)", href: "/apresentacao" },
            { label: "Materiais e Portarias", href: "/residencial-terapeutico/materiais" },
        ],
    },
    SRI: {
        key: "SRI",
        slug: "residencia-inclusiva",
        eyebrow: "Assistência Social — SUAS / LBI",
        name: "Residência Inclusiva (SRI)",
        shortName: "SRI",
        h1: "Residência Inclusiva para Pessoas com Deficiência (PcD)",
        subtitle:
            "Espaço de acolhimento institucional 24 horas, acessível e inserido na comunidade, voltado a jovens e adultos com deficiência (PcD) para promover autonomia, cidadania, qualidade de vida e fortalecimento de vínculos.",
        heroBg: "/bg-ri.webp",
        ctaPrimary: "Falar com o Acolhimento SRI",
        ctaSecondary: "Ver Proposta Técnica",
        secondaryHref: "/apresentacao-ri",
        whatsappMsg: "Olá! Gostaria de falar com a equipe sobre a Residência Inclusiva (SRI).",
        whoIsItForTitle: "Para quem é a Residência Inclusiva?",
        whoIsItForIntro:
            "A Residência Inclusiva é um serviço de Proteção Social Especial de Alta Complexidade do SUAS, planejado como casa acessível e integrada ao bairro — nunca como instituição asilar.",
        whoIsItForItems: [
            "Jovens e adultos com deficiência (18 a 59 anos) em situação de dependência que não disponham de condições de autossustentabilidade ou retaguarda familiar.",
            "Pessoas com deficiência (PcD) encaminhadas pela rede SUAS (CREAS, Secretarias de Assistência Social) ou por demanda familiar.",
            "Moradores que necessitam de ambiente adaptado à acessibilidade (NBR 9050), apoio nas atividades da vida diária e articulação com Saúde (SUS) e Educação.",
            "Municípios que buscam parceria qualificada em conformidade com a Tipificação Nacional dos Serviços Socioassistenciais.",
        ],
        differentials: [
            "Casa adaptada com acessibilidade total (rampas, barras e rotas livres — NBR 9050)",
            "Capacidade reduzida (máximo de 10 residentes por unidade) e quartos de 2 a 3 pessoas",
            "Plano de Atendimento Singular (PAS) e protagonismo nas decisões da casa",
            "Equipe multiprofissional fixa por turno fortalecendo vínculo e segurança",
            "Articulação intersetorial com SUS, CAPS, Educação, Cultura e Lazer comunitário",
            "Fortalecimento contínuo dos vínculos familiares e comunitários",
        ],
        team: [
            { role: "Coordenação", detail: "Gestão técnica, administrativa e articulação com a rede SUAS." },
            { role: "Assistente Social", detail: "Garantia de direitos, BPC/benefícios, família e rede socioassistencial." },
            { role: "Psicólogo(a)", detail: "Acolhimento emocional, autonomia, convivência e apoio às famílias." },
            { role: "Cuidadores (Escala 24h)", detail: "Apoio direto nas atividades de vida diária, higiene, mobilidade e lazer." },
            { role: "Auxiliares de Apoio", detail: "Manutenção do lar, alimentação saudável e organização doméstica." },
        ],
        normativeBasis: [
            {
                code: "Lei nº 13.146/2015 (LBI)",
                title: "Estatuto da Pessoa com Deficiência",
                description: "Assegura condições de igualdade, exercício de direitos, liberdades fundamentais e inclusão social das Pessoas com Deficiência.",
            },
            {
                code: "Resolução CNAS nº 109/2009",
                title: "Tipificação Nacional do SUAS",
                description: "Tipifica o Serviço de Acolhimento Institucional em Residência Inclusiva na Proteção Social Especial de Alta Complexidade.",
            },
            {
                code: "ABNT NBR 9050",
                title: "Acessibilidade Arquitetônica",
                description: "Garante rotas acessíveis, rampas, banheiros adaptados e mobiliário seguro para a autonomia dos residentes.",
            },
        ],
        extraLinks: [
            { label: "Ver Proposta Técnica (SRI)", href: "/apresentacao-ri" },
            { label: "Para Municípios e SUAS", href: "/parcerias-publicas" },
        ],
    },
    ILPI: {
        key: "ILPI",
        name: "ILPIs — Cuidado para Idosos",
        badge: "Em breve",
        summary:
            "Em breve ofereceremos Instituições de Longa Permanência para Idosos (ILPIs) pautadas na liberdade, dignidade, cidadania e cuidado contínuo humanizado.",
        href: "/sobre#ilpis",
    },
};
