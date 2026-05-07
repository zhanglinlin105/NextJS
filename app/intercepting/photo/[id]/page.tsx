import Link from "next/link";

const PHOTOS: Record<string, { name: string; gradient: string; desc: string }> = {
  "1": { name: "日落", gradient: "from-orange-400 via-pink-500 to-purple-600", desc: "金色的夕阳洒在海面上，天空被染成橘红和紫色的渐变，远处的地平线一片宁静。" },
  "2": { name: "海洋", gradient: "from-cyan-400 via-blue-500 to-indigo-600", desc: "蔚蓝的海面波光粼粼，海风轻拂，白色的浪花拍打着海岸，带来咸涩的海水气息。" },
  "3": { name: "森林", gradient: "from-emerald-400 via-green-500 to-teal-600", desc: "茂密的森林中阳光透过树叶的缝隙洒下，地面上铺满了松软的落叶和苔藓。" },
  "4": { name: "星空", gradient: "from-indigo-400 via-purple-500 to-pink-600", desc: "漫天繁星在深邃的夜空中闪烁，银河横跨天际，如同一条发光的丝带。" },
  "5": { name: "沙漠", gradient: "from-amber-400 via-orange-500 to-red-600", desc: "金黄的沙丘在阳光下连绵起伏，热浪在空气中翻涌，偶尔可见一簇顽强的沙漠植物。" },
  "6": { name: "极光", gradient: "from-green-400 via-cyan-500 to-blue-600", desc: "绚丽的极光在北极夜空中舞动，绿色和蓝色的光幕如同天空中飘动的轻纱。" },
  "7": { name: "薰衣草", gradient: "from-violet-400 via-purple-500 to-fuchsia-600", desc: "紫色的薰衣草田一望无际，微风吹过带来阵阵芬芳，蜜蜂在花间忙碌穿梭。" },
  "8": { name: "朝霞", gradient: "from-rose-400 via-pink-500 to-orange-600", desc: "清晨的天空被朝霞染成粉红和金色，新的一天在温暖的光芒中缓缓开启。" },
};

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = PHOTOS[id];

  if (!photo) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6 text-center">
        <h1 className="text-2xl font-bold text-stone-700 mb-4">照片未找到</h1>
        <p className="text-stone-500 mb-6">ID 为 &quot;{id}&quot; 的照片不存在。</p>
        <Link
          href="/intercepting"
          className="text-amber-600 hover:text-amber-700 underline"
        >
          返回画廊
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 提示标签 */}
      <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3 text-xs text-stone-500">
        <strong className="text-amber-600">完整页面视图</strong> —
        这是完整页面视图（直接访问或刷新时显示）。
        如果你是通过画廊页面的链接点击过来的，你应该会看到模态框视图。
        试试直接刷新此页面或复制 URL 在新标签中打开来查看区别。
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className="bg-emerald-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          page.tsx
        </span>
        <span className="text-xs text-stone-400">
          /intercepting/photo/[id]/page.tsx — 完整照片详情页，id=&quot;{id}&quot;
        </span>
      </div>

      {/* 大尺寸照片展示 */}
      <div
        className={`w-full aspect-video rounded-xl bg-gradient-to-br ${photo.gradient} flex items-center justify-center shadow-lg`}
      >
        <div className="text-center">
          <p className="text-white text-4xl font-bold drop-shadow-lg mb-2">
            {photo.name}
          </p>
          <p className="text-white/80 text-sm drop-shadow">Photo #{id}</p>
        </div>
      </div>

      {/* 照片信息 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h1 className="text-xl font-bold text-stone-700 mb-2">
          {photo.name}
        </h1>
        <p className="text-sm text-stone-500 leading-relaxed mb-4">
          {photo.desc}
        </p>

        <div className="flex items-center gap-3 text-xs text-stone-400">
          <span>ID: {id}</span>
          <span>|</span>
          <span>尺寸: 1920 x 1080</span>
          <span>|</span>
          <span>格式: JPEG</span>
        </div>
      </div>

      {/* 说明区域 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          为什么看到的是完整页面？
        </h3>
        <p className="text-xs text-stone-500 leading-relaxed">
          当你<strong className="text-stone-600">直接访问 URL</strong>（通过地址栏、新标签、或刷新页面）时，
          Next.js 无法进行路由拦截，因此渲染的是{" "}
          <code className="bg-amber-100/60 px-1 rounded">photo/[id]/page.tsx</code> 的完整页面。
          而当你在画廊页面通过 Link 组件进行<strong className="text-stone-600">软导航</strong>时，
          <code className="bg-amber-100/60 px-1 rounded">@modal/(.)photo/[id]/page.tsx</code>{" "}
          会拦截路由并以模态框形式显示。
        </p>
      </div>

      <Link
        href="/intercepting"
        className="inline-flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-700 transition-colors"
      >
        <span>&larr;</span> 返回画廊
      </Link>
    </div>
  );
}
