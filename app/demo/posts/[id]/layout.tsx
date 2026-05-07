export default async function PostLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div
      className="rounded-md p-4 mt-4"
      style={{ border: "1px solid var(--border)", background: "var(--bg-card)" }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="module-badge">layout.tsx</span>
        <span className="module-desc">
          /demo/posts/[id]/layout.tsx — 嵌套布局，id={id}
        </span>
      </div>
      {children}
    </div>
  );
}
