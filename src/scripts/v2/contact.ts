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
  const { v2CopyEmail: email, v2CopiedTitle, v2ErrorTitle } = button.dataset;
  if (email === undefined || email === "") return;

  try {
    await navigator.clipboard.writeText(email);
    toast.success(v2CopiedTitle ?? COPIED_TITLE, { description: email });
  } catch {
    toast.error(v2ErrorTitle ?? ERROR_TITLE);
  }
}

export function initV2Contact(): void {
  // Idempotente como el hero: HMR en dev puede re-ejecutar el script y
  // duplicaría listeners sobre los mismos botones.
  if (document.documentElement.dataset.v2ContactInit === "1") return;
  document.documentElement.dataset.v2ContactInit = "1";

  const buttons = document.querySelectorAll<HTMLElement>("[data-v2-copy-email]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      void copyEmail(button);
    });
  }
}
