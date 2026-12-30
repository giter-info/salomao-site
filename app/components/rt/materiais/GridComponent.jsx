import { FaExternalLinkAlt, FaFileAlt } from "react-icons/fa";

const NORMATIVAS = [
    {
        scope: "SRT · Saúde Mental",
        title: "Portaria GM/MS nº 106, de 11 de fevereiro de 2000",
        description:
            "Institui os Serviços Residenciais Terapêuticos (SRT) no âmbito do SUS e estabelece as diretrizes fundamentais de funcionamento e acolhimento comunitário.",
        link: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2000/prt0106_11_02_2000.html",
    },
    {
        scope: "SRT · Saúde Mental",
        title: "Portaria GM/MS nº 3.090, de 23 de dezembro de 2011",
        description:
            "Altera a Portaria nº 106/2000 e dispõe, no âmbito da Rede de Atenção Psicossocial (RAPS), sobre estrutura, modalidades e custeio dos Serviços Residenciais Terapêuticos.",
        link: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2011/prt3090_23_12_2011_rep.html",
    },
    {
        scope: "SRT · Reforma Psiquiátrica",
        title: "Lei Federal nº 10.216, de 6 de abril de 2001",
        description:
            "Dispõe sobre a proteção e os direitos das pessoas com transtornos mentais e redireciona o modelo assistencial em saúde mental no Brasil.",
        link: "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10216.htm",
    },
    {
        scope: "SRI · Pessoa com Deficiência",
        title: "Lei Federal nº 13.146/2015 — Lei Brasileira de Inclusão (LBI)",
        description:
            "Institui o Estatuto da Pessoa com Deficiência, destinado a assegurar e promover, em condições de igualdade, o exercício dos direitos e liberdades fundamentais das Pessoas com Deficiência (PcD).",
        link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm",
    },
    {
        scope: "SRI · Assistência Social (SUAS)",
        title: "Resolução CNAS nº 109, de 11 de novembro de 2009",
        description:
            "Aprova a Tipificação Nacional de Serviços Socioassistenciais, incluindo o Serviço de Acolhimento Institucional em Residência Inclusiva na Proteção Social Especial de Alta Complexidade.",
        link: "https://www.mds.gov.br/webarquivos/publicacao/assistencia_social/Normativas/tipificacao.pdf",
    },
];

export default function MateriaisGridComponent() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NORMATIVAS.map((card) => (
                <article key={card.title} className="surface-card p-7 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                            <span className="p-3 rounded-2xl bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light">
                                <FaFileAlt aria-hidden="true" size={20} />
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-offwhite dark:bg-brand-green-dark text-brand-green dark:text-brand-gold-light border border-brand-divider dark:border-brand-gold/25">
                                {card.scope}
                            </span>
                        </div>
                        <h2 className="font-serif text-xl font-bold text-brand-green dark:text-brand-gold-light mb-3 leading-snug">
                            {card.title}
                        </h2>
                        <p className="text-brand-ink/80 dark:text-brand-offwhite/80 text-sm sm:text-base leading-relaxed mb-6">
                            {card.description}
                        </p>
                    </div>
                    <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-xs sm:text-sm w-full"
                    >
                        <span>Consultar documento oficial</span>
                        <FaExternalLinkAlt aria-hidden="true" size={12} />
                    </a>
                </article>
            ))}
        </div>
    );
}
