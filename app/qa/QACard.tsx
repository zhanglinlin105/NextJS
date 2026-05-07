"use client";

import { useState } from "react";
import Link from "next/link";
import type { QAItem } from "./data";

export default function QACard({
  item,
  categoryTitle,
  defaultOpen = false,
}: {
  item: QAItem;
  categoryTitle?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className="rounded-md overflow-hidden"
      style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="hover-card w-full text-left px-4 py-3 flex items-start gap-2"
        style={{ color: "var(--text-body)" }}
      >
        <span className="mt-0.5 shrink-0 text-sm" style={{ color: "var(--text-muted)" }}>
          {open ? "▾" : "▸"}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{item.question}</p>
          {categoryTitle && (
            <span className="text-[10px] mt-0.5 inline-block" style={{ color: "var(--text-muted)" }}>
              {categoryTitle}
            </span>
          )}
        </div>
      </button>

      {open && (
        <div
          className="px-4 pb-4 pt-0"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <div className="space-y-2 mt-3">
            {item.answer.map((para, i) => {
              const isSupplement = item.supplementary?.includes(i);
              return (
                <p
                  key={i}
                  className={`text-sm leading-relaxed ${isSupplement ? "supplement-text" : ""}`}
                  style={{ color: "var(--text-secondary)" }}
                >
                  {para}
                </p>
              );
            })}
          </div>

          {item.keyPoints && item.keyPoints.length > 0 && (
            <div
              className="mt-3 rounded-md p-3"
              style={{ background: "var(--hint-bg)", border: "1px solid var(--hint-border)" }}
            >
              <h4
                className="text-xs font-semibold mb-1.5"
                style={{ color: "var(--hint-text)" }}
              >
                要点总结
              </h4>
              <ul className="space-y-1">
                {item.keyPoints.map((point, i) => (
                  <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: "var(--text-secondary)" }}>
                    <span className="mt-0.5 shrink-0" style={{ color: "var(--hint-text)" }}>•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.relatedDemo && (
            <div className="mt-3">
              <Link
                href={item.relatedDemo}
                className="link-accent inline-flex items-center gap-1 text-xs"
              >
                <span>→</span>
                <span>相关演示：{item.relatedLabel || item.relatedDemo}</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
