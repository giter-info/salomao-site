"use client";
import { useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaBullhorn, FaChartLine, FaSearch, FaUsers, FaWhatsapp } from "react-icons/fa";
import GoldMesh from "@/app/components/layout/GoldMesh";
import { buildWhatsappUrl } from "@/app/config/whatsapp.config";
import { EVENTS, trackEvent } from "@/app/config/analytics.config";

const AGENDAR_URL = buildWhatsappUrl("Olá! Gostaria de agendar uma reunião sobre soluções B2B da Marketing Salomão.");

const SOLUCOES = [
    {
        icon: FaSearch,
        titulo: "Estratégia & Posicionamento",
        texto: "Diagnóstico, posicionamento de marca e plano de crescimento alinhado ao momento da sua empresa.",
    },
    {
        icon: FaBullhorn,
        titulo: "Autoridade & Conteúdo",
        texto: "Conteúdo institucional, reputação digital e presença consistente para consolidar autoridade no setor.",
    },
    {
        icon: FaChartLine,
        titulo: "Performance & Resultados",
        texto: "Campanhas orientadas a métricas, funis de conversão e acompanhamento contínuo de indicadores.",
    },
    {
        icon: FaUsers,
        titulo: "Expansão de Mercado",
        texto: "Aquisição qualificada de clientes e suporte à expansão comercial da sua operação B2B.",
    },
];

