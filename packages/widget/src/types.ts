export type FloopLocale = "fr" | "en";

export type FloopCategory = "bug" | "feature" | "review";

export type SubmissionState = "draft" | "queued" | "sending" | "received" | "failed";

export interface FloopConfig {
  /** Public project key (pk_...). Selects the project; grants no read access. */
  projectKey: string;
  /** Intake API origin. Defaults to the hosted Floop API. */
  apiUrl?: string;
  locale?: FloopLocale;
  /** floating launcher, inline placeholder, or none when the host calls open() itself. */
  trigger?: "floating" | "inline" | "none";
}

export interface FloopIdentity {
  id?: string;
  email?: string;
  name?: string;
}

export interface FloopHandle {
  open: () => void;
  close: () => void;
  identify: (identity: FloopIdentity) => void;
  /** Current in-memory identity. Will be attached to intake commands. */
  reporterIdentity: () => FloopIdentity;
  destroy: () => void;
}
