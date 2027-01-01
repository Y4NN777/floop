import { useState } from "react";

import type { PrototypeMessages } from "../i18n";

type WidgetState = "compose" | "queued" | "received";

export function WidgetDialog({ messages }: { messages: PrototypeMessages }) {
  const text = messages.widget;
  const [category, setCategory] = useState<"bug" | "feature" | "review">("bug");
  const [message, setMessage] = useState("");
  const [offline, setOffline] = useState(false);
  const [state, setState] = useState<WidgetState>("compose");
  const length = Array.from(message.trim()).length;

  return (
    <div className="proto-widget-stage">
      <div className="proto-widget-dialog" role="dialog" aria-label={text.title}>
        {state === "compose" && (
          <>
            <h2>{text.title}</h2>
            <div className="proto-categories" role="radiogroup" aria-label={text.title}>
              {(["bug", "feature", "review"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={category === key}
                  className={category === key ? "is-active" : ""}
                  onClick={() => {
                    setCategory(key);
                  }}
                >
                  {text.categories[key]}
                </button>
              ))}
            </div>
            <label className="proto-field">
              <span>{text.message}</span>
              <textarea
                value={message}
                rows={5}
                aria-invalid={length > 2000}
                placeholder={text.placeholder}
                onChange={(event) => {
                  setMessage(event.target.value);
                }}
              />
            </label>
            <output className="proto-counter">{length} / 2000</output>
            <div className="proto-actions">
              <button type="button" className="proto-secondary" disabled>
                {text.attach}
              </button>
              <button
                type="button"
                className="proto-primary"
                disabled={length < 1 || length > 2000}
                onClick={() => {
                  setState(offline ? "queued" : "received");
                }}
              >
                {text.send}
              </button>
            </div>
          </>
        )}
        {state === "queued" && (
          <div className="proto-state" role="status">
            <strong>{text.queued}</strong>
            <p>{text.saved}</p>
            <button
              type="button"
              className="proto-secondary"
              onClick={() => {
                setState("compose");
              }}
            >
              {text.reset}
            </button>
          </div>
        )}
        {state === "received" && (
          <div className="proto-state" role="status">
            <strong>{text.received}</strong>
            <p>{text.followUp}</p>
            <button
              type="button"
              className="proto-secondary"
              onClick={() => {
                setState("compose");
                setMessage("");
              }}
            >
              {text.reset}
            </button>
          </div>
        )}
      </div>
      <button
        type="button"
        className="proto-secondary proto-offline-toggle"
        aria-pressed={offline}
        onClick={() => {
          if (offline && state === "queued") setState("received");
          setOffline((value) => !value);
        }}
      >
        {offline ? text.online : text.offline}
      </button>
    </div>
  );
}
