import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

function readSrc(relPath) {
  return fs.readFileSync(path.join(root, relPath), "utf8");
}

test("Toutes les pages requises existent dans src/app", () => {
  const requiredPages = [
    "src/app/page.tsx",
    "src/app/a-propos/page.tsx",
    "src/app/domaines/page.tsx",
    "src/app/projets/page.tsx",
    "src/app/projets/[slug]/page.tsx",
    "src/app/actualites/page.tsx",
    "src/app/actualites/[slug]/page.tsx",
    "src/app/partenaires/page.tsx",
    "src/app/s-engager/page.tsx",
    "src/app/galerie/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/mentions-legales/page.tsx",
    "src/app/politique-de-confidentialite/page.tsx",
    "src/app/admin/page.tsx",
    "src/app/not-found.tsx",
    "src/app/api/admin/login/route.ts",
    "src/app/api/admin/logout/route.ts",
    "src/app/api/admin/publishers/route.ts",
    "src/app/api/admin/publications/route.ts",
    "src/app/api/admin/upload/route.ts",
    "src/app/api/media/[filename]/route.ts",
    "src/app/sitemap.ts",
    "src/app/robots.ts",
  ];

  for (const p of requiredPages) {
    assert.ok(fs.existsSync(path.join(root, p)), `Fichier manquant : ${p}`);
  }
});

test("Les informations institutionnelles officielles sont exactes et aucun IFU n'est publié", () => {
  const orgSource = readSrc("src/data/organization.ts");
  assert.ok(orgSource.includes("AFY, pour chaque jeune"));
  assert.ok(orgSource.includes("20 novembre 2020"));
  assert.ok(orgSource.includes("Numéro ONG-310821 du 2 juin 2026"));
  assert.ok(orgSource.includes("N°2021-4/77/PDB/SG/SAG/SA du 18 juin 2021"));
  assert.ok(orgSource.includes("Quartier Sinangourou, maison KOGNONSA, Parakou, Bénin"));
  assert.ok(orgSource.includes("actionforyouthrights@gmail.com"));
  assert.ok(orgSource.includes("+229 01 66 30 86 25"));
  assert.ok(!/IFU/i.test(orgSource), "L'IFU ne doit pas figurer dans les données publiques");

  // Exactement 5 valeurs officielles
  const valueIds = [...orgSource.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(valueIds.slice(0, 5), [
    "leadership",
    "egalite",
    "transparence",
    "volontariat",
    "tolerance",
  ]);
});

test("Les 11 domaines d'intervention officiels sont présents", () => {
  const domainsSource = readSrc("src/data/domains.ts");
  const ids = [...domainsSource.matchAll(/indexNumber:\s*"(\d+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, 11);
});

test("Le projet ASKAÏ est publié avec ses chiffres exacts et Lead Fefi, Leader reste en brouillon", () => {
  const projectsSource = readSrc("src/data/projects.ts");
  assert.ok(projectsSource.includes("Karimama"));
  assert.ok(projectsSource.includes("Birni-Lafia"));
  assert.ok(projectsSource.includes("Bogo-Bogo"));
  assert.ok(projectsSource.includes("18 mois"));
  assert.ok(projectsSource.includes("54"));
  assert.ok(projectsSource.includes("Lead Fefi, Leader"));
  assert.ok(projectsSource.includes('status: "draft"'));
});

test("Aucune donnée de paiement ou passerelle fictive n'est inventée", () => {
  const engageSource = readSrc("src/app/s-engager/page.tsx");
  assert.ok(!/Moov Money|Celtiis|MTN MoMo/i.test(engageSource));
});

test("Toutes les 18 photographies AFY, le logo, le favicon et les logos bailleurs/partenaires existent", () => {
  const mediaSource = readSrc("src/data/media.ts");
  const paths = [...mediaSource.matchAll(/src:\s*"(\/images\/[^"]+)"/g)].map((m) => m[1]);
  assert.equal(paths.length, 18, "La galerie doit intégrer exactement les 18 images AFY");
  for (const rel of paths) {
    const full = path.join(root, "public", rel);
    assert.ok(fs.existsSync(full), `Image manquante : ${full}`);
    assert.ok(fs.statSync(full).size > 10000, `Image invalide ou vide : ${full}`);
  }
  assert.ok(fs.existsSync(path.join(root, "public/logos/afy-logo.png")));
  assert.ok(fs.existsSync(path.join(root, "src/app/icon.png")));
  for (let i = 1; i <= 5; i++) {
    assert.ok(fs.existsSync(path.join(root, `public/images/afy/donors/bailleur-${i}.png`)));
    assert.ok(fs.existsSync(path.join(root, `public/images/afy/partners/partenaire-${i}.png`)));
  }
});

