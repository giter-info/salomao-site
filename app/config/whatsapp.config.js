import { SITE_CONFIG } from "@/app/config/site.config";

export const WHATSAPP_NUMBER = SITE_CONFIG.phoneRaw;
export const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Rede Salomão e gostaria de conversar com a equipe de acolhimento.";

export function buildWhatsappUrl(message = WHATSAPP_MESSAGE, phone = WHATSAPP_NUMBER) {
    return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
}

export function buildLeadMessage({ nome, empresa, email, telefone, mensagem }) {
    return [
        "*Nova solicitação — Marketing Salomão (B2B)*",
        "",
        `*Nome:* ${nome}`,
        `*Empresa:* ${empresa}`,
        `*E-mail:* ${email}`,
        `*Telefone:* ${telefone}`,
        `*Mensagem:* ${mensagem || "-"}`,
    ].join("\n");
}

export function buildContactMessage({ personaLabel, nome, telefone, email, unidade, mensagem }) {
    return [
        `*Novo contato via site — ${personaLabel}*`,
        "",
        `*Nome:* ${nome}`,
        `*WhatsApp/Telefone:* ${telefone}`,
        email ? `*E-mail:* ${email}` : null,
        unidade ? `*Unidade / Cidade:* ${unidade}` : null,
        `*Mensagem:* ${mensagem || "-"}`,
    ]
        .filter(Boolean)
        .join("\n");
}

export function buildTriageMessage({ needLabel, cityLabel, profileLabel }) {
    return [
        "*Triagem Inicial — Site Rede Salomão*",
        "",
        `*Necessidade:* ${needLabel}`,
        `*Cidade / Região:* ${cityLabel}`,
        `*Perfil:* ${profileLabel}`,
        "",
        "Gostaria de orientações sobre o acolhimento adequado.",
    ].join("\n");
}
