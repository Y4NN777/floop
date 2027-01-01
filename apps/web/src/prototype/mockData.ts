export interface MockReport {
  id: string;
  reference: string;
  category: "bug" | "feature" | "review";
  excerpt: string;
  reporter: string;
  status: string;
  outcome: "confirmed" | "persistent" | "not_tried" | "awaiting";
}

export const mockReports: MockReport[] = [
  {
    id: "r1",
    reference: "FL-4821",
    category: "bug",
    excerpt: "The checkout button does nothing when I tap it on my phone.",
    reporter: "Customer A",
    status: "resolved",
    outcome: "confirmed",
  },
  {
    id: "r2",
    reference: "FL-4822",
    category: "bug",
    excerpt: "Payment never completes; the spinner stays forever.",
    reporter: "Customer B",
    status: "under_review",
    outcome: "persistent",
  },
  {
    id: "r3",
    reference: "FL-4823",
    category: "bug",
    excerpt: "Impossible to pay since yesterday evening.",
    reporter: "Customer C",
    status: "under_review",
    outcome: "awaiting",
  },
  {
    id: "r4",
    reference: "FL-4824",
    category: "feature",
    excerpt: "It would help to save my card for next time.",
    reporter: "Customer D",
    status: "received",
    outcome: "not_tried",
  },
];

export const mockThread = [
  {
    author: "reporter",
    body: "The checkout button does nothing when I tap it on my phone.",
  },
  {
    author: "team",
    body: "Thanks — we reproduced it on mobile Safari. A fix is on the way.",
  },
  { author: "note", body: "Reproduced on iOS 19; tied to release 1.4.2." },
] as const;

export const mockRelease = { version: "1.4.2" };
