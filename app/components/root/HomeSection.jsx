"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    FaArrowRight,
    FaBalanceScale,
    FaBuilding,
    FaCamera,
    FaCheckCircle,
    FaClock,
    FaHandHoldingHeart,
    FaHeart,
    FaHome,
    FaMapMarkerAlt,
    FaPalette,
    FaShieldAlt,
    FaUserMd,
    FaUsers,
    FaWhatsapp,
} from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import GoldMesh from "@/app/components/layout/GoldMesh";
import GuidedTriage from "@/app/components/shared/GuidedTriage";
import DailyRoutineTimeline from "@/app/components/shared/DailyRoutineTimeline";
import UnitCard from "@/app/components/shared/UnitCard";
import EmergencyNotice from "@/app/components/shared/EmergencyNotice";
import { ACTIVE_UNITS, UPCOMING_UNITS } from "@/app/config/units.config";
import { ADMISSION_STEPS, MODEL_DIFFERENTIALS, SERVICES_CONFIG } from "@/app/config/services.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

const HERO_WHATSAPP_URL = buildWhatsappUrl(
    "Olá! Vim pelo portal da Rede Salomão e gostaria de conversar com a equipe de acolhimento."
);

const TRUST_ITEMS = [
    { icon: FaClock, text: "Suporte 24 horas" },
    { icon: FaUserMd, text: "Equipe Interdisciplinar" },
    { icon: FaBalanceScale, text: "Conformidade RAPS e SUAS" },
    { icon: FaMapMarkerAlt, text: "Blumenau, Chapecó e Joinville (SC)" },
];

const DIFF_ICONS = {
    home: FaHome,
    users: FaUsers,
    palette: FaPalette,
    heart: FaHeart,
    camera: FaCamera,
    shield: FaShieldAlt,
};

