"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    FaArrowRight,
    FaBuilding,
    FaCheckCircle,
    FaEnvelope,
    FaHandshake,
    FaUserFriends,
    FaWhatsapp,
} from "react-icons/fa";
import UnitCard from "@/app/components/shared/UnitCard";
import EmergencyNotice from "@/app/components/shared/EmergencyNotice";
import { ACTIVE_UNITS, UPCOMING_UNITS } from "@/app/config/units.config";
import { SITE_CONFIG } from "@/app/config/site.config";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";
import { EVENTS, trackEvent } from "@/app/config/analytics.config";

const PERSONAS = [
    {
        id: "familiar",
        label: "Sou familiar / busco acolhimento",
        shortLabel: "Familiar / Responsável",
        icon: FaUserFriends,
        placeholder: "Conte brevemente a necessidade do seu familiar e qual modalidade (SRT ou SRI) você busca.",
    },
    {
        id: "gestor",
        label: "Sou gestor público / RAPS / SUAS",
        shortLabel: "Gestor Público (RAPS/SUAS)",
        icon: FaBuilding,
        placeholder: "Informe município/secretaria, modalidade (SRT/SRI) e se deseja agendar apresentação institucional.",
    },
    {
        id: "parcerias",
        label: "Parcerias / Profissionais / Outros",
        shortLabel: "Parcerias / Trabalhe Conosco",
        icon: FaHandshake,
        placeholder: "Descreva sua proposta de parceria, área de atuação profissional ou assunto institucional.",
    },
];

const UNIT_OPTIONS = [
    ...ACTIVE_UNITS.map((u) => `${u.name} (${u.city} — ${u.neighborhood})`),
    ...UPCOMING_UNITS.map((u) => `${u.name} (${u.city} — ${u.statusLabel})`),
    "Outra cidade de Santa Catarina / A definir",
];

