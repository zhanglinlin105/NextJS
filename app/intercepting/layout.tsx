export default function InterceptingLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="module-badge">layout.tsx</span>
        <span className="module-desc">/intercepting/layout.tsx — 接收 @modal 并行路由插槽</span>
      </div>
      <div className="gh-prose">
        <p style={{ color: "var(--text-secondary)" }}>
          <strong style={{ color: "var(--text-heading)" }}>拦截路由 (Intercepting Routes)</strong>{" "}
          允许你在当前布局中加载另一个路由的内容，同时保留当前页面的上下文。
          最典型的场景是<strong style={{ color: "var(--text-heading)" }}>模态框 (Modal)</strong>：
          点击链接时以弹窗显示内容，直接访问 URL 或刷新时显示完整页面。
        </p>
        {children}
        {modal}
      </div>
    </div>
  );
}
