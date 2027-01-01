import { beforeEach, describe, expect, it, vi } from "vitest";

import { init } from "./index";
import { FloopWidgetElement } from "./element";

describe("widget scaffold", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("rejects a missing project key", () => {
    expect(() => init({ projectKey: "" })).toThrow(/projectKey/);
  });

  it("injects a single floop-widget element for repeated init calls", () => {
    init({ projectKey: "pk_test" });
    init({ projectKey: "pk_test" });
    expect(document.querySelectorAll("floop-widget")).toHaveLength(1);
  });

  it("opens and closes the dialog without duplicating it", async () => {
    const handle = init({ projectKey: "pk_test", trigger: "none" });
    handle.open();
    handle.open();
    await vi.waitFor(() => {
      expect(
        document.querySelector("floop-widget")?.shadowRoot?.querySelector("form"),
      ).not.toBeNull();
    });
    const host = document.querySelector("floop-widget");
    expect(host).toBeInstanceOf(FloopWidgetElement);
    const overlays = host?.shadowRoot?.querySelectorAll(".floop-overlay");
    expect(overlays).toHaveLength(1);
    handle.close();
    expect(host?.shadowRoot?.querySelectorAll(".floop-overlay")).toHaveLength(0);
  });

  it("renders the v2 single-message form with category choices", async () => {
    const handle = init({ projectKey: "pk_test", trigger: "none" });
    handle.open();
    const host = document.querySelector("floop-widget");
    await vi.waitFor(() => {
      expect(host?.shadowRoot?.querySelector("form")).not.toBeNull();
    });
    const form = host?.shadowRoot?.querySelector("form");
    expect(form).not.toBeNull();
    const textarea = host?.shadowRoot?.querySelector("textarea");
    if (!textarea || !form) throw new Error("Form missing");
    const radios = host?.shadowRoot?.querySelectorAll('[role="radio"]');
    expect(radios).toHaveLength(3);
    textarea.value = "𐐀".repeat(2001);
    form.requestSubmit();
    expect(textarea.validity.valid).toBe(false);
    textarea.value = "𐐀".repeat(2000);
    textarea.dispatchEvent(new Event("input"));
    form.requestSubmit();
    expect(textarea.validity.valid).toBe(true);
  });

  it("hides the launcher when the trigger is none and shows it otherwise", () => {
    init({ projectKey: "pk_test", trigger: "none" });
    let host = document.querySelector("floop-widget");
    expect(host?.shadowRoot?.querySelector(".floop-launcher")).toBeNull();
    init({ projectKey: "pk_test", trigger: "floating" });
    host = document.querySelector("floop-widget");
    expect(host?.shadowRoot?.querySelector(".floop-launcher")).not.toBeNull();
  });

  it("destroy removes the host element", () => {
    const handle = init({ projectKey: "pk_test" });
    handle.destroy();
    expect(document.querySelector("floop-widget")).toBeNull();
  });
});

describe("identity", () => {
  it("keeps identity in memory without touching the DOM", () => {
    const handle = init({ projectKey: "pk_test", trigger: "none" });
    handle.identify({ id: "u-1", name: "Awa" });
    expect(handle.reporterIdentity()).toEqual({ id: "u-1", name: "Awa" });
    expect(document.body.innerHTML).not.toContain("Awa");
  });
});
