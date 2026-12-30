"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaSearch, FaTimes } from "react-icons/fa";

const CATEGORIES = [
    { id: "all", name: "Todos" },
    { id: "schiz", name: "Esquizofrenia" },
    { id: "psych", name: "Transtornos Psicóticos" },
    { id: "mood", name: "Humor & Depressão" },
];

const CARDS_DATA = [
    {
        id: "f20",
        category: "schiz",
        title: "Esquizofrenia (CID F20)",
        paragraphs: [
            "Os sintomas característicos da esquizofrenia envolvem uma gama de disfunções cognitivas, comportamentais e emocionais. O diagnóstico envolve o reconhecimento de um conjunto de sinais e sintomas associados a prejuízo no funcionamento cotidiano ou social. Pelo menos dois desses sintomas costumam estar presentes: delírios, alucinações, discurso desorganizado ou comportamento grosseiramente desorganizado ou catatônico.",
            "Os indivíduos podem manifestar crenças incomuns, experiências perceptivas raras ou retraimento progressivo em relação a rotinas anteriores. Oscilações de humor, ansiedade, alterações do padrão de sono e dificuldades de atenção ou memória também podem ocorrer.",
            "Com acompanhamento multiprofissional contínuo, medicação assistida e um ambiente residencial acolhedor, é possível promover estabilidade clínica, dignidade e maior autonomia na rotina diária.",
        ],
    },
    {
        id: "f22",
        category: "psych",
        title: "Transtornos delirantes persistentes (CID F22)",
        paragraphs: [
            "A característica essencial do transtorno delirante é a presença de um ou mais delírios que persistem por pelo menos um mês, sem preencher critérios diagnósticos para esquizofrenia.",
            "Embora o funcionamento cotidiano fora do foco delirante possa parecer preservado, o sofrimento emocional e os impactos relacionais exigem acompanhamento especializado e escuta terapêutica constante.",
        ],
    },
    {
        id: "f23",
        category: "psych",
        title: "Transtornos psicóticos agudos e transitórios (CID F23)",
        paragraphs: [
            "Caracteriza-se pelo aparecimento súbito de sintomas psicóticos como delírios, alucinações ou discurso desorganizado, geralmente acompanhados de intensa turbulência emocional.",
            "Na fase aguda, exige atenção de urgência (SAMU 192 / UPA / CAPS) para estabilização clínica; após estabilização, o suporte psicossocial estruturado auxilia na retomada segura da rotina.",
        ],
    },
    {
        id: "f31",
        category: "mood",
        title: "Transtorno Afetivo Bipolar (CID F31)",
        paragraphs: [
            "Caracteriza-se por episódios recorrentes de alteração de humor, alternando períodos depressivos e episódios de mania ou hipomania, que provocam impacto significativo na vida social, familiar e funcional.",
            "Em quadros graves, episódios maníacos ou depressivos podem cursar com sintomas psicóticos (delírios ou alucinações). A adesão ao tratamento contínuo e o suporte cotidiano são determinantes para a estabilidade.",
        ],
    },
    {
        id: "f25",
        category: "schiz",
        title: "Transtornos esquizoafetivos (CID F25)",
        paragraphs: [
            "Envolve a coexistência de sintomas psicóticos (como delírios ou alucinações) e episódios expressivos de alteração do humor (depressivo ou maníaco) ao longo do curso clínico.",
            "O acompanhamento individualizado no Residencial Terapêutico apoia o autocuidado, a adesão medicamentosa e a reconstrução de vínculos comunitários.",
        ],
    },
    {
        id: "f32-3",
        category: "mood",
        title: "Episódio depressivo grave com sintomas psicóticos (CID F32.3)",
        paragraphs: [
            "Apresentação clínica em que um quadro depressivo grave é acompanhado por delírios e/ou alucinações, frequentemente ligados a sentimentos intensos de culpa, ruína ou desesperança.",
            "Exige acompanhamento psiquiátrico e suporte multiprofissional contínuo para proteção, acolhimento e recuperação da qualidade de vida.",
        ],
    },
    {
        id: "f29",
        category: "psych",
        title: "Psicose não-orgânica não especificada (CID F29)",
        paragraphs: [
            "Aplica-se a quadros em que sintomas psicóticos causam sofrimento clinicamente significativo e prejuízo no funcionamento cotidiano, mas não satisfazem integralmente os critérios de outras categorias específicas.",
        ],
    },
    {
        id: "f28",
        category: "psych",
        title: "Outros transtornos psicóticos não-orgânicos (CID F28)",
        paragraphs: [
            "Envolve manifestações alucinatórias ou delirantes persistentes acompanhadas de alterações do pensamento que impactam a autonomia e a convivência, beneficiando-se de moradia assistida e acompanhamento na RAPS.",
        ],
    },
];

