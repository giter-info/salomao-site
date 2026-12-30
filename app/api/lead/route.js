import { NextResponse } from "next/server";
import {
    buildContactMessage,
    buildLeadMessage,
    buildWhatsappUrl,
    WHATSAPP_NUMBER,
} from "@/app/config/whatsapp.config";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value, maxLength) {
    return String(value ?? "").trim().slice(0, maxLength);
}

function validateMarketing({ nome, empresa, email, telefone, lgpdAccepted }) {
    const errors = {};
    if (!String(nome ?? "").trim()) errors.nome = "Informe seu nome.";
    if (!String(empresa ?? "").trim()) errors.empresa = "Informe a empresa.";
    if (!EMAIL_PATTERN.test(String(email ?? "").trim())) errors.email = "Informe um e-mail válido.";
    if (String(telefone ?? "").replace(/\D/g, "").length < 10) errors.telefone = "Informe um telefone com DDD.";
    if (lgpdAccepted === false) {
        errors.lgpdAccepted = "É necessário aceitar a Política de Privacidade (LGPD) para continuar.";
    }
    return errors;
}

function validateContact({ nome, telefone, email, lgpdAccepted }) {
    const errors = {};
    if (!String(nome ?? "").trim()) errors.nome = "Informe seu nome.";
    if (String(telefone ?? "").replace(/\D/g, "").length < 10) {
        errors.telefone = "Informe um número de WhatsApp ou telefone válido com DDD.";
    }
    if (String(email ?? "").trim() && !EMAIL_PATTERN.test(String(email).trim())) {
        errors.email = "Informe um e-mail válido ou deixe o campo em branco.";
    }
    if (lgpdAccepted !== true) {
        errors.lgpdAccepted = "É necessário aceitar a Política de Privacidade (LGPD) para continuar.";
    }
    return errors;
}

async function forwardToWhatsAppCloud(body) {
    const token = process.env.WHATSAPP_CLOUD_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const to = process.env.WHATSAPP_LEAD_TO;
    if (!token || !phoneNumberId || !to) return { skipped: true };

    const response = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            messaging_product: "whatsapp",
            to,
            type: "text",
            text: { body },
        }),
    });

    if (!response.ok) {
        throw new Error(`WhatsApp Cloud API respondeu ${response.status}`);
    }
    return { sent: true };
}

export async function POST(request) {
    let data;
    try {
        data = await request.json();
    } catch {
        return NextResponse.json({ ok: false, error: "Payload inválido." }, { status: 400 });
    }

    const origin = data?.origin === "contato" ? "contato" : "marketing";

    if (origin === "contato") {
        const contact = {
            personaLabel: sanitize(data?.personaLabel || "Contato Geral", 80),
            nome: sanitize(data?.nome, 120),
            telefone: sanitize(data?.telefone, 30),
            email: sanitize(data?.email, 160),
            unidade: sanitize(data?.unidade, 160),
            mensagem: sanitize(data?.mensagem, 1000),
            lgpdAccepted: data?.lgpdAccepted === true,
        };

        const errors = validateContact(contact);
        if (Object.keys(errors).length > 0) {
            return NextResponse.json({ ok: false, errors }, { status: 422 });
        }

        const message = buildContactMessage(contact);
        try {
            await forwardToWhatsAppCloud(message);
        } catch (error) {
            console.error("[contato] falha ao encaminhar para WhatsApp Cloud API:", error.message);
        }

        return NextResponse.json({
            ok: true,
            whatsappUrl: buildWhatsappUrl(message, WHATSAPP_NUMBER),
        });
    }

    const lead = {
        nome: sanitize(data?.nome, 120),
        empresa: sanitize(data?.empresa, 120),
        email: sanitize(data?.email, 160),
        telefone: sanitize(data?.telefone, 30),
        mensagem: sanitize(data?.mensagem, 1000),
        lgpdAccepted: data?.lgpdAccepted,
    };

    const errors = validateMarketing(lead);
    if (Object.keys(errors).length > 0) {
        return NextResponse.json({ ok: false, errors }, { status: 422 });
    }

    const message = buildLeadMessage(lead);
    try {
        await forwardToWhatsAppCloud(message);
    } catch (error) {
        console.error("[lead] falha ao encaminhar para WhatsApp Cloud API:", error.message);
    }

    return NextResponse.json({
        ok: true,
        whatsappUrl: buildWhatsappUrl(message, WHATSAPP_NUMBER),
    });
}