export default function HomeSection() {
    const srt = SERVICES_CONFIG.SRT;
    const sri = SERVICES_CONFIG.SRI;
    const ilpi = SERVICES_CONFIG.ILPI;

    return (
        <>
            {/* 1. Hero Acolhedor (Acima da dobra — 100% focado em Saúde Mental e Inclusão) */}
            <section className="relative bg-brand-green text-brand-offwhite pt-16 pb-20 sm:pt-24 sm:pb-24 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/bg-root.webp"
                        alt=""
                        aria-hidden="true"
                        fill
                        priority
                        className="object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-green-dark/95 via-brand-green/92 to-brand-green-dark/95" />
                </div>

                <GoldMesh />

                <div className="container mx-auto px-4 relative z-10 max-w-5xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-center"
                    >
                        <BrandLogo variant="emblem" forceTheme="dark" showSlogan priority className="mb-8" />

                        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.12] max-w-4xl text-balance">
                            Acolhimento residencial humano em Saúde Mental e Inclusão Social
                        </h1>

                        <p className="text-brand-offwhite/85 text-base sm:text-xl leading-relaxed max-w-2xl mt-6">
                            Casas estruturadas 24 horas em Santa Catarina para cuidado digno em{" "}
                            <strong className="text-brand-gold-light font-semibold">Residencial Terapêutico (SRT)</strong> e{" "}
                            <strong className="text-brand-gold-light font-semibold">Residência Inclusiva (SRI)</strong> para Pessoas com Deficiência.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4 mt-9">
                            <a href="#servicos" className="btn-primary text-sm sm:text-base px-8 py-3.5">
                                <span>Conhecer Serviços</span>
                                <FaArrowRight aria-hidden="true" size={14} />
                            </a>
                            <a
                                href={HERO_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-track-location="home_hero"
                                className="btn-outline-dark text-sm sm:text-base px-8 py-3.5"
                            >
                                <FaWhatsapp aria-hidden="true" size={18} />
                                <span>Falar no WhatsApp</span>
                            </a>
                        </div>

                        {/* Trust Strip */}
                        <ul
                            aria-label="Diferenciais de confiança da Rede Salomão"
                            className="mt-12 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-8 border-t border-brand-gold/25"
                        >
                            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
                                <li
                                    key={text}
                                    className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl bg-brand-green-dark/65 border border-brand-gold/20 text-xs sm:text-sm font-medium text-brand-offwhite/90"
                                >
                                    <Icon aria-hidden="true" className="text-brand-gold-light shrink-0" size={15} />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* 2. Nossas Frentes de Cuidado (Bloco único, sem duplicidade) */}
            <section id="servicos" aria-labelledby="frentes-heading" className="bg-brand-offwhite dark:bg-brand-green-dark py-20 sm:py-24 scroll-mt-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                            Nossas Frentes de Cuidado
                        </span>
                        <h2 id="frentes-heading" className="font-serif text-3xl sm:text-5xl font-bold text-brand-green dark:text-brand-offwhite mt-3 mb-4">
                            Moradia assistida para cada jornada de vida
                        </h2>
                        <p className="text-brand-ink/75 dark:text-brand-offwhite/80 text-base sm:text-lg leading-relaxed">
                            Escolha o serviço adequado às necessidades do seu familiar ou encaminhamento técnico da rede pública.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {[
                            { service: srt, icon: FaHeart, badge: "RAPS / SUS · Portaria GM/MS 3.090/2011" },
                            { service: sri, icon: FaHandHoldingHeart, badge: "SUAS · Resolução CNAS 109/2009 e LBI" },
                        ].map(({ service, icon: Icon, badge }) => (
                            <article key={service.key} className="surface-card p-8 sm:p-10 flex flex-col">
                                <div className="flex items-start justify-between gap-4 mb-6">
                                    <span className="w-14 h-14 rounded-2xl bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light flex items-center justify-center shrink-0">
                                        <Icon aria-hidden="true" size={26} />
                                    </span>
                                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-brand-offwhite dark:bg-brand-green-dark text-brand-green dark:text-brand-gold-light border border-brand-divider dark:border-brand-gold/25">
                                        {badge}
                                    </span>
                                </div>

                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green dark:text-brand-offwhite mb-3">
                                    {service.name}
                                </h3>
                                <p className="text-brand-ink/80 dark:text-brand-offwhite/85 text-base leading-relaxed mb-6">
                                    {service.subtitle}
                                </p>

                                <ul className="space-y-2.5 mb-8">
                                    {service.differentials.slice(0, 4).map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-2.5 text-sm text-brand-ink/80 dark:text-brand-offwhite/80"
                                        >
                                            <FaCheckCircle
                                                aria-hidden="true"
                                                className="text-brand-gold-text dark:text-brand-gold shrink-0 mt-1"
                                                size={14}
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto flex flex-wrap gap-3">
                                    <Link
                                        href={`/${service.slug}`}
                                        className="btn-primary text-sm flex-1 sm:flex-initial"
                                    >
                                        <span>Conhecer {service.shortName}</span>
                                        <FaArrowRight aria-hidden="true" size={13} />
                                    </Link>
                                    <Link
                                        href={service.secondaryHref}
                                        className="btn-secondary text-sm flex-1 sm:flex-initial"
                                    >
                                        <span>Proposta Técnica</span>
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Banner compacto ILPIs (Em Breve) */}
                    <div className="mt-8 rounded-3xl bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/25 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2.5 flex-wrap">
                                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-gold/25 text-brand-green dark:text-brand-gold-light">
                                    {ilpi.badge}
                                </span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-green dark:text-brand-offwhite">
                                    {ilpi.name}
                                </h3>
                            </div>
                            <p className="text-sm sm:text-base text-brand-ink/75 dark:text-brand-offwhite/80 max-w-3xl">
                                {ilpi.summary}
                            </p>
                        </div>
                        <Link
                            href={ilpi.href}
                            className="btn-secondary text-sm whitespace-nowrap shrink-0"
                        >
                            <span>Saber mais</span>
                            <FaArrowRight aria-hidden="true" size={13} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 3. Triagem Guiada de 3 Perguntas */}
            <GuidedTriage />

            {/* 4. Como Funciona o Acolhimento (4 Etapas) */}
            <section aria-labelledby="como-funciona-heading" className="bg-brand-offwhite dark:bg-brand-green-dark py-20 sm:py-24">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                            Jornada de Acolhimento
                        </span>
                        <h2 id="como-funciona-heading" className="font-serif text-3xl sm:text-5xl font-bold text-brand-green dark:text-brand-offwhite mt-3 mb-4">
                            Como funciona a admissão passo a passo
                        </h2>
                        <p className="text-brand-ink/75 dark:text-brand-offwhite/80 text-base sm:text-lg">
                            Um processo acolhedor, transparente e ético desde a primeira conversa até a rotina diária.
                        </p>
                    </div>

                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ADMISSION_STEPS.map((item) => (
                            <li key={item.step} className="surface-card p-7 flex flex-col">
                                <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-green text-brand-gold-light font-serif text-xl font-bold mb-5">
                                    {item.step}
                                </span>
                                <h3 className="font-serif text-xl font-bold text-brand-green dark:text-brand-offwhite mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                                    {item.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 5. Diferenciais do Modelo Rede Salomão */}
            <section aria-labelledby="diferenciais-heading" className="bg-brand-green text-brand-offwhite py-20 sm:py-24">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                            Nosso Modelo de Cuidado
                        </span>
                        <h2 id="diferenciais-heading" className="font-serif text-3xl sm:text-5xl font-bold text-white mt-3 mb-4">
                            Diferenciais que transformam moradia em lar
                        </h2>
                        <p className="text-brand-offwhite/85 text-base sm:text-lg">
                            Cuidado singular que valoriza vínculos, autonomia e a dignidade de cada morador.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MODEL_DIFFERENTIALS.map((diff) => {
                            const Icon = DIFF_ICONS[diff.icon] || FaHeart;
                            return (
                                <div
                                    key={diff.title}
                                    className="glass-card p-7 hover:border-brand-gold/55 transition-colors"
                                >
                                    <span className="w-12 h-12 rounded-2xl bg-brand-gold/15 text-brand-gold-light flex items-center justify-center mb-5">
                                        <Icon aria-hidden="true" size={20} />
                                    </span>
                                    <h3 className="font-serif text-xl font-bold text-white mb-2.5">
                                        {diff.title}
                                    </h3>
                                    <p className="text-sm text-brand-offwhite/80 leading-relaxed">
                                        {diff.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. Linha do Tempo: Como é um dia na Rede Salomão */}
            <DailyRoutineTimeline />

            {/* 7. Nossas Unidades (SSOT — 4 Ativas + Expansão) */}
            <section id="unidades" aria-labelledby="unidades-home-heading" className="bg-white dark:bg-brand-green/60 py-20 sm:py-24 border-y border-brand-divider dark:border-brand-gold/20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div className="max-w-2xl">
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Presença em Santa Catarina
                            </span>
                            <h2 id="unidades-home-heading" className="font-serif text-3xl sm:text-5xl font-bold text-brand-green dark:text-brand-offwhite mt-3">
                                Nossas Unidades Ativas
                            </h2>
                            <p className="text-brand-ink/75 dark:text-brand-offwhite/80 text-base sm:text-lg mt-3">
                                Endereços validados, funcionamento 24 horas e acesso direto à estrutura e localização.
                            </p>
                        </div>
                        <Link href="/unidades" className="btn-secondary text-sm self-start md:self-auto">
                            <span>Filtrar todas as unidades</span>
                            <FaArrowRight aria-hidden="true" size={13} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {ACTIVE_UNITS.map((unit) => (
                            <UnitCard key={unit.slug} unit={unit} />
                        ))}
                    </div>

                    {/* Faixa de Expansão — 3 unidades Em Breve */}
                    <div className="mt-10 rounded-3xl bg-brand-offwhite dark:bg-brand-green-dark border border-brand-divider dark:border-brand-gold/25 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Rede em Expansão — Em Breve
                            </span>
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-green dark:text-brand-offwhite mt-1.5">
                                Novas unidades em reforma e adequação para vistoria
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {UPCOMING_UNITS.map((u) => (
                                    <span
                                        key={u.slug}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/25 text-brand-green dark:text-brand-offwhite"
                                    >
                                        <FaMapMarkerAlt aria-hidden="true" className="text-brand-gold-text dark:text-brand-gold" size={11} />
                                        {u.name} ({u.city}) — {u.statusLabel}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <Link href="/unidades#expansao" className="btn-primary text-sm whitespace-nowrap shrink-0">
                            <span>Ver unidades em breve</span>
                            <FaArrowRight aria-hidden="true" size={13} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 8. Para Gestores Públicos (RAPS / SUAS) — Faixa Institucional */}
            <section aria-labelledby="gestores-heading" className="bg-brand-green text-brand-offwhite py-20 sm:py-24">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="rounded-3xl bg-brand-green-dark/80 border border-brand-gold/30 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8 space-y-4">
                            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                                <FaBuilding aria-hidden="true" /> Para Municípios, Secretarias e Equipes RAPS / SUAS
                            </span>
                            <h2 id="gestores-heading" className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                                Estrutura técnica qualificada para parcerias e encaminhamentos públicos em SC
                            </h2>
                            <p className="text-brand-offwhite/85 text-base leading-relaxed prose-measure">
                                Operamos em rigorosa conformidade com a <strong>Portaria GM/MS nº 3.090/2011</strong> (SRT), a{" "}
                                <strong>Resolução CNAS nº 109/2009</strong> (Tipificação SUAS — SRI), a{" "}
                                <strong>Lei Brasileira de Inclusão (LBI)</strong> e a norma <strong>ABNT NBR 9050</strong>.
                            </p>
                        </div>
                        <div className="lg:col-span-4 flex flex-col gap-3">
                            <Link href="/parcerias-publicas" className="btn-primary text-sm text-center">
                                <span>Portal para Gestores Públicos</span>
                                <FaArrowRight aria-hidden="true" size={13} />
                            </Link>
                            <Link href="/contato?persona=gestor" className="btn-outline-dark text-sm text-center">
                                <span>Solicitar Apresentação Institucional</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. CTA Final de Acolhimento + Aviso Discreto de Emergência */}
            <section className="bg-brand-offwhite dark:bg-brand-green-dark py-20">
                <div className="container mx-auto px-4 max-w-5xl space-y-10">
                    <div className="text-center max-w-2xl mx-auto space-y-5">
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite">
                            Pronto para conversar com nossa equipe?
                        </h2>
                        <p className="text-brand-ink/80 dark:text-brand-offwhite/80 text-base sm:text-lg">
                            Escutamos sua necessidade com sigilo, acolhimento e clareza para ajudar você a escolher o melhor caminho.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 pt-2">
                            <a
                                href={HERO_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-track-location="home_bottom_cta"
                                className="btn-primary text-sm sm:text-base px-8"
                            >
                                <FaWhatsapp aria-hidden="true" size={18} />
                                <span>Falar no WhatsApp</span>
                            </a>
                            <Link href="/contato" className="btn-secondary text-sm sm:text-base px-8">
                                <span>Abrir formulário de contato</span>
                            </Link>
                        </div>
                    </div>

                    <EmergencyNotice />
                </div>
            </section>
        </>
    );
}
