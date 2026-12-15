import { contactFormSchema } from "@/lib/validation/forms";
import { handleFormSubmission } from "@/lib/forms/submit-handler";

export async function POST(request: Request) {
  return handleFormSubmission({
    request,
    kind: "contact",
    schema: contactFormSchema,
    successLabel: "Votre message a bien été enregistré par Action For Youth Rights",
  });
}

