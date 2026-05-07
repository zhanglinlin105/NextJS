export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-md p-4 mt-4"
      style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="module-badge">(shop)/layout.tsx</span>
        <span className="module-desc">
          购物分组专属布局 — 只有 cart 和 checkout 页面会被包裹
        </span>
      </div>
      {children}
    </div>
  );
}
