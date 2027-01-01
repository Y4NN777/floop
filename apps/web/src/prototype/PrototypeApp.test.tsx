import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { PrototypeApp } from "./PrototypeApp";

describe("prototype shell", () => {
  it("renders the widget screen first in French", () => {
    render(<PrototypeApp />);
    expect(
      screen.getByRole("heading", { name: "Prototypes d’écrans Floop v2" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Commentaire" })).toBeInTheDocument();
  });

  it("switches to English and back without losing the draft", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    const textarea = screen.getByRole("textbox");
    await user.type(textarea, "broken checkout");
    await user.click(screen.getByRole("button", { name: "English" }));
    expect(screen.getByRole("dialog", { name: "Feedback" })).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveValue("broken checkout");
  });

  it("composes a report and shows the received state online", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.type(screen.getByRole("textbox"), "le paiement échoue");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));
    expect(screen.getByText("Bien reçu")).toBeInTheDocument();
    expect(screen.getByText(/FL-4821/)).toBeInTheDocument();
  });

  it("queues the report when offline", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Simuler hors ligne" }));
    await user.type(screen.getByRole("textbox"), "le paiement échoue");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));
    expect(screen.getByText(/En file/)).toBeInTheDocument();
  });

  it("requires a non-empty message before sending", () => {
    render(<PrototypeApp />);
    expect(screen.getByRole("button", { name: "Envoyer" })).toBeDisabled();
  });

  it("selects a category", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    const suggestion = screen.getByRole("radio", { name: "Suggestion" });
    await user.click(suggestion);
    expect(suggestion).toHaveAttribute("aria-checked", "true");
  });
});

describe("inbox prototype", () => {
  it("separates reply and internal note composers", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Boîte équipe" }));
    await user.click(screen.getByRole("tab", { name: "Note interne" }));
    expect(screen.getByText(/ne voit jamais les notes internes/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ajouter la note" })).toBeInTheDocument();
  });

  it("selects another report", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Boîte équipe" }));
    const other = screen.getByRole("button", { name: /FL-4822/ });
    await user.click(other);
    expect(other).toHaveAttribute("aria-current", "true");
  });
});

describe("release verification prototype", () => {
  it("shows the four outcome counts including empty silence", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Suivi de version" }));
    expect(screen.getAllByText("Corrigé").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Toujours présent").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Pas essayé").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Sans réponse").length).toBeGreaterThan(0);
  });

  it("marks a retry request as requested", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Suivi de version" }));
    const pending = screen.getAllByRole("button", {
      name: "Demander de réessayer",
    });
    expect(pending.length).toBeGreaterThan(0);
    const first = pending[0];
    if (first === undefined) throw new Error("expected a pending request");
    await user.click(first);
    expect(first).toBeDisabled();
  });
});

describe("extra prototype interactions", () => {
  it("resets the widget after reception", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.type(screen.getByRole("textbox"), "un bug");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));
    await user.click(screen.getByRole("button", { name: "Recommencer" }));
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("delivers a queued draft on reconnect", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Simuler hors ligne" }));
    await user.type(screen.getByRole("textbox"), "un bug");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));
    await user.click(screen.getByRole("button", { name: "De nouveau en ligne" }));
    expect(screen.getByRole("status")).toHaveTextContent("Bien reçu");
  });

  it("resets a queued draft", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Simuler hors ligne" }));
    await user.type(screen.getByRole("textbox"), "un bug");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));
    await user.click(screen.getByRole("button", { name: "Recommencer" }));
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("types a reply in the inbox composer", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Boîte équipe" }));
    const composer = screen.getByRole("textbox", {
      name: "Répondre à l’utilisateur",
    });
    await user.type(composer, "Merci, on regarde.");
    expect(composer).toHaveValue("Merci, on regarde.");
    await user.click(screen.getByRole("tab", { name: "Note interne" }));
    expect(composer).toHaveValue("");
    await user.type(composer, "Interne seulement");
    await user.click(screen.getByRole("button", { name: "Ajouter la note" }));
    await user.click(screen.getByRole("tab", { name: "Répondre à l’utilisateur" }));
    expect(composer).toHaveValue("Merci, on regarde.");
    await user.click(screen.getByRole("button", { name: /FL-4822/ }));
    expect(composer).toHaveValue("");
    expect(screen.queryByText("Interne seulement")).not.toBeInTheDocument();
  });

  it("records fixed and not-tried answers", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Vue rapporteur" }));
    await user.click(screen.getByRole("button", { name: "Corrigé" }));
    expect(screen.getByRole("status")).toHaveTextContent("Corrigé");
  });
});

describe("reporter follow-up prototype", () => {
  it("hides internal notes from the reporter thread", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Vue rapporteur" }));
    expect(screen.queryByText(/Reproduced on iOS/)).not.toBeInTheDocument();
  });

  it("records one of the three outcomes", async () => {
    const user = userEvent.setup();
    render(<PrototypeApp />);
    await user.click(screen.getByRole("button", { name: "Vue rapporteur" }));
    await user.click(screen.getByRole("button", { name: "Toujours présent" }));
    expect(screen.getByRole("status")).toHaveTextContent("Toujours présent");
    expect(screen.getByRole("status")).toHaveTextContent(/version associée/);
  });
});
