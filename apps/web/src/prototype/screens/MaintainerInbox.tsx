import { useState } from "react";

import type { PrototypeMessages } from "../i18n";
import { mockReports, mockThread } from "../mockData";

export function MaintainerInbox({ messages }: { messages: PrototypeMessages }) {
  const text = messages.inbox;
  const [selectedId, setSelectedId] = useState(mockReports[0]?.id ?? "");
  const [composer, setComposer] = useState<"reply" | "note">("reply");
  const selected = mockReports.find((report) => report.id === selectedId);

  return (
    <div className="proto-inbox">
      <h2>{text.title}</h2>
      <div className="proto-inbox-grid">
        <ul className="proto-report-list" aria-label={text.title}>
          {mockReports.map((report) => (
            <li key={report.id}>
              <button
                type="button"
                className={report.id === selectedId ? "is-active" : ""}
                aria-current={report.id === selectedId}
                onClick={() => {
                  setSelectedId(report.id);
                }}
              >
                <strong>{report.reference}</strong> · {report.reporter}
                <span>{report.excerpt}</span>
              </button>
            </li>
          ))}
        </ul>
        {selected !== undefined && (
          <section
            className="proto-detail"
            aria-label={`${text.status}: ${selected.reference}`}
          >
            <header>
              <strong>{selected.reference}</strong>
              <span className="proto-badge">
                {text.statuses[selected.status] ?? selected.status}
              </span>
            </header>
            <ol className="proto-thread">
              {mockThread.map((entry, index) => (
                <li key={index} data-author={entry.author}>
                  {entry.author === "note" && (
                    <span className="proto-note-tag">{text.internal}</span>
                  )}
                  <p>{entry.body}</p>
                </li>
              ))}
            </ol>
            <div className="proto-composer">
              <div role="tablist" aria-label={text.title}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={composer === "reply"}
                  className={composer === "reply" ? "is-active" : ""}
                  onClick={() => {
                    setComposer("reply");
                  }}
                >
                  {text.replyTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={composer === "note"}
                  className={composer === "note" ? "is-active" : ""}
                  onClick={() => {
                    setComposer("note");
                  }}
                >
                  {text.noteTab}
                </button>
              </div>
              <textarea
                rows={3}
                aria-label={composer === "reply" ? text.replyTab : text.noteTab}
                placeholder={
                  composer === "reply" ? text.replyPlaceholder : text.notePlaceholder
                }
              />
              {composer === "note" && <p className="proto-hint">{text.noteVisible}</p>}
              <button type="button" className="proto-primary">
                {composer === "reply" ? text.sendReply : text.addNote}
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
