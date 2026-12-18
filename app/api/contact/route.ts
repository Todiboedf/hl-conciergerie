import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { getClientIp, isAllowedOrigin, isRateLimited } from "@/lib/rateLimit";
import { SITE } from "@/lib/site";

/**
 * Route POST /api/contact
 *
 * Reçoit les demandes du formulaire de contact du site, les valide
 * avec zod, puis envoie un email HTML à l'adresse de l'équipe Cap Rivage via
 * Resend. Le reply-to est celui du contact pour qu'une simple réponse
 * depuis la boîte équipe arrive directement au prospect.
 *
 * Dev fallback : si RESEND_API_KEY n'est pas configurée (cas pendant
 * le développement local avant mise en production), on log un warning
 * et on renvoie success=true pour que l'UI reste testable localement.
 */

const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Le prénom est requis")
    .max(80, "Prénom trop long"),
  lastName: z
    .string()
    .trim()
    .min(1, "Le nom est requis")
    .max(80, "Nom trop long"),
  email: z.string().trim().email("Adresse e-mail invalide"),
  phone: z
    .string()
    .trim()
    .max(40, "Téléphone trop long")
    .optional()
    .or(z.literal("")),
  propertyType: z.enum(["appartement", "maison", "villa"], {
    message: "Type de bien invalide",
  }),
  location: z
    .string()
    .trim()
    .min(1, "La localisation est requise")
    .max(160, "Localisation trop longue"),
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser votre demande (10 caractères minimum)")
    .max(4000, "Message trop long"),
  rgpd: z.literal(true, {
    message: "Vous devez accepter la politique de confidentialité",
  }),
});

export type ContactPayload = z.infer<typeof contactSchema>;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHtmlEmail(data: ContactPayload): string {
  const propertyTypeLabel = {
    appartement: "Appartement",
    maison: "Maison",
    villa: "Villa",
  }[data.propertyType];

  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <title>Nouvelle demande de contact · Cap Rivage</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FAF5EF;color:#0B1E46;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FAF5EF;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E6DCCB;border-radius:16px;">
            <tr>
              <td style="padding:36px 40px 24px 40px;border-bottom:1px solid #E6DCCB;">
                <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#00359B;">Cap Rivage</p>
                <h1 style="margin:12px 0 0 0;font-family:Montserrat,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:26px;color:#0B1E46;">Nouvelle demande de contact</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;width:42%;">Contact</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Email</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;"><a href="mailto:${escapeHtml(data.email)}" style="color:#00359B;text-decoration:none;">${escapeHtml(data.email)}</a></td>
                  </tr>
                  ${
                    data.phone
                      ? `<tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Téléphone</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${escapeHtml(data.phone)}</td>
                  </tr>`
                      : ""
                  }
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Type de bien</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${escapeHtml(propertyTypeLabel)}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Localisation</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${escapeHtml(data.location)}</td>
                  </tr>
                </table>
                <div style="margin:28px 0 12px 0;height:1px;background:#E6DCCB;"></div>
                <p style="margin:0 0 8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Message</p>
                <p style="margin:0;font-size:15px;line-height:1.7;color:#0B1E46;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 40px 32px 40px;border-top:1px solid #E6DCCB;">
                <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Répondre directement à ce message pour contacter le prospect.</p>
              </td>
            </tr>
          </table>
          <p style="margin:20px 0 0 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#3A4868;">Cap Rivage · Conciergerie · Nice</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderPlainTextEmail(data: ContactPayload): string {
  const propertyTypeLabel = {
    appartement: "Appartement",
    maison: "Maison",
    villa: "Villa",
  }[data.propertyType];

  return [
    "Cap Rivage · Nouvelle demande de contact",
    "",
    `Contact      : ${data.firstName} ${data.lastName}`,
    `Email        : ${data.email}`,
    data.phone ? `Téléphone    : ${data.phone}` : null,
    `Type de bien : ${propertyTypeLabel}`,
    `Localisation : ${data.location}`,
    "",
    "Message",
    "-------",
    data.message,
    "",
    "Répondre directement à ce message pour contacter le prospect.",
  ]
    .filter(Boolean)
    .join("\n");
}

const SEND_ERROR = `Une erreur est survenue lors de l'envoi du message. Merci de réessayer ou de nous écrire directement à ${SITE.email}.`;

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Origine non autorisée." },
      { status: 403 },
    );
  }

  // Rate limit : 5 envois par IP toutes les 10 minutes pour le formulaire
  // de contact (anti-spam léger).
  const ip = getClientIp(request);
  if (
    isRateLimited(`contact:${ip}`, { windowMs: 10 * 60_000, maxHits: 5 })
  ) {
    return NextResponse.json(
      { error: "Trop de demandes récentes. Merci de réessayer dans quelques minutes." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps de requête invalide" },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error:
          firstIssue?.message ??
          "Champs manquants ou invalides dans le formulaire",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? SITE.email;
  const toEmail = process.env.RESEND_TO_EMAIL ?? SITE.email;

  // Sans clé Resend, aucun e-mail ne part.
  // En local, on simule un succès pour tester l'interface.
  // En ligne, on le dit au visiteur : pas de faux « message envoyé ».
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[api/contact] RESEND_API_KEY manquante : succès simulé, e-mail non envoyé.",
        { firstName: data.firstName, email: data.email },
      );
      return NextResponse.json({ success: true, dev: true });
    }
    return NextResponse.json(
      {
        error: `Notre formulaire n'est pas encore relié à notre messagerie. Écrivez-nous directement à ${SITE.email}.`,
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const subject = `Nouvelle demande · ${data.firstName} ${data.lastName} · ${data.location}`;

    const result = await resend.emails.send({
      from: `Cap Rivage <${fromEmail}>`,
      to: [toEmail],
      replyTo: data.email,
      subject,
      html: renderHtmlEmail(data),
      text: renderPlainTextEmail(data),
    });

    if (result.error) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[api/contact] Resend error", result.error);
      }
      return NextResponse.json(
        {
          error: SEND_ERROR,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, id: result.data?.id });
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/contact] unexpected error", error);
    }
    return NextResponse.json(
      {
        error: SEND_ERROR,
      },
      { status: 500 },
    );
  }
}
