"use client";
import {
    FaBullseye,
    FaCalendarCheck,
    FaCheck,
    FaClipboardList,
    FaDoorOpen,
    FaFileAlt,
    FaHeart,
    FaHome,
    FaInstagram,
    FaLink,
    FaMapMarkerAlt,
    FaPrint,
    FaUser,
    FaUserCheck,
    FaUserShield,
    FaUsers,
    FaWhatsapp,
    FaWheelchair,
} from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";
import { getActiveUnitsByService, getUpcomingUnitsByService } from "@/app/config/units.config";
import { SITE_CONFIG } from "@/app/config/site.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

const OBJETIVOS = [
    {
        title: "Moradia Digna",
        description:
            "Ambiente residencial adaptado e acolhedor, seguindo rigorosamente as normas de acessibilidade (ABNT NBR 9050).",
        icon: FaHome,
    },
    {
        title: "Autonomia",
        description:
            "Desenvolvimento de habilidades para a vida diária e participação ativa nas decisões da casa.",
        icon: FaUserCheck,
    },
    {
        title: "Inclusão",
        description:
            "Participação ativa na vida comunitária com articulação contínua com Saúde (SUS), Educação, Cultura e Lazer.",
        icon: FaUsers,
    },
    {
        title: "Vínculos e Vida Comunitária",
        description:
            "Fortalecimento dos laços familiares e sociais, evitando a institucionalização asilar e promovendo a vida em comunidade.",
        icon: FaHeart,
    },
];

const STEPS = [
    {
        step: "01",
        title: "Plano de Atendimento Singular (PAS)",
        desc: "Avaliação inicial e monitoramento contínuo das necessidades, direitos e potencialidades de cada residente.",
        icon: FaFileAlt,
    },
    {
        step: "02",
        title: "Projeto Terapêutico Singular (PTS)",
        desc: "Construído de forma colaborativa com o residente e sua rede de apoio, respeitando escolhas e autonomia.",
        icon: FaClipboardList,
    },
    {
        step: "03",
        title: "Avaliações Periódicas",
        desc: "Revisão periódica para acompanhar conquistas, adaptar estratégias e fortalecer a inserção comunitária.",
        icon: FaCalendarCheck,
    },
];

const DIRETRIZES = [
    { title: "Protagonismo", desc: "O residente participa ativamente das escolhas e decisões da casa.", icon: FaBullseye },
    { title: "Intersetorialidade", desc: "Articulação forte e contínua com Saúde (SUS), SUAS e Educação.", icon: FaLink },
    {
        title: "Desinstitucionalização",
        desc: "Compromisso ético em oferecer um lar vivo e inserido no bairro, jamais uma instituição asilar.",
        icon: FaDoorOpen,
    },
];

const BENEFICIOS_RESIDENTE = [
    "Moradia segura, acessível (NBR 9050) e digna inserida na comunidade",
    "Acompanhamento multiprofissional integrado à rede SUAS e SUS",
    "Desenvolvimento de autonomia e habilidades para a vida cotidiana",
    "Protagonismo nas decisões da casa e participação cultural e comunitária",
];

const BENEFICIOS_FAMILIA = [
    "Tranquilidade sabendo que o familiar conta com equipe preparada 24 horas",
    "Fortalecimento de vínculos através de atendimento e escuta familiar",
    "Participação ativa no planejamento de cuidados e conquistas do residente",
    "Comunicação transparente e acolhedora com a coordenação técnica",
];

