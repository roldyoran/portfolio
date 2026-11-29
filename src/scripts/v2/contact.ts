/**
 * V2 contact section.
 *
 * Copies the email to the clipboard and reports the result through a
 * bottom-right Starwind toast (mounted once in the v2 layout).
 */

import { toast } from "@starwind-ui/astro/toast";

const COPIED_TITLE = "Correo copiado";
const ERROR_TITLE = "No se pudo copiar el correo";

async function copyEmail(button: HTMLElement): Promise<void> {
  const { v2CopyEmail: email } = button.dataset;
  if (email === undefined || email === "") return;

  try {
    await navigator.clipboard.writeText(email);
    toast.success(COPIED_TITLE, { description: email });
  } catch {
    toast.error(ERROR_TITLE);
  }
}

export function initV2Contact(): void {
  const buttons = document.querySelectorAll<HTMLElement>("[data-v2-copy-email]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      void copyEmail(button);
    });
  }
}
