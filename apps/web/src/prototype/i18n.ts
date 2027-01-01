export type PrototypeLocale = "fr" | "en";

export interface PrototypeMessages {
  nav: { widget: string; inbox: string; release: string; reporter: string };
  shell: { title: string; badge: string };
  widget: {
    title: string;
    categories: { bug: string; feature: string; review: string };
    message: string;
    placeholder: string;
    attach: string;
    send: string;
    saved: string;
    queued: string;
    received: string;
    followUp: string;
    offline: string;
    online: string;
    reset: string;
  };
  inbox: {
    title: string;
    replyTab: string;
    noteTab: string;
    replyPlaceholder: string;
    notePlaceholder: string;
    sendReply: string;
    addNote: string;
    status: string;
    noteVisible: string;
    internal: string;
    statuses: Record<string, string>;
  };
  release: {
    title: string;
    version: string;
    confirmed: string;
    persistent: string;
    notTried: string;
    awaiting: string;
    requestRetry: string;
    requested: string;
    report: string;
    outcome: string;
    note: string;
  };
  reporter: {
    title: string;
    status: string;
    prompt: (version: string) => string;
    fixed: string;
    stillHappening: string;
    notTried: string;
    thanks: string;
    thread: string;
  };
}

export const prototypeMessages: Record<PrototypeLocale, PrototypeMessages> = {
  en: {
    nav: {
      widget: "Widget",
      inbox: "Team inbox",
      release: "Release check",
      reporter: "Reporter view",
    },
    shell: { title: "Floop v2 screen prototypes", badge: "Mock data" },
    widget: {
      title: "Feedback",
      categories: { bug: "Bug", feature: "Feature request", review: "Review" },
      message: "Tell us what happened",
      placeholder: "The checkout button does nothing when I tap it…",
      attach: "Add an image",
      send: "Send feedback",
      saved: "Saved on this device",
      queued: "Queued — will send when back online",
      received: "Received",
      followUp:
        "Keep your reference FL-4821 and your proof to follow this report privately.",
      offline: "Simulate offline",
      online: "Back online",
      reset: "Start over",
    },
    inbox: {
      title: "Project inbox — Checkout",
      replyTab: "Reply to user",
      noteTab: "Internal note",
      replyPlaceholder: "Write to the reporter…",
      notePlaceholder: "Only the team can read this…",
      sendReply: "Send reply",
      addNote: "Add note",
      status: "Status",
      noteVisible: "Reporters never see internal notes.",
      internal: "Internal",
      statuses: {
        received: "Received",
        under_review: "Under review",
        awaiting_reporter: "Awaiting reporter",
        resolved: "Resolved",
        closed: "Closed",
      },
    },
    release: {
      title: "Release verification",
      version: "1.4.2",
      confirmed: "Fixed",
      persistent: "Still happening",
      notTried: "Not tried",
      awaiting: "Awaiting reply",
      requestRetry: "Ask to retry",
      requested: "Requested",
      report: "Report",
      outcome: "Outcome",
      note: "Silence stays visible: awaiting replies count in the denominator.",
    },
    reporter: {
      title: "Your report FL-4821",
      status: "Status",
      prompt: (version) =>
        `Version ${version} was deployed to fix this. Did it work for you?`,
      fixed: "Fixed",
      stillHappening: "Still happening",
      notTried: "I haven’t tried",
      thanks: "Thank you — the team sees your answer with the version attached.",
      thread: "Conversation",
    },
  },
  fr: {
    nav: {
      widget: "Widget",
      inbox: "Boîte équipe",
      release: "Suivi de version",
      reporter: "Vue rapporteur",
    },
    shell: { title: "Prototypes d’écrans Floop v2", badge: "Données fictives" },
    widget: {
      title: "Commentaire",
      categories: { bug: "Bug", feature: "Suggestion", review: "Avis" },
      message: "Décrivez ce qui s’est passé",
      placeholder: "Le bouton de paiement ne répond pas quand j’appuie…",
      attach: "Ajouter une image",
      send: "Envoyer",
      saved: "Enregistré sur cet appareil",
      queued: "En file — envoi au retour du réseau",
      received: "Bien reçu",
      followUp:
        "Gardez votre référence FL-4821 et votre preuve pour suivre ce retour en privé.",
      offline: "Simuler hors ligne",
      online: "De nouveau en ligne",
      reset: "Recommencer",
    },
    inbox: {
      title: "Boîte du projet — Paiement",
      replyTab: "Répondre à l’utilisateur",
      noteTab: "Note interne",
      replyPlaceholder: "Écrire au rapporteur…",
      notePlaceholder: "Visible uniquement par l’équipe…",
      sendReply: "Envoyer la réponse",
      addNote: "Ajouter la note",
      status: "Statut",
      noteVisible: "Le rapporteur ne voit jamais les notes internes.",
      internal: "Interne",
      statuses: {
        received: "Reçu",
        under_review: "En cours",
        awaiting_reporter: "Attente rapporteur",
        resolved: "Résolu",
        closed: "Clôturé",
      },
    },
    release: {
      title: "Vérification de version",
      version: "1.4.2",
      confirmed: "Corrigé",
      persistent: "Toujours présent",
      notTried: "Pas essayé",
      awaiting: "Sans réponse",
      requestRetry: "Demander de réessayer",
      requested: "Demandé",
      report: "Retour",
      outcome: "Résultat",
      note: "Le silence reste visible: les absences de réponse comptent dans le total.",
    },
    reporter: {
      title: "Votre retour FL-4821",
      status: "Statut",
      prompt: (version) =>
        `La version ${version} a été déployée pour corriger ce problème. Est-ce que ça a marché pour vous ?`,
      fixed: "Corrigé",
      stillHappening: "Toujours présent",
      notTried: "Je n’ai pas essayé",
      thanks: "Merci — l’équipe voit votre réponse avec la version associée.",
      thread: "Conversation",
    },
  },
};
