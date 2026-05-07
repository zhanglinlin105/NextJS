import Modal from "../../../Modal";

const PHOTOS: Record<string, { name: string; gradient: string; desc: string }> = {
  "1": { name: "日落", gradient: "from-orange-400 via-pink-500 to-purple-600", desc: "金色的夕阳洒在海面上，天空被染成橘红和紫色的渐变。" },
  "2": { name: "海洋", gradient: "from-cyan-400 via-blue-500 to-indigo-600", desc: "蔚蓝的海面波光粼粼，白色的浪花拍打着海岸。" },
  "3": { name: "森林", gradient: "from-emerald-400 via-green-500 to-teal-600", desc: "茂密的森林中阳光透过树叶的缝隙洒下。" },
  "4": { name: "星空", gradient: "from-indigo-400 via-purple-500 to-pink-600", desc: "漫天繁星在深邃的夜空中闪烁，银河横跨天际。" },
  "5": { name: "沙漠", gradient: "from-amber-400 via-orange-500 to-red-600", desc: "金黄的沙丘在阳光下连绵起伏，热浪在空气中翻涌。" },
  "6": { name: "极光", gradient: "from-green-400 via-cyan-500 to-blue-600", desc: "绚丽的极光在北极夜空中舞动，绿色和蓝色的光幕如轻纱。" },
  "7": { name: "薰衣草", gradient: "from-violet-400 via-purple-500 to-fuchsia-600", desc: "紫色的薰衣草田一望无际，微风带来阵阵芬芳。" },
  "8": { name: "朝霞", gradient: "from-rose-400 via-pink-500 to-orange-600", desc: "清晨的天空被朝霞染成粉红和金色。" },
};

export default async function InterceptedPhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = PHOTOS[id];

  if (!photo) {
    return (
      <Modal>
        <div className="p-8 text-center">
          <h2 className="text-xl font-bold text-stone-700 mb-2">照片未找到</h2>
          <p className="text-stone-500">ID 为 &quot;{id}&quot; 的照片不存在。</p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal>
      {/* 照片展示 */}
      <div
        className={`w-full aspect-video bg-gradient-to-br ${photo.gradient} flex items-center justify-center`}
      >
        <div className="text-center">
          <p className="text-white text-3xl font-bold drop-shadow-lg mb-1">
            {photo.name}
          </p>
          <p className="text-white/80 text-sm drop-shadow">Photo #{id}</p>
        </div>
      </div>

      {/* 照片信息 */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-amber-400 text-white text-xs font-bold px-2 py-0.5 rounded">
            拦截路由
          </span>
          <span className="text-xs text-stone-400">
            @modal/(.)photo/[id]/page.tsx
          </span>
        </div>

        <h2 className="text-lg font-bold text-stone-700 mb-1">{photo.name}</h2>
        <p className="text-sm text-stone-500 mb-4">{photo.desc}</p>

        <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-3 text-xs text-stone-500">
          <strong className="text-amber-600">模态框视图</strong> —
          这是拦截路由的模态框视图（点击链接时显示）。
          当你通过画廊页面的 Link 组件导航到此处时，
          <code className="bg-amber-100/60 px-1 rounded">(.)photo/[id]</code> 拦截了路由，
          将内容渲染在模态框中而非完整页面。点击遮罩层、关闭按钮或按 Esc 可关闭。
        </div>

        <div className="flex items-center gap-3 mt-3 text-xs text-stone-400">
          <span>ID: {id}</span>
          <span>|</span>
          <span>尺寸: 1920 x 1080</span>
          <span>|</span>
          <span>格式: JPEG</span>
        </div>
      </div>
    </Modal>
  );
}
