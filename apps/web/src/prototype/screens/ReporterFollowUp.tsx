import { useState } from "react";

import type { PrototypeMessages } from "../i18n";
import { mockRelease, mockThread } from "../mockData";

export function ReporterFollowUp({ messages }: { messages: PrototypeMessages }) {
  const text = messages.reporter;
  const [answer, setAnswer] = useState<
    "fixed" | "persistent" | "not_tried" | undefined
  >();

  return (
    <div className="proto-reporter">
      <h2>{text.title}</h2>
      <ol className="proto-thread">
        {mockThread
          .filter((entry) => entry.author !== "note")
          .map((entry, index) => (
            <li key={index} data-author={entry.author}>
              <p>{entry.body}</p>
            </li>
          ))}
      </ol>
      <section className="proto-verification" aria-label={text.status}>
        {answer === undefined ? (
          <>
            <p>{text.prompt(mockRelease.version)}</p>
            <div className="proto-actions">
              <button
                type="button"
                className="proto-primary"
                onClick={() => {
                  setAnswer("fixed");
                }}
              >
                {text.fixed}
              </button>
              <button
                type="button"
                className="proto-secondary"
                onClick={() => {
                  setAnswer("persistent");
                }}
              >
                {text.stillHappening}
              </button>
              <button
                type="button"
                className="proto-secondary"
                onClick={() => {
                  setAnswer("not_tried");
                }}
              >
                {text.notTried}
              </button>
            </div>
          </>
        ) : (
          <p role="status">
            <strong>
              {answer === "fixed" && text.fixed}
              {answer === "persistent" && text.stillHappening}
              {answer === "not_tried" && text.notTried}
            </strong>{" "}
            · {text.thanks}
          </p>
        )}
      </section>
    </div>
  );
}
