import nodemailer from "nodemailer";

export interface MailResult {
  sent: boolean;
  reason?: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

export async function sendPublisherInvitationEmail(input: {
  toEmail: string;
  toName: string;
  setupUrl: string;
}): Promise<MailResult> {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      reason:
        "Serveur SMTP non configuré dans .env.local (SMTP_HOST, SMTP_USER, SMTP_PASS). Utilisez le lien d'activation généré ci-dessous.",
    };
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER!.trim(),
      pass: process.env.SMTP_PASS!.trim(),
    },
  });

  const from =
    process.env.SMTP_FROM?.trim() ||
    `Action For Youth Rights (AFY) <${process.env.SMTP_USER!.trim()}>`;

  const subject =
    "Action For Youth Rights (AFY) — Définissez votre mot de passe d'accès aux publications";

  const text = [
    `Bonjour ${input.toName},`,
    "",
    "Le Super Administrateur d'Action For Youth Rights (AFY) vous a autorisé à gérer les publications de la rubrique Actualités du site officiel.",
    "",
    "Cliquez sur le lien ci-dessous (valable 72 heures) pour définir votre mot de passe de connexion :",
    input.setupUrl,
    "",
    "Une fois votre mot de passe défini, vous pourrez vous connecter depuis le bouton « Se connecter » en bas du site.",
    "",
    "Action For Youth Rights (AFY) — « AFY, pour chaque jeune »",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #19151d; max-width: 600px; margin: 0 auto; padding: 24px;">
      <p style="font-size: 12px; font-weight: bold; letter-spacing: 0.1em; text-transform: uppercase; color: #6f2187;">
        Action For Youth Rights (AFY)
      </p>
      <h1 style="font-size: 20px; color: #2b0938; margin-top: 8px;">
        Invitation à l'espace de publication Actualités
      </h1>
      <p style="font-size: 15px; line-height: 1.6;">
        Bonjour <strong>${escapeHtml(input.toName)}</strong>,
      </p>
      <p style="font-size: 15px; line-height: 1.6;">
        Vous avez été désigné(e) par le Super Administrateur d'AFY pour publier et mettre à jour les actualités sur le site officiel de l'organisation.
      </p>
      <p style="margin: 24px 0;">
        <a href="${escapeHtml(input.setupUrl)}" style="display: inline-block; background-color: #fc8a03; color: #ffffff; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 999px;">
          Définir mon mot de passe
        </a>
      </p>
      <p style="font-size: 13px; color: #524a5c;">
        Ce lien est valable 72 heures. Si le bouton ne fonctionne pas, copiez cette adresse dans votre navigateur :<br/>
        <span>${escapeHtml(input.setupUrl)}</span>
      </p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to: input.toEmail,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason:
        err instanceof Error
          ? `Erreur d'envoi SMTP : ${err.message}`
          : "Erreur inconnue lors de l'envoi SMTP.",
    };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
