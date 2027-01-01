import { FloopWidgetElement, registerFloopElement } from "./element";
import type { FloopConfig, FloopHandle, FloopIdentity } from "./types";

export type {
  FloopCategory,
  FloopConfig,
  FloopHandle,
  FloopIdentity,
  FloopLocale,
  SubmissionState,
} from "./types";

/**
 * Install the widget once per page. The public project key selects the
 * project; it never authorizes reading feedback. Identity stays in memory:
 * nothing is written to persistent storage in this skeleton.
 */
export function init(config: FloopConfig): FloopHandle {
  if (typeof config.projectKey !== "string" || config.projectKey.length === 0) {
    throw new Error("Floop: projectKey is required");
  }
  registerFloopElement();
  let element = document.querySelector(FloopWidgetElement.tagName);
  if (element === null) {
    element = document.createElement(FloopWidgetElement.tagName);
    document.body.append(element);
  }
  if (!(element instanceof FloopWidgetElement)) {
    throw new Error("Floop: host element is not a floop-widget");
  }
  const host = element;
  host.configure(config);

  let identity: FloopIdentity = {};
  return {
    open: () => {
      host.open();
    },
    close: () => {
      host.close();
    },
    identify: (next) => {
      identity = { ...next };
    },
    reporterIdentity: () => ({ ...identity }),
    destroy: () => {
      host.close();
      host.remove();
      identity = {};
    },
  };
}
