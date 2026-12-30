import Link from "next/link";
import Breadcrumbs from "@/app/components/layout/Breadcrumbs";
import { SITE_CONFIG } from "@/app/config/site.config";

export const metadata = {
    title: "Política de Privacidade (LGPD)",
    description:
        "Política de Privacidade e Proteção de Dados Pessoais da Rede Salomão em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).",
};

export default function PrivacidadePage() {
    return (
        <>
            <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Política de Privacidade" }]} />

            <section className="bg-brand-green text-brand-offwhite py-14 sm:py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-light">
                        Governança e LGPD
                    </span>
                    <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mt-2">
                        Política de Privacidade e Proteção de Dados
                    </h1>
                    <p className="text-brand-offwhite/80 text-sm sm:text-base mt-3">
                        Última atualização: Dezembro de 2026 · Em conformidade com a Lei nº 13.709/2018 (LGPD).
                    </p>
                </div>
            </section>

            <section className="bg-brand-offwhite dark:bg-brand-green-dark py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="surface-card p-8 sm:p-12 space-y-8 text-brand-ink/85 dark:text-brand-offwhite/85 leading-relaxed">
                        <div className="space-y-3">
                            <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                1. Compromisso com a Privacidade e o Sigilo
                            </h2>
                            <p>
                                A <strong>{SITE_CONFIG.name}</strong> trata com máximo respeito, sigilo e responsabilidade os dados pessoais de familiares, responsáveis, gestores públicos, parceiros e visitantes que utilizam o portal <strong>redesalomao.com.br</strong>. Esta Política descreve como coletamos, utilizamos e protegemos suas informações nos termos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
                            </p>
                        </div>

                        <div className="space-y-3">
                            <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                2. Quais dados coletamos e para qual finalidade
                            </h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>
                                    <strong>Formulários de Contato e Triagem:</strong> nome, telefone/WhatsApp, e-mail (quando fornecido), unidade/cidade de interesse, perfil de contato e mensagem. Utilizamos esses dados exclusivamente para responder à sua solicitação de informações, agendar visitas técnicas ou encaminhar atendimento assistencial/institucional.
                                </li>
                                <li>
                                    <strong>Comunicação via WhatsApp:</strong> ao clicar nos botões de atendimento ou enviar formulários, o conteúdo é estruturado para iniciar conversa direta pelo canal oficial da Rede Salomão ({SITE_CONFIG.phoneDisplay}). Recomendamos não enviar prontuários médicos completos ou documentos sensíveis diretamente pelo formulário web; informações clínicas detalhadas são tratadas em etapa posterior, diretamente com a equipe técnica sob sigilo profissional.
                                </li>
                                <li>
                                    <strong>Dados de Navegação e Cookies Analíticos:</strong> podemos utilizar métricas agregadas de acesso (como Google Analytics) e armazenamento local do navegador (<code>localStorage</code>) para lembrar sua preferência de tema claro/escuro e melhorar continuamente a acessibilidade e o desempenho do site.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                3. Bases Legais do Tratamento
                            </h2>
                            <p>
                                O tratamento de dados pessoais ocorre com fundamento no <strong>consentimento do titular</strong> (art. 7º, I da LGPD), na <strong>execução de procedimentos preliminares relacionados a contrato ou acolhimento</strong> (art. 7º, V) e, quando aplicável, no <strong>cumprimento de obrigação legal ou regulatória</strong> perante órgãos de saúde e assistência social (RAPS/SUS e SUAS).
                            </p>
                        </div>

                        <div className="space-y-3">
                            <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                4. Compartilhamento e Segurança
                            </h2>
                            <p>
                                A Rede Salomão <strong>não comercializa, aluga ou cede</strong> dados pessoais a terceiros para fins publicitários. O compartilhamento ocorre apenas quando estritamente necessário para a prestação do atendimento solicitado (por exemplo, provedores de mensageria/WhatsApp e infraestrutura de hospedagem sob padrões adequados de segurança) ou por determinação legal.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                5. Direitos do Titular dos Dados
                            </h2>
                            <p>
                                Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento: confirmação da existência de tratamento, acesso aos dados, correção de informações incompletas ou desatualizadas, revogação do consentimento ou eliminação dos dados tratados com base no consentimento.
                            </p>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-brand-divider dark:border-brand-gold/25">
                            <h2 className="font-serif text-2xl font-bold text-brand-green dark:text-brand-gold-light">
                                6. Canal de Contato do Encarregado (DPO)
                            </h2>
                            <p>
                                Para exercer seus direitos ou esclarecer dúvidas sobre esta Política de Privacidade, entre em contato pelo e-mail{" "}
                                <a
                                    href={`mailto:${SITE_CONFIG.email}`}
                                    className="font-bold text-brand-green dark:text-brand-gold-light underline"
                                >
                                    {SITE_CONFIG.email}
                                </a>{" "}
                                ou pela nossa{" "}
                                <Link href="/contato" className="font-bold text-brand-green dark:text-brand-gold-light underline">
                                    página de Contato
                                </Link>
                                .
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
