"use client";
import {
    FaBalanceScale,
    FaMapMarkerAlt,
    FaPrint,
    FaShieldAlt,
    FaStethoscope,
    FaUserCheck,
    FaUsers,
    FaWhatsapp,
} from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";
import { getActiveUnitsByService } from "@/app/config/units.config";
import { SITE_CONFIG } from "@/app/config/site.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

const EIXOS = [
    {
        title: "Eixo Clínico-Terapêutico",
        description:
            "Acompanhamento multiprofissional contínuo, gestão responsável da medicação e cuidado integral à saúde física e mental.",
        icon: FaStethoscope,
    },
    {
        title: "Eixo de Autonomia",
        description:
            "Desenvolvimento de habilidades essenciais para a vida cotidiana, autocuidado, organização pessoal e gestão de recursos.",
        icon: FaUserCheck,
    },
    {
        title: "Eixo de Sociabilidade e Lazer",
        description:
            "Participação em atividades comunitárias, recreativas e culturais, combatendo o isolamento e promovendo novas relações.",
        icon: FaUsers,
    },
    {
        title: "Eixo de Cidadania",
        description:
            "Regularização de documentos, acesso a benefícios sociais e exercício pleno dos direitos civis para a reinserção social.",
        icon: FaBalanceScale,
    },
];

const STEPS = [
    {
        step: "01",
        title: "Plano de Atendimento Singular (PAS)",
        desc: "Monitoramento clínico e psicossocial constante com foco na prevenção e acompanhamento contínuo de saúde.",
    },
    {
        step: "02",
        title: "Projeto Terapêutico Singular (PTS)",
        desc: "Desenvolvido de forma colaborativa com o residente, respeitando sua história, desejos e potencialidades.",
    },
    {
        step: "03",
        title: "Avaliações Mensais",
        desc: "Revisão periódica para acompanhar o progresso, ajustar estratégias e celebrar conquistas na reabilitação.",
    },
];

export default function ApresentacaoClient() {
    const srtUnits = getActiveUnitsByService("SRT");

    return (
        <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-20 overflow-hidden">
            <GoldMesh />

            <div className="container mx-auto px-4 max-w-6xl space-y-10 relative z-10">
                {/* Header */}
                <div className="text-center space-y-4">
                    <BrandLogo variant="emblem" forceTheme="dark" className="mb-2" />
                    <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light">
                        Residencial Terapêutico (SRT) · Portaria GM/MS nº 3.090/2011
                    </span>
                    <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white">
                        Proposta Técnica — SRT
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-3xl mx-auto">
                        Eixos de cuidado, plano de reabilitação psicossocial e estrutura das unidades do Residencial Terapêutico Salomão em Santa Catarina.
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
                            href={buildWhatsappUrl("Olá! Gostaria de conversar sobre a proposta técnica do Residencial Terapêutico (SRT).")}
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
                    {["Liberdade", "Dignidade", "Direitos", "Autonomia"].map((badge) => (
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
                        O Serviço Residencial Terapêutico (SRT)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <p className="text-brand-offwhite/85 leading-relaxed text-sm sm:text-base md:col-span-7">
                            O Serviço Residencial Terapêutico (SRT) Salomão é um componente estratégico da RAPS (Rede de Atenção Psicossocial), trabalhando em articulação com os CAPS e a rede SUS. Nosso propósito é acolher indivíduos com transtornos mentais que, após longos períodos de internação ou sem suporte habitacional, buscam um caminho seguro para a desinstitucionalização e a reinserção na sociedade.
                        </p>
                        <blockquote className="p-6 bg-brand-green/60 rounded-2xl border-l-4 border-brand-gold italic text-sm sm:text-base text-brand-gold-light md:col-span-5">
                            &ldquo;Nosso compromisso vai além do cuidado; é com projetos de vida e o fortalecimento da cidadania. Atendemos pessoas acompanhadas pelos CAPS, egressos de hospitais psiquiátricos e indivíduos provenientes de Hospitais de Custódia e Tratamento Psiquiátrico.&rdquo;
                        </blockquote>
                    </div>
                </div>

                {/* 2. Eixos de Cuidado */}
                <div className="glass-card p-8 space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-white border-b border-brand-gold/25 pb-3">
                        Eixos de Cuidado
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {EIXOS.map((eixo) => {
                            const Icon = eixo.icon;
                            return (
                                <div key={eixo.title} className="p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 space-y-3">
                                    <span className="w-11 h-11 rounded-xl bg-brand-gold/15 text-brand-gold-light flex items-center justify-center">
                                        <Icon aria-hidden="true" size={20} />
                                    </span>
                                    <h3 className="text-base font-bold text-white">{eixo.title}</h3>
                                    <p className="text-xs sm:text-sm text-brand-offwhite/80 leading-relaxed">
                                        {eixo.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 3. Plano de Reabilitação */}
                <div className="glass-card p-8 space-y-6">
                    <div className="border-b border-brand-gold/25 pb-3">
                        <h2 className="font-serif text-2xl font-bold text-white">Plano de Reabilitação</h2>
                        <p className="text-brand-offwhite/70 text-sm mt-1">
                            Jornada estruturada para autonomia e reinserção comunitária
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {STEPS.map((item) => (
                            <div key={item.step} className="flex gap-4 p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 items-start">
                                <span className="text-xl font-bold text-brand-gold-light bg-brand-green-dark border border-brand-gold/30 w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                                    {item.step}
                                </span>
                                <div>
                                    <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                                    <p className="text-xs sm:text-sm text-brand-offwhite/80 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 4. Unidades SRT Ativas (SSOT) */}
                <div className="glass-card p-8 space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-white border-b border-brand-gold/25 pb-3">
                        Unidades de Acolhimento SRT Ativas
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {srtUnits.map((unit) => (
                            <div
                                key={unit.slug}
                                className="p-5 rounded-2xl bg-brand-green/60 border border-brand-gold/20 flex flex-col justify-between gap-4"
                            >
                                <div className="space-y-2">
                                    <h3 className="font-bold text-brand-gold-light text-base flex items-center gap-2">
                                        <FaMapMarkerAlt aria-hidden="true" /> {unit.name}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-brand-offwhite/85 leading-relaxed">
                                        {unit.fullAddress}
                                    </p>
                                    {unit.regulatory && (
                                        <p className="text-xs text-brand-gold-light/90 pt-1 flex items-start gap-1.5">
                                            <FaShieldAlt aria-hidden="true" className="mt-0.5 shrink-0" />
                                            <span>
                                                CNES {unit.regulatory.cnes} · Alvará {unit.regulatory.alvaraSanitario} · CNPJ {unit.regulatory.cnpj}
                                            </span>
                                        </p>
                                    )}
                                </div>
                                <a
                                    href={buildWhatsappUrl(unit.whatsMsg)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-brand-gold-light hover:underline font-semibold inline-flex items-center gap-2"
                                >
                                    <FaWhatsapp aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
