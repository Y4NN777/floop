import { useState } from "react";

import { prototypeMessages, type PrototypeLocale } from "./i18n";
import { MaintainerInbox } from "./screens/MaintainerInbox";
import { ReleaseVerification } from "./screens/ReleaseVerification";
import { ReporterFollowUp } from "./screens/ReporterFollowUp";
import { WidgetDialog } from "./screens/WidgetDialog";

type Screen = "widget" | "inbox" | "release" | "reporter";

const screens: Screen[] = ["widget", "inbox", "release", "reporter"];

export function PrototypeApp() {
  const [locale, setLocale] = useState<PrototypeLocale>("fr");
  const [screen, setScreen] = useState<Screen>("widget");
  const messages = prototypeMessages[locale];

  return (
    <div className="proto-shell" lang={locale}>
      <header className="proto-header">
        <h1>{messages.shell.title}</h1>
        <span className="proto-badge">{messages.shell.badge}</span>
        <button
          type="button"
          className="proto-secondary"
          onClick={() => {
            setLocale(locale === "fr" ? "en" : "fr");
          }}
        >
          {locale === "fr" ? "English" : "Français"}
        </button>
      </header>
      <nav className="proto-nav" aria-label={messages.shell.title}>
        {screens.map((key) => (
          <button
            key={key}
            type="button"
            className={screen === key ? "is-active" : ""}
            aria-current={screen === key}
            onClick={() => {
              setScreen(key);
            }}
          >
            {messages.nav[key]}
          </button>
        ))}
      </nav>
      <main>
        {screen === "widget" && <WidgetDialog messages={messages} />}
        {screen === "inbox" && <MaintainerInbox messages={messages} />}
        {screen === "release" && <ReleaseVerification messages={messages} />}
        {screen === "reporter" && <ReporterFollowUp messages={messages} />}
      </main>
    </div>
  );
}
