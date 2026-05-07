export default function GrandchildLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="mt-4 rounded-md p-4"
      style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="module-badge">第 3 层 layout.tsx</span>
        <span className="module-desc">
          /nesting/child/grandchild/layout.tsx — 嵌套在第 2 层内
        </span>
      </div>
      {children}
    </div>
  );
}
