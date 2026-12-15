import { partnerFormSchema } from "@/lib/validation/forms";
import { handleFormSubmission } from "@/lib/forms/submit-handler";

export async function POST(request: Request) {
  return handleFormSubmission({
    request,
    kind: "partners",
    schema: partnerFormSchema,
    successLabel:
      "Votre proposition de partenariat a bien été enregistrée par Action For Youth Rights",
  });
}

