import Link from "next/link";
import { notFound } from "next/navigation";
import { QA_CATEGORIES, getCategoryBySlug } from "../data";
import QACard from "../QACard";

export function generateStaticParams() {
  return QA_CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);

  if (!cat) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="module-badge">{cat.title}</span>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {cat.items.length} 个问题
          </span>
        </div>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{cat.desc}</p>
      </div>

      {cat.items.length > 0 ? (
        <div className="space-y-2">
          {cat.items.map((item, i) => (
            <QACard key={item.id} item={item} defaultOpen={i === 0} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>
          该分类暂无问答，后续会通过对话持续补充。
        </div>
      )}

      <Link
        href="/qa"
        className="link-accent inline-block text-xs"
      >
        &larr; 返回全部问答
      </Link>
    </div>
  );
}
