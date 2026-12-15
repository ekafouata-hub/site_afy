import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { Database, FileEdit, AlertCircle, Inbox } from "lucide-react";
import { getAdminSession } from "@/lib/auth/admin-session";
import { cmsRepository, getCmsProviderStatus } from "@/lib/cms/repository";
import { listPublishers } from "@/lib/cms/users-store";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { featureFlags } from "@/data/site-config";
import {
  AdminLoginForm,
  AdminLogoutButton,
} from "@/components/admin/AdminClient";
import { PublisherWorkspace } from "@/components/admin/PublisherWorkspace";
import { SuperAdminPublishersManager } from "@/components/admin/SuperAdminPublishersManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Espace d'administration et publications CMS",
  robots: { index: false, follow: false },
};

async function readSubmissionCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {
    contact: 0,
    partners: 0,
    volunteers: 0,
  };

  const supabase = getSupabaseAdmin();
  if (supabase) {
    for (const kind of Object.keys(counts)) {
      const { count } = await supabase
        .from("afy_submissions")
        .select("id", { count: "exact", head: true })
        .eq("kind", kind);
      counts[kind] = count ?? 0;
    }
    return counts;
  }

  for (const kind of Object.keys(counts)) {
    try {
      const file = path.join(process.cwd(), ".afy-submissions", `${kind}.jsonl`);
      const content = await fs.readFile(file, "utf8");
      counts[kind] = content
        .split("\n")
        .filter((line) => line.trim().length > 0).length;
    } catch {
      counts[kind] = 0;
    }
  }
  return counts;
}

export default async function AdminPage() {
  const session = await getAdminSession();

  if (!session) {
    return (
      <section className="container-institutional py-20">
        <AdminLoginForm />
      </section>
    );
  }

  const allPublications = await cmsRepository.getNewsArticles({
    includeDrafts: true,
  });

  // Vue restreinte « Chargé de publications » : uniquement la gestion des actualités
  if (session.role === "publisher") {
    return (
      <section className="bg-[var(--color-surface-warm)] py-12 md:py-16">
        <div className="container-institutional space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-neutral)] pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
                Chargé de publications — {session.email}
              </p>
              <h1 className="text-h2 mt-2 font-bold text-[var(--color-ink-charcoal)]">
                Espace de publication des actualités — {session.name}
              </h1>
            </div>
            <AdminLogoutButton />
          </div>

          <PublisherWorkspace
            initialPublications={allPublications}
            role={session.role}
          />
        </div>
      </section>
    );
  }

  // Vue complète « Super Administrateur »
  const cmsStatus = getCmsProviderStatus();
  const allProjects = cmsRepository.getProjects({ includeDrafts: true });
  const pendingItems = cmsRepository.getPendingAdminItems();
  const publishers = await listPublishers();
  const submissionCounts = await readSubmissionCounts();

  return (
    <section className="bg-[var(--color-surface-warm)] py-12 md:py-16">
      <div className="container-institutional space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-neutral)] pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow-label text-[var(--color-brand-orange-accessible)]">
              Super Administrateur — {session.email}
            </p>
            <h1 className="text-h2 mt-2 font-bold text-[var(--color-ink-charcoal)]">
              Tableau de pilotage CMS — Action For Youth Rights
            </h1>
          </div>
          <AdminLogoutButton />
        </div>

        {/* Gestion des comptes Chargés de publications */}
        <SuperAdminPublishersManager initialPublishers={publishers} />

        {/* Éditeur et liste des publications */}
        <PublisherWorkspace
          initialPublications={allPublications}
          role={session.role}
        />

        {/* État technique CMS & Modules */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6">
            <div className="flex items-center gap-2 text-[var(--color-brand-violet)]">
              <Database className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold">
                Source de données CMS
              </h2>
            </div>
            <p className="mt-3 text-sm font-semibold text-[var(--color-ink-charcoal)]">
              {cmsStatus.label}
            </p>
            <p className="mt-1.5 text-xs text-[var(--color-ink-muted)]">
              Fournisseur actif : <code>{cmsStatus.provider}</code>. Schémas
              Sanity préparés dans <code>cms/sanity/schema.ts</code>.
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6">
            <div className="flex items-center gap-2 text-[var(--color-brand-violet)]">
              <FileEdit className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold">
                Modules configurables
              </h2>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-[var(--color-ink-secondary)]">
              <li>
                Actualités / Publications :{" "}
                <strong>Actif (publications dynamiques activées)</strong>
              </li>
              <li>
                Formulaire bénévolat :{" "}
                <strong>
                  {featureFlags.volunteerFormEnabled ? "Activé" : "Désactivé"}
                </strong>
              </li>
              <li>
                Collecte de dons en ligne :{" "}
                <strong>
                  {featureFlags.donationsEnabled
                    ? "Activé"
                    : "Désactivé (en attente de validation)"}
                </strong>
              </li>
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6">
            <div className="flex items-center gap-2 text-[var(--color-brand-violet)]">
              <Inbox className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold">
                Soumissions enregistrées localement
              </h2>
            </div>
            <ul className="mt-3 space-y-1.5 text-xs text-[var(--color-ink-secondary)]">
              <li>Messages Contact : {submissionCounts.contact}</li>
              <li>Propositions Partenaires : {submissionCounts.partners}</li>
              <li>Candidatures Bénévoles : {submissionCounts.volunteers}</li>
            </ul>
          </div>
        </div>

        {/* Projets publiés et brouillons */}
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6">
          <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
            Catalogue projets (incluant les brouillons)
          </h2>
          <div className="mt-4 divide-y divide-[var(--color-border-neutral)]">
            {allProjects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
                    {proj.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    {proj.summary}
                  </p>
                </div>
                <span
                  className={`inline-flex shrink-0 rounded-[var(--radius-pill)] px-3 py-1 text-xs font-semibold ${
                    proj.status === "published"
                      ? "bg-[var(--color-status-success-bg)] text-[var(--color-status-success)]"
                      : "bg-[var(--color-status-warning-bg)] text-[var(--color-status-warning)]"
                  }`}
                >
                  {proj.status === "published"
                    ? "Publié"
                    : "Brouillon — Information à compléter"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Liste des informations à compléter */}
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border-neutral)] bg-[var(--color-surface-card)] p-6">
          <div className="flex items-center gap-2">
            <AlertCircle
              className="h-5 w-5 text-[var(--color-brand-orange-accessible)]"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-charcoal)]">
              Informations à compléter ou valider avant mise en production
            </h2>
          </div>
          <div className="mt-5 divide-y divide-[var(--color-border-neutral)]">
            {pendingItems.map((item) => (
              <div key={item.id} className="py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-[var(--color-ink-charcoal)]">
                    [{item.category}] {item.label}
                  </p>
                  <span className="rounded-[var(--radius-pill)] bg-[var(--color-status-warning-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-status-warning)]">
                    {item.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
