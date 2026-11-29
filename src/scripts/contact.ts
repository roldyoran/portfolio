/**
 * Contact section.
 *
 * Copies the email to the clipboard and reports the result through a
 * bottom-right Starwind toast (mounted once in the layout).
 */

import { toast } from "@starwind-ui/astro/toast";

const COPIED_TITLE = "Correo copiado";
const ERROR_TITLE = "No se pudo copiar el correo";

async function copyEmail(button: HTMLElement): Promise<void> {
  const { copyEmail: email, copiedTitle, errorTitle } = button.dataset;
  if (email === undefined || email === "") return;

  try {
    await navigator.clipboard.writeText(email);
    toast.success(copiedTitle ?? COPIED_TITLE, { description: email });
  } catch {
    toast.error(errorTitle ?? ERROR_TITLE);
  }
}

export function initContact(): void {
  // Idempotente como el hero: HMR en dev puede re-ejecutar el script y
  // duplicaría listeners sobre los mismos botones.
  if (document.documentElement.dataset.contactInit === "1") return;
  document.documentElement.dataset.contactInit = "1";

  const buttons = document.querySelectorAll<HTMLElement>("[data-copy-email]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      void copyEmail(button);
    });
  }
}
