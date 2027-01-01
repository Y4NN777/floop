import type { FloopCategory, FloopLocale } from "./types";

const labels: Record<
  FloopLocale,
  {
    title: string;
    categories: Record<FloopCategory, string>;
    message: string;
    counter: (length: number, max: number) => string;
    attach: string;
    send: string;
    cancel: string;
  }
> = {
  en: {
    title: "Feedback",
    categories: { bug: "Bug", feature: "Feature request", review: "Review" },
    message: "Tell us what happened",
    counter: (length, max) => `${String(length)} / ${String(max)}`,
    attach: "Add an image",
    send: "Send feedback",
    cancel: "Cancel",
  },
  fr: {
    title: "Commentaire",
    categories: { bug: "Bug", feature: "Suggestion", review: "Avis" },
    message: "Décrivez ce qui s’est passé",
    counter: (length, max) => `${String(length)} / ${String(max)}`,
    attach: "Ajouter une image",
    send: "Envoyer",
    cancel: "Annuler",
  },
};

export const maximumMessageLength = 2000;

export interface FormResult {
  category: FloopCategory;
  message: string;
}

/**
 * Render the v2 single-message intake form into the given shadow root
 * container. Skeleton: local validation only, no network or storage yet.
 */
export function renderIntakeForm(options: {
  container: HTMLElement;
  locale: FloopLocale;
  onCancel: () => void;
  onSubmit: (result: FormResult) => void;
}): void {
  const { container, locale, onCancel, onSubmit } = options;
  const text = labels[locale];
  const form = document.createElement("form");
  form.setAttribute("aria-label", text.title);
  form.noValidate = true;

  const heading = document.createElement("h2");
  heading.textContent = text.title;
  form.append(heading);

  const group = document.createElement("div");
  group.setAttribute("role", "radiogroup");
  group.setAttribute("aria-label", text.title);
  let selected: FloopCategory = "bug";
  const categoryButtons = new Map<FloopCategory, HTMLButtonElement>();
  for (const category of ["bug", "feature", "review"] as const) {
    const button = document.createElement("button");
    button.type = "button";
    button.role = "radio";
    button.textContent = text.categories[category];
    button.setAttribute("aria-checked", category === selected ? "true" : "false");
    button.addEventListener("click", () => {
      selected = category;
      for (const [key, other] of categoryButtons) {
        other.setAttribute("aria-checked", key === category ? "true" : "false");
      }
    });
    categoryButtons.set(category, button);
    group.append(button);
  }
  form.append(group);

  const label = document.createElement("label");
  label.textContent = text.message;
  const textarea = document.createElement("textarea");
  textarea.name = "message";
  textarea.maxLength = maximumMessageLength;
  textarea.required = true;
  textarea.rows = 5;
  label.append(textarea);
  form.append(label);

  const counter = document.createElement("output");
  counter.textContent = text.counter(0, maximumMessageLength);
  textarea.addEventListener("input", () => {
    counter.textContent = text.counter(
      Array.from(textarea.value.trim()).length,
      maximumMessageLength,
    );
  });
  form.append(counter);

  const attach = document.createElement("button");
  attach.type = "button";
  attach.textContent = text.attach;
  attach.disabled = true;
  form.append(attach);

  const actions = document.createElement("div");
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = text.cancel;
  cancel.addEventListener("click", onCancel);
  const send = document.createElement("button");
  send.type = "submit";
  send.textContent = text.send;
  actions.append(cancel, send);
  form.append(actions);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = textarea.value.trim();
    const length = Array.from(message).length;
    if (length < 1 || length > maximumMessageLength) {
      textarea.setCustomValidity("invalid");
      textarea.reportValidity();
      return;
    }
    textarea.setCustomValidity("");
    onSubmit({ category: selected, message });
  });

  container.replaceChildren(form);
  textarea.focus();
}
