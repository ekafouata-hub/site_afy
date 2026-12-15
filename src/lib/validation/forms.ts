import { z } from "zod";

const phoneRegex = /^[+()\d\s.-]{6,24}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet (au moins 2 caractères).")
    .max(120, "Le nom ne doit pas dépasser 120 caractères."),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email valide.")
    .max(160),
  subject: z
    .string()
    .trim()
    .min(3, "Veuillez préciser l'objet de votre message.")
    .max(180),
  message: z
    .string()
    .trim()
    .min(15, "Votre message doit contenir au moins 15 caractères.")
    .max(4000, "Votre message ne doit pas dépasser 4000 caractères."),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Vous devez accepter le traitement de votre demande pour envoyer ce formulaire.",
    }),
  honeypot: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export const partnerFormSchema = z.object({
  organizationName: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer le nom de votre organisation.")
    .max(160),
  contactName: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer le nom de la personne responsable.")
    .max(120),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email professionnelle valide.")
    .max(160),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Veuillez saisir un numéro de téléphone valide.")
    .max(30),
  partnershipType: z.enum([
    "Partenariat technique et opérationnel",
    "Soutien financier / Bailleur de fonds",
    "Plaidoyer et coalition",
    "Coopération institutionnelle",
    "Autre collaboration",
  ]),
  message: z
    .string()
    .trim()
    .min(20, "Veuillez détailler votre proposition de partenariat (au moins 20 caractères).")
    .max(4000),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Votre consentement est requis pour transmettre cette proposition.",
    }),
  honeypot: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export const volunteerFormSchema = z.object({
  lastName: z.string().trim().min(2, "Nom requis.").max(80),
  firstName: z.string().trim().min(2, "Prénom requis.").max(80),
  email: z.string().trim().email("Adresse email invalide.").max(160),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Numéro de téléphone invalide.")
    .max(30),
  city: z.string().trim().min(2, "Veuillez préciser votre ville.").max(100),
  skills: z
    .string()
    .trim()
    .min(5, "Précisez vos compétences ou expériences.")
    .max(500),
  domainsOfInterest: z
    .array(z.string().trim().min(2).max(120))
    .min(1, "Sélectionnez au moins un domaine d'intérêt."),
  availability: z.enum([
    "Ponctuelle (événements / campagnes)",
    "Régulière (quelques heures par semaine)",
    "Temps plein / Mission dédiée",
    "À définir selon les besoins",
  ]),
  motivation: z
    .string()
    .trim()
    .min(20, "Merci de partager brièvement votre motivation (au moins 20 caractères).")
    .max(3000),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Vous devez accepter le traitement de votre candidature.",
    }),
  honeypot: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type PartnerFormInput = z.infer<typeof partnerFormSchema>;
export type VolunteerFormInput = z.infer<typeof volunteerFormSchema>;

