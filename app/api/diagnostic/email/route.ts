import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import {
  NICE_AREA_LABELS,
  PROPERTY_TYPE_LABELS,
  STANDING_LABELS,
  type DiagnosticInput,
  type DiagnosticResult,
} from "@/lib/types/diagnostic";
import { PACKS } from "@/lib/packs";
import { getClientIp, isAllowedOrigin, isRateLimited } from "@/lib/rateLimit";
import { SITE, SITE_URL } from "@/lib/site";

const SEND_ERROR = `Impossible d'envoyer l'estimation par e-mail. Merci de nous écrire directement à ${SITE.email}.`;

/**
 * Route POST /api/diagnostic/email
 *
 * Envoie par email au propriétaire le récapitulatif de l'estimation
 * qu'il vient d'obtenir sur /diagnostic. Reçoit {input, result}, valide
 * le body, compose un HTML on-brand et envoie via Resend.
 *
 * Dev fallback : si RESEND_API_KEY n'est pas configurée, on simule
 * un succès pour ne pas bloquer les tests UI locaux.
 */

const rangeSchema = z.object({
  min: z.number(),
  central: z.number(),
  max: z.number(),
});

const payloadSchema = z.object({
  input: z.object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    email: z.string().trim().email(),
    propertyType: z.enum([
      "studio",
      "t1",
      "t2",
      "t3",
      "t4-plus",
      "maison",
      "villa",
    ]),
    area: z.enum([
      "vieux-nice",
      "carre-or",
      "promenade",
      "port",
      "liberation",
      "mont-boron",
      "cimiez",
      "fabron",
      "saint-jean-angely",
      "californie",
      "riquier",
      "magnan",
      "saint-roch",
      "autre-nice",
      "saint-laurent-var",
      "villefranche",
      "beaulieu",
      "cap-ail",
    ]),
    standing: z.enum([
      "standard",
      "bon",
      "haut",
      "tres-haut",
      "exceptionnel",
    ]),
    surfaceSqm: z.number().int().min(15).max(500),
  }),
  result: z.object({
    revenuMensuelEstime: rangeSchema,
    revenuAnnuelEstime: rangeSchema,
    tauxOccupationEstime: z.number(),
    adrEstime: z.number(),
    commissionHL: z.union([z.literal(25), z.literal(28), z.literal(30)]),
    revenuNetProprietaire: rangeSchema,
    packRecommande: z.enum(["essentiel", "premium", "signature"]),
    raisonPackRecommande: z.string(),
    pointsForts: z.array(z.string()),
    optimisationsPossibles: z.array(z.string()),
    justification: z.string(),
  }),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtEur(value: number): string {
  return `${Math.round(value).toLocaleString("fr-FR")} EUR`;
}

