export default function GroupsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto py-8 px-6 gh-prose">
      {children}
    </div>
  );
}