export default function ApresentacaoRiClient() {
    const sriUnits = getActiveUnitsByService("SRI");
    const sriUpcoming = getUpcomingUnitsByService("SRI");

    return (
        <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
            <GoldMesh />

            <div className="container mx-auto px-4 max-w-6xl space-y-10 relative z-10">
                {/* Header */}
                <div className="text-center space-y-4">
                    <BrandLogo variant="emblem" forceTheme="dark" className="mb-2" />
                    <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light">
                        Residência Inclusiva (SRI) · Resolução CNAS nº 109/2009 e LBI
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
                        Proposta Técnica — SRI
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-3xl mx-auto">
                        Residência Inclusiva Salomão — acolhimento digno e acessível para Pessoas com Deficiência (PcD) em Santa Catarina.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 pt-2 no-print">
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="btn-outline-dark text-sm"
                        >
                            <FaPrint aria-hidden="true" size={14} />
                            <span>Imprimir / Salvar Proposta em PDF</span>
                        </button>
                        <a
                            href={buildWhatsappUrl("Olá! Gostaria de conversar sobre a proposta técnica da Residência Inclusiva (SRI).")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm"
                        >
                            <FaWhatsapp aria-hidden="true" size={16} />
                            <span>Falar com a Coordenação</span>
                        </a>
                    </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap justify-center gap-3">
                    {["Moradia Digna", "Autonomia", "Inclusão", "Vínculos"].map((badge) => (
                        <span
                            key={badge}
                            className="px-5 py-2 text-xs sm:text-sm font-semibold tracking-wider uppercase bg-brand-gold/15 text-brand-gold-light border border-brand-gold/30 rounded-full"
                        >
                            {badge}
                        </span>
                    ))}
                </div>

                {/* 1. O Serviço */}
                <div className="glass-card p-8 space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-white border-b border-brand-gold/25 pb-3">
                        O Serviço de Residência Inclusiva (SRI)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <p className="text-brand-offwhite/85 leading-relaxed text-sm sm:text-base md:col-span-7">
                            A Residência Inclusiva (SRI) Salomão é uma unidade de acolhimento institucional 24 horas, inserida na comunidade, destinada a jovens e adultos com deficiência (18 a 59 anos) em situação de dependência, em conformidade com a Lei Brasileira de Inclusão (Lei nº 13.146/2015) e a Tipificação Nacional do SUAS.
                        </p>
                        <blockquote className="p-6 bg-brand-green/60 rounded-2xl border-l-4 border-brand-gold italic text-sm sm:text-base text-brand-gold-light md:col-span-5">
                            &ldquo;Nossa missão é garantir moradia digna, desenvolvimento de autonomia, participação ativa na vida comunitária e fortalecimento dos laços familiares e sociais.&rdquo;
                        </blockquote>
                    </div>
                </div>

                {/* 2. Objetivos Principais */}
                <div className="glass-card p-8 space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-white border-b border-brand-gold/25 pb-3">
                        Objetivos Principais
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {OBJETIVOS.map((obj) => {
                            const Icon = obj.icon;
                            return (
                                <div key={obj.title} className="p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 space-y-3">
                                    <span className="w-11 h-11 rounded-xl bg-brand-gold/15 text-brand-gold-light flex items-center justify-center">
                                        <Icon aria-hidden="true" size={20} />
                                    </span>
                                    <h3 className="text-base font-bold text-white">{obj.title}</h3>
                                    <p className="text-xs sm:text-sm text-brand-offwhite/80 leading-relaxed">
                                        {obj.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 3. Benefícios */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-card p-8 space-y-5">
                        <h2 className="font-serif text-xl font-bold text-brand-gold-light flex items-center gap-2 border-b border-brand-gold/20 pb-3">
                            <FaUser aria-hidden="true" /> Benefícios para o Residente
                        </h2>
                        <ul className="space-y-3">
                            {BENEFICIOS_RESIDENTE.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-brand-offwhite/85">
                                    <FaCheck aria-hidden="true" className="text-brand-gold-light mt-1 shrink-0" size={13} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="glass-card p-8 space-y-5">
                        <h2 className="font-serif text-xl font-bold text-brand-gold-light flex items-center gap-2 border-b border-brand-gold/20 pb-3">
                            <FaUsers aria-hidden="true" /> Benefícios para a Família
                        </h2>
                        <ul className="space-y-3">
                            {BENEFICIOS_FAMILIA.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-brand-offwhite/85">
                                    <FaCheck aria-hidden="true" className="text-brand-gold-light mt-1 shrink-0" size={13} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 4. Estrutura Física & Equipe */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-card p-8 space-y-5">
                        <h2 className="font-serif text-xl font-bold text-white border-b border-brand-gold/20 pb-3">
                            Casa (Espaço Físico Adaptado)
                        </h2>
                        <div className="space-y-3">
                            <div className="flex gap-4 p-4 rounded-2xl bg-brand-green/60 border border-brand-gold/15 items-center">
                                <FaHome aria-hidden="true" className="text-brand-gold-light shrink-0" size={20} />
                                <div>
                                    <h3 className="font-bold text-sm text-white">Capacidade</h3>
                                    <p className="text-xs text-brand-offwhite/80">Máximo de 10 residentes por unidade.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 rounded-2xl bg-brand-green/60 border border-brand-gold/15 items-center">
                                <FaWheelchair aria-hidden="true" className="text-brand-gold-light shrink-0" size={20} />
                                <div>
                                    <h3 className="font-bold text-sm text-white">Acessibilidade Total</h3>
                                    <p className="text-xs text-brand-offwhite/80">Rampas, barras de apoio e rotas livres seguindo a ABNT NBR 9050.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 rounded-2xl bg-brand-green/60 border border-brand-gold/15 items-center">
                                <FaUserShield aria-hidden="true" className="text-brand-gold-light shrink-0" size={20} />
                                <div>
                                    <h3 className="font-bold text-sm text-white">Privacidade</h3>
                                    <p className="text-xs text-brand-offwhite/80">Quartos configurados para no máximo 2 ou 3 pessoas.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-8 space-y-5">
                        <h2 className="font-serif text-xl font-bold text-white border-b border-brand-gold/20 pb-3">
                            Equipe de Referência (24h)
                        </h2>
                        <p className="text-sm text-brand-offwhite/80 leading-relaxed">
                            Profissionais fixos por turno fortalecem o vínculo, a continuidade do cuidado e a confiança dos moradores.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { role: "Coordenação", desc: "Gestão técnica e administrativa da unidade." },
                                { role: "Técnicos", desc: "Assistente Social e Psicólogo (nível superior)." },
                                { role: "Cuidadores", desc: "Atendimento direto e cuidados diários 24h." },
                                { role: "Auxiliares", desc: "Suporte às atividades domésticas e alimentação." },
                            ].map((m) => (
                                <div key={m.role} className="p-4 rounded-2xl bg-brand-green/60 border border-brand-gold/15">
                                    <h3 className="font-bold text-xs sm:text-sm text-brand-gold-light">{m.role}</h3>
                                    <p className="text-xs text-brand-offwhite/75 mt-1">{m.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 5. Plano Personalizado & Diretrizes */}
                <div className="glass-card p-8 space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-white border-b border-brand-gold/25 pb-3">
                        Plano de Atendimento Personalizado e Diretrizes
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {STEPS.map((item) => {
                            const StepIcon = item.icon;
                            return (
                                <div key={item.step} className="flex gap-4 p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 items-start">
                                    <span className="w-11 h-11 rounded-xl bg-brand-gold/15 text-brand-gold-light flex items-center justify-center shrink-0">
                                        <StepIcon aria-hidden="true" size={18} />
                                    </span>
                                    <div>
                                        <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                                        <p className="text-xs sm:text-sm text-brand-offwhite/80 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                        {DIRETRIZES.map((dir) => {
                            const DirIcon = dir.icon;
                            return (
                                <div key={dir.title} className="p-5 rounded-2xl bg-brand-green/40 border border-brand-gold/15 flex gap-3.5 items-start">
                                    <DirIcon aria-hidden="true" className="text-brand-gold-light mt-1 shrink-0" size={18} />
                                    <div>
                                        <h3 className="font-bold text-sm text-white mb-1">{dir.title}</h3>
                                        <p className="text-xs text-brand-offwhite/80 leading-relaxed">{dir.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 6. Localização & Contato (SSOT) */}
                <div className="glass-card p-8 space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-white border-b border-brand-gold/25 pb-3">
                        Unidade e Contato Institucional
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-8 space-y-4">
                            {sriUnits.map((unit) => (
                                <div key={unit.slug} className="p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 space-y-2">
                                    <h3 className="font-bold text-brand-gold-light text-base flex items-center gap-2">
                                        <FaMapMarkerAlt aria-hidden="true" /> {unit.name} ({unit.city}/{unit.state})
                                    </h3>
                                    <p className="text-sm text-brand-offwhite/85">{unit.fullAddress}</p>
                                    <a
                                        href={buildWhatsappUrl(unit.whatsMsg)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold-light hover:underline pt-1"
                                    >
                                        <FaWhatsapp aria-hidden="true" /> Central de Atendimento: {SITE_CONFIG.phoneDisplay}
                                    </a>
                                </div>
                            ))}
                            {sriUpcoming.map((u) => (
                                <p key={u.slug} className="text-xs text-brand-offwhite/75 px-1">
                                    <strong>Expansão:</strong> {u.name} ({u.city}/{u.state}) — {u.statusLabel}.
                                </p>
                            ))}
                        </div>

                        <div className="md:col-span-4 p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 flex flex-col justify-center items-center text-center">
                            <FaInstagram aria-hidden="true" className="text-brand-gold-light mb-3 text-3xl" />
                            <h3 className="font-bold text-white text-sm">Acompanhe no Instagram</h3>
                            <a
                                href="https://www.instagram.com/inclusiva.salomao/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-brand-gold-light hover:underline mt-2 font-semibold"
                            >
                                @inclusiva.salomao
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
