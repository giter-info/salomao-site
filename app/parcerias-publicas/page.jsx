import Link from "next/link";
import {
    FaArrowRight,
    FaBalanceScale,
    FaBuilding,
    FaCheckCircle,
    FaFileAlt,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaWhatsapp,
} from "react-icons/fa";
import BrandLogo from "@/app/components/layout/BrandLogo";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import GoldMesh from "@/app/components/layout/GoldMesh";
import { ACTIVE_UNITS, UPCOMING_UNITS } from "@/app/config/units.config";
import { SERVICES_CONFIG } from "@/app/config/services.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";

export const metadata = {
    title: "Para Municípios, Gestores Públicos e RAPS/SUAS",
    description:
        "Enquadramento legal (Portaria GM/MS 3.090/2011, Resolução CNAS 109/2009 e LBI), unidades ativas em Santa Catarina, credenciais regulatórias e propostas técnicas da Rede Salomão.",
    keywords: [
        "Parcerias Públicas SRT",
        "Credenciamento Residencial Terapêutico SC",
        "Residência Inclusiva SUAS",
        "RAPS Santa Catarina",
        "Portaria 3090",
        "Resolução CNAS 109",
    ],
};

const PUBLIC_WHATSAPP = buildWhatsappUrl(
    "Olá! Represento um município / equipe técnica (RAPS ou SUAS) e gostaria de solicitar a apresentação institucional da Rede Salomão."
);

const FLOW_STEPS = [
    {
        step: "01",
        title: "Contato Técnico Inicial",
        desc: "Secretaria de Saúde, Assistência Social, CAPS, CRAS ou CREAS aciona nossa coordenação apresentando a demanda do município.",
    },
    {
        step: "02",
        title: "Documentação e Proposta Técnica",
        desc: "Compartilhamos propostas técnicas (SRT/SRI), documentos sanitários, CNES, alvarás e plano de trabalho conforme a normativa aplicável.",
    },
    {
        step: "03",
        title: "Vistoria e Avaliação Conjunta",
        desc: "Recebemos a equipe municipal para visita presencial às instalações e avaliação multiprofissional do caso encaminhado.",
    },
    {
        step: "04",
        title: "Admissão e PTS Compartilhado",
        desc: "Início do acolhimento 24h com relatórios mensais de evolução, articulação permanente com CAPS/UBS/CREAS e transparência total.",
    },
];