function renderHtml(
  input: Pick<
    DiagnosticInput,
    "firstName" | "lastName" | "propertyType" | "area" | "standing" | "surfaceSqm"
  >,
  result: DiagnosticResult,
): string {
  const pack = PACKS.find((p) => p.id === result.packRecommande);
  const packName = pack ? pack.name : result.packRecommande;

  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <title>Votre estimation Cap Rivage</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FAF5EF;color:#0B1E46;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FAF5EF;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border:1px solid #E6DCCB;">
            <tr>
              <td style="padding:36px 40px 24px 40px;border-bottom:1px solid #E6DCCB;">
                <p style="margin:0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#00359B;">Cap Rivage · Votre estimation</p>
                <h1 style="margin:14px 0 0 0;font-family:Montserrat,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:30px;color:#0B1E46;">Bonjour ${escapeHtml(input.firstName)},</h1>
                <p style="margin:12px 0 0 0;font-size:14px;line-height:1.7;color:#3A4868;">Voici le récapitulatif de l&rsquo;estimation de rentabilité locative que vous venez d&rsquo;obtenir sur ${SITE.domain}. Estimation indicative basée sur les données Airbtics 2025 et les caractéristiques déclarées de votre bien.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 40px 8px 40px;">
                <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Revenu mensuel central estimé</p>
                <p style="margin:0;font-family:Montserrat,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:44px;color:#00359B;letter-spacing:-0.02em;">${fmtEur(result.revenuMensuelEstime.central)}</p>
                <p style="margin:8px 0 0 0;font-size:13px;color:#3A4868;">Fourchette indicative : ${fmtEur(result.revenuMensuelEstime.min)} à ${fmtEur(result.revenuMensuelEstime.max)} brut mensuel</p>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 40px 20px 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;width:50%;">Taux d'occupation estimé</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${result.tauxOccupationEstime} %</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Prix moyen par nuit</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${fmtEur(result.adrEstime)} par nuit</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Revenu annuel brut</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${fmtEur(result.revenuAnnuelEstime.central)}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Revenu net propriétaire</td>
                    <td style="padding:8px 0;font-size:14px;color:#0B1E46;">${fmtEur(result.revenuNetProprietaire.central)} après commission ${result.commissionHL} %</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0 40px;">
                <div style="height:1px;background:#E6DCCB;"></div>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 40px;">
                <p style="margin:0 0 8px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Pourquoi cette estimation</p>
                <p style="margin:0;font-size:14px;line-height:1.7;color:#3A4868;">${escapeHtml(result.justification)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 40px 24px 40px;">
                <p style="margin:0 0 10px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Les atouts de votre bien</p>
                <ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.7;color:#3A4868;">
                  ${result.pointsForts.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 40px 24px 40px;">
                <p style="margin:0 0 10px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Comment aller plus loin</p>
                <ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.7;color:#3A4868;">
                  ${result.optimisationsPossibles.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
                </ul>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 40px;background-color:#00359B;color:#FFFFFF;">
                <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#9FDDFF;">Notre recommandation</p>
                <p style="margin:0 0 8px 0;font-family:Montserrat,-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-weight:700;font-size:26px;color:#FFFFFF;">Formule ${escapeHtml(packName)}</p>
                <p style="margin:0 0 14px 0;font-size:13px;color:#DCE8FF;">Commission de ${result.commissionHL} % sur les revenus du bien.</p>
                <p style="margin:0;font-size:14px;line-height:1.7;color:#DCE8FF;">${escapeHtml(result.raisonPackRecommande)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 40px 32px 40px;">
                <p style="margin:0 0 16px 0;font-size:14px;line-height:1.7;color:#3A4868;">Souhaitez-vous en discuter avec l&rsquo;un des fondateurs&nbsp;? Nous programmons volontiers un rendez-vous pour analyser votre bien en détail et affiner cette estimation.</p>
                <a href="${SITE_URL}/contact" style="display:inline-block;background-color:#FD674C;color:#0B1E46;padding:14px 26px;border-radius:999px;font-size:15px;text-decoration:none;font-weight:700;">Prendre rendez-vous</a>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 40px 28px 40px;border-top:1px solid #E6DCCB;">
                <p style="margin:0;font-size:11px;line-height:1.7;color:#888;">Cette estimation est indicative et non contractuelle. Bien analysé&nbsp;: ${escapeHtml(PROPERTY_TYPE_LABELS[input.propertyType])} de ${input.surfaceSqm} m² à ${escapeHtml(NICE_AREA_LABELS[input.area])}, standing ${escapeHtml(STANDING_LABELS[input.standing].toLowerCase())}. Le revenu réel dépend de nombreux facteurs (qualité de la gestion, photos, prix, saisonnalité effective).</p>
              </td>
            </tr>
          </table>
          <p style="margin:20px 0 0 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#00359B;">Cap Rivage · Conciergerie · Nice</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderText(
  input: Pick<DiagnosticInput, "firstName" | "propertyType" | "area">,
  result: DiagnosticResult,
): string {
  return [
    `Bonjour ${input.firstName},`,
    "",
    "Voici le récapitulatif de votre estimation Cap Rivage :",
    "",
    `Revenu mensuel central estimé : ${fmtEur(result.revenuMensuelEstime.central)}`,
    `Fourchette : ${fmtEur(result.revenuMensuelEstime.min)} à ${fmtEur(result.revenuMensuelEstime.max)}`,
    `Taux d'occupation estimé      : ${result.tauxOccupationEstime} %`,
    `Prix moyen par nuit           : ${fmtEur(result.adrEstime)}`,
    `Revenu annuel brut            : ${fmtEur(result.revenuAnnuelEstime.central)}`,
    `Revenu net propriétaire       : ${fmtEur(result.revenuNetProprietaire.central)} (commission ${result.commissionHL} %)`,
    `Formule recommandée           : ${result.packRecommande}`,
    "",
    "Justification",
    "-------------",
    result.justification,
    "",
    "Bien analysé : " + PROPERTY_TYPE_LABELS[input.propertyType] + " à " + NICE_AREA_LABELS[input.area],
    "",
    `Souhaitez-vous en discuter ? Répondez à ce mail ou prenez rendez-vous via ${SITE.domain}/contact.`,
    "",
    "Cap Rivage · Conciergerie · Nice",
  ].join("\n");
}

export async function POST(request: Request) {
  // Anti-CSRF léger : on refuse les requêtes provenant d'une autre origine.
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Origine non autorisée." },
      { status: 403 },
    );
  }

  // Rate limit : 3 envois par IP toutes les 5 minutes (protection anti-spam).
  const ip = getClientIp(request);
  if (
    isRateLimited(`diag-email:${ip}`, {
      windowMs: 5 * 60_000,
      maxHits: 3,
    })
  ) {
    return NextResponse.json(
      { error: "Trop d'envois récents. Merci de réessayer dans quelques minutes." },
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

  const parsed = payloadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données incomplètes pour l'envoi de l'estimation." },
      { status: 400 },
    );
  }

  const { input, result } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? SITE.email;
  const teamEmail = process.env.RESEND_TO_EMAIL ?? SITE.email;

  // Même règle que pour /api/contact : succès simulé en local seulement.
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[api/diagnostic/email] RESEND_API_KEY manquante : succès simulé, e-mail non envoyé.",
        { email: input.email },
      );
      return NextResponse.json({ success: true, dev: true });
    }
    return NextResponse.json(
      {
        error: `L'envoi par e-mail n'est pas encore actif. Votre estimation reste affichée sur cette page ; pour en parler, écrivez-nous à ${SITE.email}.`,
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const subject = `Votre estimation Cap Rivage · ${fmtEur(result.revenuMensuelEstime.central)} par mois`;

    const sendResult = await resend.emails.send({
      from: `Cap Rivage <${fromEmail}>`,
      to: [input.email],
      bcc: [teamEmail],
      replyTo: teamEmail,
      subject,
      html: renderHtml(input, result),
      text: renderText(input, result),
    });

    if (sendResult.error) {
      if (process.env.NODE_ENV !== "production") {
        console.error("[api/diagnostic/email] Resend error", sendResult.error);
      }
      return NextResponse.json(
        {
          error: SEND_ERROR,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, id: sendResult.data?.id });
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("[api/diagnostic/email] unexpected error", error);
    }
    return NextResponse.json(
      {
        error: SEND_ERROR,
      },
      { status: 500 },
    );
  }
}
