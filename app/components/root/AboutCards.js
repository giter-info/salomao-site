import Link from "next/link";
import {
    FaArrowRight,
    FaAward,
    FaBalanceScale,
    FaEye,
    FaHandHoldingHeart,
    FaHeart,
    FaHome,
    FaShieldAlt,
    FaStar,
    FaUsers,
} from "react-icons/fa";

const FRONTS = [
    {
        id: "srt",
        icon: FaHome,
        title: "Residenciais Terapêuticos (SRT)",
        badge: "Ativo · Blumenau, Chapecó e Joinville",
        href: "/residencial-terapeutico",
        text: "Ambientes residenciais terapêuticos estruturados, fundamentados no cuidado integral em saúde mental, no respeito à dignidade humana e na reabilitação psicossocial em articulação com a RAPS.",
    },
    {
        id: "sri",
        icon: FaHandHoldingHeart,
        title: "Residências Inclusivas (SRI)",
        badge: "Ativo em Blumenau · Em breve em Chapecó",
        href: "/residencia-inclusiva",
        text: "Unidades acessíveis (NBR 9050) voltadas a jovens e adultos com deficiência (PcD), estimulando autonomia, convivência comunitária, cidadania e participação social em conformidade com a LBI e o SUAS.",
    },
    {
        id: "ilpis",
        icon: FaUsers,
        title: "ILPIs — Cuidado para Idosos",
        badge: "Em breve",
        href: "/contato",
        text: "Em breve ofereceremos Instituições de Longa Permanência para Idosos (ILPIs) que asseguram um domicílio coletivo pautado na liberdade, na dignidade, no cuidado contínuo e na valorização da experiência de vida.",
    },
];

const PILLARS = [
    {
        title: "Nossa Missão",
        text: "Acolher de forma integral, segura e humanizada pessoas com transtornos mentais ou deficiência em situação de vulnerabilidade, restabelecendo cidadania, dignidade e autonomia cotidiana.",
        icon: FaHeart,
    },
    {
        title: "Nossa Visão",
        text: "Ser a rede de referência em acolhimento residencial terapêutico e inclusão social em Santa Catarina, unindo afeto, ética, transparência com famílias e excelência técnica junto à rede pública.",
        icon: FaEye,
    },
    {
        title: "Nossos Valores",
        text: "Empatia profunda, ética inabalável, respeito absoluto à singularidade de cada pessoa (\"Respeitando o normal de cada um\"), proteção de direitos e inclusão ativa na comunidade.",
        icon: FaAward,
    },
];

const HIGHLIGHTS = [
    {
        title: "Cuidado Centrado na Pessoa",
        desc: "Atenção singular voltada à história, aos vínculos e às potencialidades de cada residente.",
        icon: FaUsers,
    },
    {
        title: "Equipe Interdisciplinar",
        desc: "Psicologia, serviço social, coordenação técnica, cuidadores 24h e terapias integrativas.",
        icon: FaStar,
    },
    {
        title: "Governança e Base Legal",
        desc: "Conformidade rigorosa com Portaria GM/MS 3.090/2011, Resolução CNAS 109/2009, LBI e NBR 9050.",
        icon: FaShieldAlt,
    },
];

export default function AboutCards() {
    return (
        <div className="flex flex-col">
            {/* Frentes de Atuação (inclui âncora #ilpis) */}
            <section id="about-content" className="bg-brand-offwhite dark:bg-brand-green-dark py-20 sm:py-24 scroll-mt-20">
                <div className="container px-4 mx-auto max-w-6xl">
                    <div className="text-center max-w-4xl mx-auto mb-16">
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite leading-tight">
                            &ldquo;Somos uma rede comprometida com o{" "}
                            <span className="text-brand-gold-text dark:text-brand-gold-light">bem-estar</span>, a{" "}
                            <span className="text-brand-gold-text dark:text-brand-gold-light">inclusão</span> e a construção de vínculos humanos sólidos.&rdquo;
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {FRONTS.map((card) => {
                            const Icon = card.icon;
                            return (
                                <article
                                    key={card.id}
                                    id={card.id}
                                    className="surface-card p-8 flex flex-col scroll-mt-28"
                                >
                                    <div className="flex items-start justify-between gap-3 mb-6">
                                        <span className="w-14 h-14 rounded-2xl bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light flex items-center justify-center shrink-0">
                                            <Icon aria-hidden="true" size={24} />
                                        </span>
                                        <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-offwhite dark:bg-brand-green-dark text-brand-green dark:text-brand-gold-light border border-brand-divider dark:border-brand-gold/25">
                                            {card.badge}
                                        </span>
                                    </div>
                                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-green dark:text-brand-offwhite mb-3">
                                        {card.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed mb-6 flex-grow">
                                        {card.text}
                                    </p>
                                    <Link
                                        href={card.href}
                                        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green dark:text-brand-gold-light hover:underline mt-auto"
                                    >
                                        <span>{card.id === "ilpis" ? "Demonstrar interesse / contato" : "Conhecer detalhes"}</span>
                                        <FaArrowRight aria-hidden="true" size={12} />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Missão, Visão e Valores */}
            <section className="bg-white dark:bg-brand-green/60 py-20 border-y border-brand-divider dark:border-brand-gold/20">
                <div className="container px-4 mx-auto max-w-6xl">
                    <div className="text-center mb-14">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                            Propósito Institucional
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mt-2">
                            Nossa Essência
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {PILLARS.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <div
                                    key={pillar.title}
                                    className="rounded-3xl bg-brand-offwhite dark:bg-brand-green-dark border border-brand-divider dark:border-brand-gold/25 p-8"
                                >
                                    <span className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light">
                                        <Icon aria-hidden="true" size={22} />
                                    </span>
                                    <h3 className="font-serif text-xl font-bold text-brand-green dark:text-brand-offwhite mb-3">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                                        {pillar.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Governança e Base Normativa */}
            <section className="bg-brand-green text-brand-offwhite py-20">
                <div className="container px-4 mx-auto max-w-6xl space-y-12">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                            <FaBalanceScale aria-hidden="true" /> Governança e Qualidade Técnica
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mt-3 mb-4">
                            Por que confiar na Rede Salomão?
                        </h2>
                        <p className="text-brand-offwhite/85 text-base sm:text-lg">
                            Pilares éticos e regulatórios que sustentam cada unidade em Santa Catarina.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {HIGHLIGHTS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.title} className="glass-card p-8 text-center flex flex-col items-center">
                                    <span className="w-16 h-16 rounded-2xl bg-brand-gold/15 text-brand-gold-light flex items-center justify-center mb-5">
                                        <Icon aria-hidden="true" size={28} />
                                    </span>
                                    <h3 className="font-serif text-xl font-bold text-white mb-3">{item.title}</h3>
                                    <p className="text-brand-offwhite/80 text-sm sm:text-base leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 pt-2">
                        <Link href="/unidades" className="btn-primary text-sm">
                            <span>Conhecer nossas unidades</span>
                            <FaArrowRight aria-hidden="true" size={13} />
                        </Link>
                        <Link href="/parcerias-publicas" className="btn-outline-dark text-sm">
                            <span>Portal para Municípios e RAPS/SUAS</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
