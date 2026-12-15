/**
 * Schémas Sanity prêts pour le branchement d'un studio Sanity v3+.
 * Aucune connexion active n'est effectuée tant que SANITY_PROJECT_ID et SANITY_DATASET
 * ne sont pas renseignés dans l'environnement serveur.
 */

export const sanitySchemaDefinitions = [
  {
    name: "organizationSettings",
    title: "Identité institutionnelle AFY",
    type: "document",
    fields: [
      { name: "name", title: "Nom complet", type: "string" },
      { name: "motto", title: "Devise officielle", type: "string" },
      { name: "missionOfficial", title: "Mission officielle", type: "text" },
      { name: "visionOfficial", title: "Vision officielle", type: "text" },
      { name: "logo", title: "Logo officiel", type: "image" },
      { name: "headquarters", title: "Siège", type: "string" },
      { name: "email", title: "Email", type: "string" },
      { name: "phone", title: "Téléphone / WhatsApp", type: "string" },
      { name: "socialLinks", title: "Réseaux sociaux", type: "object", fields: [
        { name: "facebook", type: "url" },
        { name: "linkedin", type: "url" },
        { name: "instagram", type: "url" },
      ]},
    ],
  },
  {
    name: "governanceMember",
    title: "Membre de gouvernance & équipe",
    type: "document",
    fields: [
      { name: "name", title: "Nom complet", type: "string" },
      { name: "role", title: "Fonction", type: "string" },
      { name: "bio", title: "Biographie", type: "text" },
      { name: "competencies", title: "Compétences", type: "array", of: [{ type: "string" }] },
      { name: "photo", title: "Portrait", type: "image" },
      { name: "order", title: "Ordre d'affichage", type: "number" },
    ],
  },
  {
    name: "interventionDomain",
    title: "Domaine d'intervention",
    type: "document",
    fields: [
      { name: "title", title: "Titre", type: "string" },
      { name: "slug", title: "Slug", type: "slug" },
      { name: "editorialSummary", title: "Résumé éditorial", type: "text" },
      { name: "institutionalContext", title: "Contexte institutionnel", type: "text" },
      { name: "coverImage", title: "Visuel", type: "image" },
    ],
  },
  {
    name: "project",
    title: "Projet",
    type: "document",
    fields: [
      { name: "title", title: "Nom du projet", type: "string" },
      { name: "acronym", title: "Acronyme", type: "string" },
      { name: "slug", title: "Slug", type: "slug" },
      { name: "status", title: "Statut de publication", type: "string", options: { list: ["draft", "published"] } },
      { name: "summary", title: "Résumé", type: "text" },
      { name: "detailedDescription", title: "Description détaillée", type: "array", of: [{ type: "block" }] },
      { name: "objectives", title: "Objectifs", type: "array", of: [{ type: "string" }] },
      { name: "localities", title: "Localités", type: "array", of: [{ type: "string" }] },
      { name: "startDate", title: "Date de début", type: "string" },
      { name: "endDate", title: "Date de fin", type: "string" },
      { name: "duration", title: "Durée", type: "string" },
      { name: "beneficiarySummary", title: "Associations bénéficiaires", type: "text" },
      { name: "donors", title: "Bailleurs", type: "array", of: [{ type: "string" }] },
      { name: "partners", title: "Partenaires", type: "array", of: [{ type: "string" }] },
      { name: "gallery", title: "Galerie", type: "array", of: [{ type: "image" }] },
    ],
  },
  {
    name: "newsArticle",
    title: "Actualité / Publication",
    type: "document",
    fields: [
      { name: "title", title: "Titre", type: "string" },
      { name: "slug", title: "Slug", type: "slug" },
      { name: "category", title: "Catégorie", type: "string" },
      { name: "status", title: "Statut", type: "string", options: { list: ["draft", "published"] } },
      { name: "publishedAt", title: "Date de publication", type: "datetime" },
      { name: "author", title: "Auteur", type: "string" },
      { name: "coverImage", title: "Image de couverture", type: "image" },
      { name: "excerpt", title: "Chapô", type: "text" },
      { name: "content", title: "Contenu", type: "array", of: [{ type: "block" }] },
    ],
  },
  {
    name: "partnerEntity",
    title: "Bailleur ou Partenaire",
    type: "document",
    fields: [
      { name: "name", title: "Nom", type: "string" },
      { name: "kind", title: "Catégorie", type: "string", options: { list: ["donor", "partner"] } },
      { name: "logo", title: "Logo officiel", type: "image" },
      { name: "websiteUrl", title: "Site officiel", type: "url" },
    ],
  },
  {
    name: "galleryMedia",
    title: "Média Galerie",
    type: "document",
    fields: [
      { name: "title", title: "Titre", type: "string" },
      { name: "category", title: "Catégorie", type: "string" },
      { name: "image", title: "Photographie", type: "image" },
      { name: "altText", title: "Texte alternatif", type: "string" },
      { name: "caption", title: "Légende", type: "string" },
      { name: "rightsCleared", title: "Droits à l'image validés", type: "boolean" },
    ],
  },
];

