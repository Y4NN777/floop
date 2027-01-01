import { useState } from "react";

import type { PrototypeMessages } from "../i18n";
import { mockRelease, mockReports } from "../mockData";

const outcomeKeys = ["confirmed", "persistent", "not_tried", "awaiting"] as const;

export function ReleaseVerification({ messages }: { messages: PrototypeMessages }) {
  const text = messages.release;
  const [requested, setRequested] = useState<ReadonlySet<string>>(
    () => new Set(mockReports.slice(0, 3).map((report) => report.id)),
  );
  const labels: Record<(typeof outcomeKeys)[number], string> = {
    confirmed: text.confirmed,
    persistent: text.persistent,
    not_tried: text.notTried,
    awaiting: text.awaiting,
  };
  const counts = outcomeKeys.map(
    (key) =>
      mockReports.filter((report) => requested.has(report.id) && report.outcome === key)
        .length,
  );

  return (
    <div className="proto-release">
      <h2>
        {text.title} · {mockRelease.version}
      </h2>
      <div className="proto-outcome-cards">
        {outcomeKeys.map((key, index) => (
          <div key={key} className="proto-outcome-card" data-outcome={key}>
            <strong>{counts[index]}</strong>
            <span>{labels[key]}</span>
          </div>
        ))}
      </div>
      <p className="proto-hint">{text.note}</p>
      <table>
        <thead>
          <tr>
            <th scope="col">{text.report}</th>
            <th scope="col">{text.outcome}</th>
            <th scope="col">{text.requestRetry}</th>
          </tr>
        </thead>
        <tbody>
          {mockReports.map((report) => (
            <tr key={report.id}>
              <td>
                <strong>{report.reference}</strong>
                <span>{report.excerpt}</span>
              </td>
              <td>
                <span className="proto-badge" data-outcome={report.outcome}>
                  {requested.has(report.id) ? labels[report.outcome] : "…"}
                </span>
              </td>
              <td>
                <button
                  type="button"
                  className="proto-secondary"
                  disabled={requested.has(report.id)}
                  onClick={() => {
                    setRequested((current) => new Set(current).add(report.id));
                  }}
                >
                  {requested.has(report.id) ? text.requested : text.requestRetry}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
