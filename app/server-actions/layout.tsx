export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="module-badge">layout.tsx</span>
        <span className="module-desc">/server-actions/layout.tsx — Server Actions</span>
      </div>
      <div className="gh-prose">
        {children}
      </div>
    </div>
  );
}
