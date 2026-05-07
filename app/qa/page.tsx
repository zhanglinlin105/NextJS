import Link from "next/link";
import { QA_CATEGORIES, getAllQAs } from "./data";
import QACard from "./QACard";

export default function QAPage() {
  const allQAs = getAllQAs();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold mb-1.5" style={{ color: "var(--text-heading)" }}>
          Q&A 问答集
        </h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          整理学习 Next.js 过程中的常见问题与深度解答，按知识领域分类。
          点击问题展开查看答案，每个答案都附有要点总结和相关演示链接。
        </p>
      </div>

      {/* 分类卡片入口 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {QA_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/qa/${cat.slug}`}
            className="hover-lift block p-4 rounded-md"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="module-badge text-[10px]">
                {cat.items.length} 题
              </span>
              <span className="font-medium text-sm" style={{ color: "var(--text-heading)" }}>
                {cat.title}
              </span>
            </div>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{cat.desc}</p>
          </Link>
        ))}
      </div>

      {/* 全部问答列表 */}
      {allQAs.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-heading)" }}>
            全部问答（{allQAs.length} 题）
          </h3>
          <div className="space-y-2">
            {allQAs.map((qa) => (
              <QACard
                key={qa.id}
                item={qa}
                categoryTitle={qa.categoryTitle}
                defaultOpen={allQAs.length === 1}
              />
            ))}
          </div>
        </div>
      )}

      {allQAs.length === 0 && (
        <div className="text-center py-8 text-sm" style={{ color: "var(--text-muted)" }}>
          暂无问答内容，请通过对话添加。
        </div>
      )}
    </div>
  );
}
