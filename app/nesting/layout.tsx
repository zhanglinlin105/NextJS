export default function NestingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="module-badge">第 1 层 layout.tsx</span>
        <span className="module-desc">/nesting/layout.tsx</span>
      </div>
      <div className="gh-prose">
        {children}
      </div>
    </div>
  );
}
