/**
 * FormSubmit.co integration
 * Sends form data via AJAX to FormSubmit.co which forwards to email.
 *
 * Config: Change FORMSUBMIT_EMAIL to the primary recipient.
 * CC_EMAIL receives a copy of every submission for tracking.
 */

const FORMSUBMIT_EMAIL = "mjinmobiliaria@hotmail.com";
const CC_EMAIL = ""; // Add a CC email here for passive tracking (e.g., "luis@example.com")

interface SubmitResult {
  ok: boolean;
  error?: string;
}

export async function submitForm(
  data: Record<string, string>,
  formName: string
): Promise<SubmitResult> {
  try {
    const payload: Record<string, string> = {
      ...data,
      _subject: `[Web MJ Inmobiliaria] ${formName}`,
      _captcha: "false",
      _template: "table",
    };

    if (CC_EMAIL) {
      payload._cc = CC_EMAIL;
    }

    const response = await fetch(
      `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      return { ok: false, error: "Error al enviar el formulario" };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Error de conexión. Inténtalo de nuevo." };
  }
}