export default function ParceriasPublicasPage() {
    return (
        <>
            <Breadcrumbs
                items={[
                    { label: "Início", href: "/" },
                    { label: "Para Municípios e RAPS/SUAS" },
                ]}
            />

            {/* Hero Institucional */}
            <section className="relative bg-brand-green text-brand-offwhite py-16 sm:py-24 overflow-hidden">
                <GoldMesh />
                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <BrandLogo variant="emblem" forceTheme="dark" className="mb-7" />
                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-brand-gold-light mb-3">
                        <FaBuilding aria-hidden="true" /> Relações Institucionais e Setor Público
                    </span>
                    <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight text-balance">
                        Para Municípios, Secretarias e Equipes RAPS / SUAS
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mt-5">
                        Atuação estruturada em Santa Catarina para acolhimento residencial em Saúde Mental (SRT) e Proteção Social Especial de Alta Complexidade para Pessoas com Deficiência (SRI).
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-9">
                        <a
                            href={PUBLIC_WHATSAPP}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm sm:text-base px-8"
                        >
                            <FaWhatsapp aria-hidden="true" size={18} />
                            <span>Falar com Coordenação Institucional</span>
                        </a>
                        <Link href="/contato?persona=gestor" className="btn-outline-dark text-sm sm:text-base px-8">
                            <span>Solicitar Apresentação Institucional</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Enquadramento Normativo */}
            <section className="bg-brand-offwhite dark:bg-brand-green-dark py-20">
                <div className="container mx-auto px-4 max-w-6xl space-y-12">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                            <FaBalanceScale aria-hidden="true" /> Conformidade Regulatória
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mt-3">
                            Enquadramento legal das frentes assistenciais
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {[SERVICES_CONFIG.SRT, SERVICES_CONFIG.SRI].map((svc) => (
                            <div key={svc.key} className="surface-card p-8 flex flex-col space-y-5">
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                    {svc.eyebrow}
                                </span>
                                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green dark:text-brand-offwhite">
                                    {svc.name}
                                </h3>
                                <ul className="space-y-4">
                                    {svc.normativeBasis.map((norm) => (
                                        <li key={norm.code} className="flex items-start gap-3">
                                            <FaCheckCircle
                                                aria-hidden="true"
                                                className="text-brand-gold-text dark:text-brand-gold shrink-0 mt-1"
                                                size={16}
                                            />
                                            <div>
                                                <p className="font-bold text-sm text-brand-green dark:text-brand-gold-light">
                                                    {norm.code} — {norm.title}
                                                </p>
                                                <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                                                    {norm.description}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-4 flex flex-wrap gap-3">
                                    <Link href={svc.secondaryHref} className="btn-primary text-xs sm:text-sm">
                                        <FaFileAlt aria-hidden="true" size={14} />
                                        <span>Abrir Proposta Técnica (PDF imprimível)</span>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cobertura Territorial e Credenciais (SSOT) */}
            <section className="bg-white dark:bg-brand-green/60 py-20 border-y border-brand-divider dark:border-brand-gold/20">
                <div className="container mx-auto px-4 max-w-6xl space-y-10">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                            <FaMapMarkerAlt aria-hidden="true" /> Cobertura em Santa Catarina
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mt-2">
                            Mapa de unidades ativas e em implantação
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ACTIVE_UNITS.map((unit) => (
                            <div
                                key={unit.slug}
                                className="rounded-3xl bg-brand-offwhite dark:bg-brand-green-dark border border-brand-divider dark:border-brand-gold/25 p-6 space-y-3"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-green text-brand-offwhite dark:bg-brand-gold dark:text-brand-green">
                                        {unit.shortLabel} · Ativa 24h
                                    </span>
                                    <span className="text-xs font-bold text-brand-gold-text dark:text-brand-gold-light">
                                        {unit.city}/{unit.state}
                                    </span>
                                </div>
                                <h3 className="font-serif text-xl font-bold text-brand-green dark:text-brand-offwhite">
                                    {unit.name}
                                </h3>
                                <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/85">
                                    {unit.fullAddress}
                                </p>
                                {unit.regulatory && (
                                    <div className="p-3.5 rounded-2xl bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/20 text-xs space-y-1">
                                        <p className="font-bold text-brand-green dark:text-brand-gold-light flex items-center gap-1.5">
                                            <FaShieldAlt aria-hidden="true" /> {unit.regulatory.razaoSocial}
                                        </p>
                                        <p className="text-brand-ink/80 dark:text-brand-offwhite/80">
                                            <strong>CNPJ:</strong> {unit.regulatory.cnpj} · <strong>CNES:</strong> {unit.regulatory.cnes}
                                        </p>
                                        <p className="text-brand-ink/80 dark:text-brand-offwhite/80">
                                            <strong>Alvará Sanitário:</strong> {unit.regulatory.alvaraSanitario}
                                        </p>
                                        <p className="text-brand-ink/75 dark:text-brand-offwhite/75">
                                            <strong>CNAE:</strong> {unit.regulatory.cnae}
                                        </p>
                                    </div>
                                )}
                                <div className="pt-1 flex flex-wrap gap-4 text-xs font-bold">
                                    <Link href={unit.structurePath} className="text-brand-green dark:text-brand-gold-light hover:underline">
                                        Ver estrutura →
                                    </Link>
                                    <a
                                        href={unit.googleMapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-ink/75 dark:text-brand-offwhite/80 hover:underline"
                                    >
                                        Google Maps ↗
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-3xl bg-brand-offwhite dark:bg-brand-green-dark border border-brand-divider dark:border-brand-gold/25 p-6">
                        <h3 className="font-serif text-xl font-bold text-brand-green dark:text-brand-gold-light mb-3">
                            Unidades em Expansão (Reforma / Adequação para Vistoria)
                        </h3>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            {UPCOMING_UNITS.map((u) => (
                                <li
                                    key={u.slug}
                                    className="p-4 rounded-2xl bg-white dark:bg-brand-green border border-brand-divider dark:border-brand-gold/20"
                                >
                                    <p className="font-bold text-brand-green dark:text-brand-offwhite">{u.name}</p>
                                    <p className="text-xs font-semibold text-brand-gold-text dark:text-brand-gold-light mt-1">
                                        {u.city}/{u.state} · {u.statusLabel}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Fluxo de Encaminhamento e Dossiês */}
            <section className="bg-brand-green text-brand-offwhite py-20">
                <div className="container mx-auto px-4 max-w-6xl space-y-12">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                            Fluxo Técnico
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-3">
                            Como funciona o encaminhamento e a parceria municipal
                        </h2>
                    </div>

                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {FLOW_STEPS.map((item) => (
                            <li key={item.step} className="glass-card p-6">
                                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-gold text-brand-green font-serif text-lg font-bold mb-4">
                                    {item.step}
                                </span>
                                <h3 className="font-serif text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-brand-offwhite/80 leading-relaxed">{item.desc}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="glass-card p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="font-serif text-2xl font-bold text-white">
                                Documentos, portarias e dossiê institucional
                            </h3>
                            <p className="text-sm text-brand-offwhite/80 mt-1">
                                Consulte nossa biblioteca normativa ou acione a coordenação para receber documentação completa para editais e credenciamentos.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link href="/residencial-terapeutico/materiais" className="btn-outline-dark text-sm">
                                <span>Biblioteca Normativa</span>
                            </Link>
                            <Link href="/contato?persona=gestor" className="btn-primary text-sm">
                                <span>Solicitar Dossiê</span>
                                <FaArrowRight aria-hidden="true" size={12} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
