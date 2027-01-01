import type { FloopConfig, SubmissionState } from "./types";

const styles = `
:host { all: initial; }
button { font: inherit; cursor: pointer; }
.floop-launcher {
  position: fixed; bottom: 16px; right: 16px; z-index: 2147483000;
  padding: 10px 16px; border-radius: 999px; border: none;
  background: #294999; color: #fff; font-family: system-ui, sans-serif;
}
.floop-launcher.inline { position: static; }
.floop-dialog, textarea { box-sizing: border-box; }
.floop-dialog { max-height: 95dvh; overflow: auto; }
form { display:grid; gap:12px }
textarea { width:100%; display:block; font:inherit }
button[aria-checked=true],button[type=submit] { background:#294999; color:white }
.floop-overlay {
  position: fixed; inset: 0; z-index: 2147483001;
  background: rgb(0 0 0 / 45%); display: flex;
  align-items: center; justify-content: center;
}
.floop-dialog {
  background: #fff; color: #162338; border-radius: 12px;
  padding: 20px; width: min(480px, calc(100vw - 32px));
  font-family: system-ui, sans-serif;
}
@media (max-width: 480px) {
  .floop-overlay { align-items: flex-end; }
  .floop-dialog { width: 100%; border-radius: 12px 12px 0 0; }
}
`;

/**
 * `<floop-widget>` host element. Shadow DOM isolates widget styling from the
 * host page; it does not isolate stored data. Skeleton: the dialog renders
 * the v2 intake form locally and reports state without any network call.
 */
export class FloopWidgetElement extends HTMLElement {
  static readonly tagName = "floop-widget";

  private readonly root: ShadowRoot;
  private config: FloopConfig | undefined;
  private state: SubmissionState = "draft";
  private overlay: HTMLElement | undefined;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    const sheet = document.createElement("style");
    sheet.textContent = styles;
    this.root.append(sheet);
  }

  configure(config: FloopConfig): void {
    this.config = config;
    this.renderLauncher();
  }

  get submissionState(): SubmissionState {
    return this.state;
  }

  open(): void {
    if (this.overlay !== undefined || this.config === undefined) return;
    const overlay = document.createElement("div");
    overlay.className = "floop-overlay";
    overlay.setAttribute("role", "presentation");
    const dialog = document.createElement("div");
    dialog.className = "floop-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute(
      "aria-label",
      this.config.locale === "fr" ? "Commentaire" : "Feedback",
    );
    overlay.addEventListener("keydown", (event) => {
      if (event.key === "Escape") this.close();
    });
    overlay.append(dialog);
    this.root.append(overlay);
    this.overlay = overlay;
    const config = this.config;
    void import("./form.js")
      .then(({ renderIntakeForm }) => {
        if (this.overlay !== overlay) return;
        renderIntakeForm({
          container: dialog,
          locale: config.locale ?? "en",
          onCancel: () => {
            this.close();
          },
          onSubmit: () => {
            // Skeleton: no network or persistence yet. The submission
            // lifecycle draft → queued → sending → received is wired
            // when intake lands; for now the draft simply closes.
            this.close();
          },
        });
      })
      .catch(() => {
        this.close();
      });
  }

  close(): void {
    this.overlay?.remove();
    this.overlay = undefined;
    this.root.querySelector<HTMLButtonElement>(".floop-launcher")?.focus();
  }

  private renderLauncher(): void {
    this.root.querySelectorAll(".floop-launcher").forEach((node) => {
      node.remove();
    });
    if (this.config?.trigger === "none") return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "floop-launcher";
    button.classList.toggle("inline", this.config?.trigger === "inline");
    button.textContent = this.config?.locale === "fr" ? "Commentaire" : "Feedback";
    button.addEventListener("click", () => {
      this.open();
    });
    this.root.append(button);
  }
}

export function registerFloopElement(): void {
  if (customElements.get(FloopWidgetElement.tagName) === undefined) {
    customElements.define(FloopWidgetElement.tagName, FloopWidgetElement);
  }
}