export default function MarketingClient() {
    const [form, setForm] = useState({
        nome: "",
        empresa: "",
        email: "",
        telefone: "",
        mensagem: "",
        lgpdAccepted: false,
    });
    const [status, setStatus] = useState("idle");
    const [errors, setErrors] = useState({});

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
        try {
            const response = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ origin: "marketing", ...form }),
            });
            const result = await response.json();

            if (!response.ok || !result.ok) {
                setErrors(result.errors || {});
                setStatus("error");
                return;
            }

            window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
            trackEvent(EVENTS.leadSubmit, { form: "marketing-salomao", empresa: form.empresa });
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    };

    const inputClass =
        "w-full rounded-xl border border-brand-divider dark:border-brand-gold/25 bg-brand-offwhite/60 dark:bg-brand-green-dark px-4 py-3 text-sm text-brand-ink dark:text-brand-offwhite placeholder:text-brand-ink/45 dark:placeholder:text-brand-offwhite/45 focus:outline-none focus:ring-2 focus:ring-brand-gold";

    return (
        <div className="bg-brand-offwhite dark:bg-brand-green-dark">
            {/* Hero B2B */}
            <section className="relative bg-brand-green text-brand-offwhite py-20 sm:py-24 overflow-hidden">
                <GoldMesh />
                <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                    <span className="inline-block text-brand-gold-light font-bold uppercase tracking-[0.25em] text-xs sm:text-sm mb-4">
                        Ecossistema Corporativo B2B · Marketing Salomão
                    </span>
                    <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white leading-tight mb-6">
                        Potencialize sua empresa com marketing corporativo
                    </h1>
                    <p className="text-brand-offwhite/85 text-base sm:text-xl leading-relaxed max-w-3xl mx-auto">
                        Estratégias de marketing B2B focadas em posicionamento, autoridade institucional e expansão sustentável de mercado.
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center mt-10">
                        <a href="#solicitar-proposta" className="btn-primary text-sm sm:text-base px-8">
                            <span>Solicitar proposta</span>
                            <FaArrowRight aria-hidden="true" size={14} />
                        </a>
                        <a
                            href={AGENDAR_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-dark text-sm sm:text-base px-8"
                        >
                            <FaWhatsapp aria-hidden="true" size={17} />
                            <span>Agendar reunião</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Soluções */}
            <section className="py-20">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <span className="text-brand-gold-text dark:text-brand-gold-light font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">
                            Soluções B2B
                        </span>
                        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-green dark:text-brand-offwhite mt-3">
                            Do diagnóstico à expansão comercial
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SOLUCOES.map(({ icon: Icon, titulo, texto }) => (
                            <div key={titulo} className="surface-card p-7">
                                <span className="w-12 h-12 rounded-xl bg-brand-green/10 dark:bg-brand-gold/15 text-brand-green dark:text-brand-gold-light flex items-center justify-center mb-5 text-xl">
                                    <Icon aria-hidden="true" />
                                </span>
                                <h3 className="font-serif text-lg font-bold text-brand-green dark:text-brand-offwhite mb-2">
                                    {titulo}
                                </h3>
                                <p className="text-brand-ink/80 dark:text-brand-offwhite/80 text-sm leading-relaxed">
                                    {texto}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Formulário de Proposta Comercial */}
            <section id="solicitar-proposta" className="py-20 scroll-mt-24 border-t border-brand-divider dark:border-brand-gold/20">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-10">
                        <span className="text-brand-gold-text dark:text-brand-gold-light font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">
                            Atendimento Comercial B2B
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green dark:text-brand-offwhite mt-3 mb-3">
                            Solicite uma proposta personalizada
                        </h2>
                        <p className="text-brand-ink/75 dark:text-brand-offwhite/80 text-sm sm:text-base">
                            Preencha os dados da sua empresa para iniciar uma conversa objetiva com nosso time.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="surface-card p-8 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="mk-nome" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                    Nome *
                                </label>
                                <input
                                    id="mk-nome"
                                    name="nome"
                                    value={form.nome}
                                    onChange={handleChange}
                                    required
                                    autoComplete="name"
                                    className={inputClass}
                                    placeholder="Seu nome"
                                />
                                {errors.nome && <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-300" role="alert">{errors.nome}</p>}
                            </div>
                            <div>
                                <label htmlFor="mk-empresa" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                    Empresa *
                                </label>
                                <input
                                    id="mk-empresa"
                                    name="empresa"
                                    value={form.empresa}
                                    onChange={handleChange}
                                    required
                                    autoComplete="organization"
                                    className={inputClass}
                                    placeholder="Nome da empresa"
                                />
                                {errors.empresa && <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-300" role="alert">{errors.empresa}</p>}
                            </div>
                            <div>
                                <label htmlFor="mk-email" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                    E-mail corporativo *
                                </label>
                                <input
                                    id="mk-email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                    className={inputClass}
                                    placeholder="voce@empresa.com.br"
                                />
                                {errors.email && <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-300" role="alert">{errors.email}</p>}
                            </div>
                            <div>
                                <label htmlFor="mk-telefone" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                    WhatsApp / Telefone *
                                </label>
                                <input
                                    id="mk-telefone"
                                    name="telefone"
                                    value={form.telefone}
                                    onChange={handleChange}
                                    required
                                    autoComplete="tel"
                                    className={inputClass}
                                    placeholder="(47) 99999-9999"
                                />
                                {errors.telefone && <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-300" role="alert">{errors.telefone}</p>}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="mk-mensagem" className="block text-sm font-semibold text-brand-green dark:text-brand-offwhite mb-1.5">
                                Como podemos ajudar sua empresa?
                            </label>
                            <textarea
                                id="mk-mensagem"
                                name="mensagem"
                                value={form.mensagem}
                                onChange={handleChange}
                                rows={4}
                                className={inputClass}
                                placeholder="Conte brevemente seu objetivo comercial ou de posicionamento"
                            />
                        </div>

                        <div>
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="lgpdAccepted"
                                    checked={form.lgpdAccepted}
                                    onChange={handleChange}
                                    required
                                    className="mt-1 w-5 h-5 rounded accent-brand-green shrink-0"
                                />
                                <span className="text-xs sm:text-sm text-brand-ink/80 dark:text-brand-offwhite/85 leading-relaxed">
                                    Concordo com o tratamento dos meus dados conforme a{" "}
                                    <Link href="/privacidade" className="font-bold text-brand-green dark:text-brand-gold-light underline">
                                        Política de Privacidade (LGPD)
                                    </Link>
                                    . *
                                </span>
                            </label>
                            {errors.lgpdAccepted && (
                                <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-300" role="alert">
                                    {errors.lgpdAccepted}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="btn-primary w-full py-4 text-sm sm:text-base"
                        >
                            <span>{status === "loading" ? "Enviando..." : "Enviar solicitação pelo WhatsApp"}</span>
                            <FaArrowRight aria-hidden="true" size={14} />
                        </button>

                        {status === "error" && !Object.keys(errors).length && (
                            <p className="text-center text-sm text-red-700 dark:text-red-300" role="alert">
                                Não foi possível processar agora. Tente novamente ou fale diretamente pelo WhatsApp.
                            </p>
                        )}
                        {status === "sent" && (
                            <p className="text-center text-sm text-brand-green dark:text-brand-gold-light font-semibold" role="status">
                                Solicitação preparada — conclua o envio no WhatsApp que foi aberto.
                            </p>
                        )}
                    </form>
                </div>
            </section>
        </div>
    );
}