export default function CardsGrid() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("all");
    const [openId, setOpenId] = useState(null);

    const filteredCards = CARDS_DATA.filter((card) => {
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !q ||
            card.title.toLowerCase().includes(q) ||
            card.paragraphs.some((p) => p.toLowerCase().includes(q));
        const matchesTab = activeTab === "all" || card.category === activeTab;
        return matchesSearch && matchesTab;
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:max-w-xs">
                    <label htmlFor="disease-search-input" className="sr-only">
                        Buscar transtorno ou sintoma
                    </label>
                    <FaSearch
                        aria-hidden="true"
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink/45 dark:text-brand-offwhite/50 text-sm"
                    />
                    <input
                        id="disease-search-input"
                        type="search"
                        placeholder="Buscar transtorno ou sintoma..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-10 py-3 rounded-full border border-brand-divider dark:border-brand-gold/25 bg-white dark:bg-brand-green text-brand-ink dark:text-brand-offwhite placeholder:text-brand-ink/45 dark:placeholder:text-brand-offwhite/45 focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            aria-label="Limpar busca"
                            onClick={() => setSearchQuery("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-brand-ink/60 dark:text-brand-offwhite/70"
                        >
                            <FaTimes aria-hidden="true" size={12} />
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label="Filtrar por categoria">
                    {CATEGORIES.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            aria-pressed={activeTab === tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setOpenId(null);
                            }}
                            className={`px-4 py-2.5 min-h-[42px] rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                                activeTab === tab.id
                                    ? "bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green shadow-sm"
                                    : "bg-white dark:bg-brand-green text-brand-ink/80 dark:text-brand-offwhite/85 border border-brand-divider dark:border-brand-gold/25 hover:border-brand-green"
                            }`}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>
            </div>

            {filteredCards.length > 0 ? (
                <div className="space-y-4">
                    {filteredCards.map((card) => {
                        const isOpen = openId === card.id;
                        const preview =
                            card.paragraphs[0].length > 165
                                ? `${card.paragraphs[0].slice(0, 165)}...`
                                : card.paragraphs[0];
                        return (
                            <article
                                key={card.id}
                                className="rounded-3xl bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/25 shadow-sm overflow-hidden"
                            >
                                <h2 className="m-0">
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={`panel-${card.id}`}
                                        onClick={() => setOpenId(isOpen ? null : card.id)}
                                        className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 hover:bg-brand-offwhite/60 dark:hover:bg-brand-green-light/40 transition-colors"
                                    >
                                        <div>
                                            <span className="block font-serif text-xl sm:text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                                {card.title}
                                            </span>
                                            {!isOpen && (
                                                <span className="block text-sm text-brand-ink/70 dark:text-brand-offwhite/75 mt-1.5 leading-relaxed">
                                                    {preview}
                                                </span>
                                            )}
                                        </div>
                                        <span
                                            aria-hidden="true"
                                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-brand-offwhite dark:bg-brand-green-dark text-brand-green dark:text-brand-gold-light transition-transform duration-300 ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                        >
                                            <FaChevronDown size={13} />
                                        </span>
                                    </button>
                                </h2>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={`panel-${card.id}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden border-t border-brand-divider dark:border-brand-gold/20 bg-brand-offwhite/50 dark:bg-brand-green-dark/50"
                                        >
                                            <div className="p-6 sm:p-7 space-y-3">
                                                {card.paragraphs.map((p, idx) => (
                                                    <p
                                                        key={idx}
                                                        className="text-sm sm:text-base text-brand-ink/85 dark:text-brand-offwhite/85 leading-relaxed prose-measure"
                                                    >
                                                        {p}
                                                    </p>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="surface-card p-10 text-center space-y-4">
                    <p className="text-brand-ink/80 dark:text-brand-offwhite/80">
                        Nenhum resultado encontrado para a busca selecionada.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setSearchQuery("");
                            setActiveTab("all");
                        }}
                        className="btn-primary text-sm"
                    >
                        Limpar filtros
                    </button>
                </div>
            )}
        </div>
    );
}
