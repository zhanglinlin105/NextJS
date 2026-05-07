import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | Next.js Demo",
    default: "Next.js Demo",
  },
};

export default function TemplateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-md p-4 mt-4"
      style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="module-badge">layout.tsx</span>
        <span className="module-desc">
          /metadata-seo/template/layout.tsx — 定义了 title.template
        </span>
      </div>

      <div className="gh-note">
        <h4
          className="text-xs font-semibold mb-1.5"
          style={{ color: "var(--text-secondary)" }}
        >
          本 layout 导出的 metadata：
        </h4>
        <pre
          className="text-xs rounded-md p-3 overflow-x-auto"
          style={{ background: "var(--code-bg)", color: "var(--code-text)", border: "1px solid var(--border)" }}
        >
{`export const metadata: Metadata = {
  title: {
    template: "%s | Next.js Demo",  // %s 会被子页面的 title 替换
    default: "Next.js Demo",         // 子页面未定义 title 时的回退值
  },
};`}
        </pre>
      </div>

      {children}
    </div>
  );
}