export default function ContatoClient() {
    const searchParams = useSearchParams();
    const paramKey = searchParams.toString();
    const initialPersona = (searchParams.get("persona") || "").toLowerCase();
    const validPersona = PERSONAS.some((p) => p.id === initialPersona) ? initialPersona : "familiar";

    const [personaOverride, setPersonaOverride] = useState(null);
    const persona = personaOverride && personaOverride.key === paramKey ? personaOverride.value : validPersona;
    const setPersona = (value) => setPersonaOverride({ key: paramKey, value });
    const [form, setForm] = useState({
        nome: "",
        telefone: "",
        email: "",
        unidade: UNIT_OPTIONS[0],
        mensagem: "",
        lgpdAccepted: false,
    });
    const [status, setStatus] = useState("idle");
    const [errors, setErrors] = useState({});
    const [generatedWhatsUrl, setGeneratedWhatsUrl] = useState("");

    const activePersonaObj = PERSONAS.find((p) => p.id === persona) || PERSONAS[0];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("loading");
        setErrors({});
        setGeneratedWhatsUrl("");

        try {
            const response = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    origin: "contato",
                    persona,
                    personaLabel: activePersonaObj.shortLabel,
                    ...form,
                }),
            });

            const result = await response.json();
            if (!response.ok || !result.ok) {
                setErrors(result.errors || {});
                setStatus("error");
                return;
            }

            setGeneratedWhatsUrl(result.whatsappUrl);
            window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
            trackEvent(EVENTS.leadSubmit, { form: "contato", persona });
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    const inputClass =
        "w-full rounded-xl border border-brand-divider dark:border-brand-gold/25 bg-brand-offwhite/60 dark:bg-brand-green-dark px-4 py-3 text-sm sm:text-base text-brand-ink dark:text-brand-offwhite placeholder:text-brand-ink/45 dark:placeholder:text-brand-offwhite/45 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-brand-gold transition-colors";

    return (
        <section className="bg-brand-offwhite dark:bg-brand-green-dark py-16 sm:py-20">
                <div className="container mx-auto px-4 max-w-6xl space-y-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Formulário */}
                        <div className="lg:col-span-8 surface-card p-6 sm:p-10">
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green dark:text-brand-offwhite mb-2">
                                Envie sua mensagem
                            </h2>
                            <p className="text-sm text-brand-ink/75 dark:text-brand-offwhite/80 mb-6">
                                Seus dados geram um resumo organizado para agilizar a resposta da nossa equipe no WhatsApp.
                            </p>

                            {/* Seletor de Persona */}
                            <fieldset className="mb-6">
                                <legend className="text-xs font-bold uppercase tracking-wider text-brand-gold-text dark:text-brand-gold-light mb-3">
                                    1. Como você está entrando em contato?
                                </legend>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {PERSONAS.map((item) => {
                                        const Icon = item.icon;
                                        const active = persona === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                aria-pressed={active}
                                                onClick={() => setPersona(item.id)}
                                                className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-2.5 min-h-[44px] ${
                                                    active
                                                        ? "bg-brand-green text-brand-offwhite border-brand-green dark:bg-brand-gold dark:text-brand-green dark:border-brand-gold shadow-md"
                                                        : "bg-brand-offwhite dark:bg-brand-green-dark text-brand-ink/85 dark:text-brand-offwhite/85 border-brand-divider dark:border-brand-gold/25 hover:border-brand-green"
                                                }`}
                                            >
                                                <Icon aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
                                                <span className="text-xs sm:text-sm font-bold leading-snug">
                                                    {item.label}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </fieldset>

                            <form onSubmit={handleSubmit} noValidate className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="contato-nome" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                            Nome completo *
                                        </label>
                                        <input
                                            id="contato-nome"
                                            name="nome"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={form.nome}
                                            onChange={handleChange}
                                            placeholder="Como podemos chamar você?"
                                            className={inputClass}
                                        />
                                        {errors.nome && (
                                            <p role="alert" className="mt-1.5 text-xs font-semibold text-red-700 dark:text-red-300">
                                                {errors.nome}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="contato-telefone" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                            WhatsApp / Telefone *
                                        </label>
                                        <input
                                            id="contato-telefone"
                                            name="telefone"
                                            type="tel"
                                            required
                                            autoComplete="tel"
                                            value={form.telefone}
                                            onChange={handleChange}
                                            placeholder="(47) 99999-9999"
                                            className={inputClass}
                                        />
                                        {errors.telefone && (
                                            <p role="alert" className="mt-1.5 text-xs font-semibold text-red-700 dark:text-red-300">
                                                {errors.telefone}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="contato-email" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                            E-mail <span className="font-normal opacity-70">(opcional)</span>
                                        </label>
                                        <input
                                            id="contato-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="seuemail@exemplo.com"
                                            className={inputClass}
                                        />
                                        {errors.email && (
                                            <p role="alert" className="mt-1.5 text-xs font-semibold text-red-700 dark:text-red-300">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="contato-unidade" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                            Cidade / Unidade de interesse
                                        </label>
                                        <select
                                            id="contato-unidade"
                                            name="unidade"
                                            value={form.unidade}
                                            onChange={handleChange}
                                            className={inputClass}
                                        >
                                            {UNIT_OPTIONS.map((opt) => (
                                                <option key={opt} value={opt}>
                                                    {opt}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="contato-mensagem" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                        Mensagem
                                    </label>
                                    <textarea
                                        id="contato-mensagem"
                                        name="mensagem"
                                        rows={4}
                                        value={form.mensagem}
                                        onChange={handleChange}
                                        placeholder={activePersonaObj.placeholder}
                                        className={inputClass}
                                    />
                                </div>

                                {/* Aceite LGPD */}
                                <div className="pt-1">
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="lgpdAccepted"
                                            checked={form.lgpdAccepted}
                                            onChange={handleChange}
                                            required
                                            className="mt-1 w-5 h-5 rounded border-brand-green/40 accent-brand-green shrink-0"
                                        />
                                        <span className="text-xs sm:text-sm text-brand-ink/80 dark:text-brand-offwhite/85 leading-relaxed">
                                            Concordo com o tratamento dos dados informados para fins de atendimento pela Rede Salomão, conforme a{" "}
                                            <Link href="/privacidade" className="font-bold text-brand-green dark:text-brand-gold-light underline">
                                                Política de Privacidade (LGPD)
                                            </Link>
                                            . *
                                        </span>
                                    </label>
                                    {errors.lgpdAccepted && (
                                        <p role="alert" className="mt-1.5 text-xs font-semibold text-red-700 dark:text-red-300">
                                            {errors.lgpdAccepted}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === "loading"}
                                    className="btn-primary w-full text-sm sm:text-base py-4"
                                >
                                    <FaWhatsapp aria-hidden="true" size={18} />
                                    <span>{status === "loading" ? "Preparando atendimento..." : "Continuar atendimento no WhatsApp"}</span>
                                    <FaArrowRight aria-hidden="true" size={14} />
                                </button>

                                {status === "error" && !Object.keys(errors).length && (
                                    <p role="alert" className="text-center text-sm font-semibold text-red-700 dark:text-red-300">
                                        Não foi possível enviar agora. Você pode falar diretamente pelo WhatsApp {SITE_CONFIG.phoneDisplay}.
                                    </p>
                                )}

                                {status === "sent" && (
                                    <div
                                        role="status"
                                        className="p-4 rounded-2xl bg-brand-offwhite dark:bg-brand-green-dark border border-brand-green/25 dark:border-brand-gold/40 space-y-2 text-center"
                                    >
                                        <p className="text-sm font-bold text-brand-green dark:text-brand-gold-light flex items-center justify-center gap-2">
                                            <FaCheckCircle aria-hidden="true" /> Mensagem preparada com sucesso!
                                        </p>
                                        <p className="text-xs text-brand-ink/80 dark:text-brand-offwhite/80">
                                            Caso a janela do WhatsApp não tenha aberto automaticamente, clique abaixo:
                                        </p>
                                        {generatedWhatsUrl && (
                                            <a
                                                href={generatedWhatsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-bold text-brand-green dark:text-brand-gold-light underline"
                                            >
                                                Abrir WhatsApp agora →
                                            </a>
                                        )}
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* Coluna Lateral: Atendimento Centralizado */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="surface-card p-7 space-y-5">
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                    Central de Atendimento
                                </span>
                                <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-offwhite">
                                    Atendimento direto em Santa Catarina
                                </h2>
                                <p className="text-sm text-brand-ink/80 dark:text-brand-offwhite/80 leading-relaxed">
                                    Centralizamos todo o contato das nossas unidades de Blumenau, Chapecó e Joinville em um único canal ágil e humanizado.
                                </p>

                                <div className="space-y-3 pt-2 border-t border-brand-divider dark:border-brand-gold/20 text-sm">
                                    <a
                                        href={buildWhatsappUrl()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-track-location="contact_sidebar"
                                        className="flex items-center gap-3 p-3.5 rounded-2xl bg-brand-offwhite dark:bg-brand-green-dark hover:bg-brand-green/5 dark:hover:bg-brand-gold/15 transition-colors font-bold text-brand-green dark:text-brand-gold-light"
                                    >
                                        <FaWhatsapp aria-hidden="true" size={20} />
                                        <span>{SITE_CONFIG.phoneDisplay}</span>
                                    </a>
                                    <a
                                        href={`mailto:${SITE_CONFIG.email}`}
                                        className="flex items-center gap-3 p-3.5 rounded-2xl bg-brand-offwhite dark:bg-brand-green-dark hover:bg-brand-green/5 dark:hover:bg-brand-gold/15 transition-colors font-medium text-brand-ink/85 dark:text-brand-offwhite/90 break-all"
                                    >
                                        <FaEnvelope aria-hidden="true" className="text-brand-gold-text dark:text-brand-gold shrink-0" size={16} />
                                        <span>{SITE_CONFIG.email}</span>
                                    </a>
                                </div>

                                <div className="pt-2">
                                    <Link
                                        href="/parcerias-publicas"
                                        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green dark:text-brand-gold-light hover:underline"
                                    >
                                        <span>Área para Municípios e RAPS/SUAS</span>
                                        <FaArrowRight aria-hidden="true" size={11} />
                                    </Link>
                                </div>
                            </div>

                            <EmergencyNotice compact />
                        </div>
                    </div>

                    {/* Box Completo de Emergência */}
                    <EmergencyNotice />

                    {/* Endereços Validados das Unidades (SSOT) */}
                    <div>
                        <div className="mb-8">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-text dark:text-brand-gold-light">
                                Endereços Oficiais
                            </span>
                            <h2 className="font-serif text-3xl font-bold text-brand-green dark:text-brand-offwhite mt-2">
                                Unidades Ativas da Rede Salomão
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {ACTIVE_UNITS.map((unit) => (
                                <UnitCard key={unit.slug} unit={unit} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
    );
}
