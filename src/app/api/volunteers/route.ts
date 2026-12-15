import { NextResponse } from "next/server";
import { featureFlags } from "@/data/site-config";
import { volunteerFormSchema } from "@/lib/validation/forms";
import { handleFormSubmission } from "@/lib/forms/submit-handler";

export async function POST(request: Request) {
  if (!featureFlags.volunteerFormEnabled) {
    return NextResponse.json(
      {
        ok: false,
        message: "Le module de candidature bénévole est actuellement désactivé.",
      },
      { status: 403 }
    );
  }

  return handleFormSubmission({
    request,
    kind: "volunteers",
    schema: volunteerFormSchema,
    successLabel:
      "Votre proposition de bénévolat a bien été enregistrée par Action For Youth Rights",
  });
}

