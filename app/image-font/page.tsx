import Image from "next/image";
import FontPlayground from "./FontPlayground";

export default function ImageFontPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-stone-700">
          Image & Font 优化
        </h1>
        <p className="text-stone-400">
          深入了解 Next.js 内置的图片和字体优化方案，提升页面性能与用户体验
        </p>
      </div>

      {/* ============================================ */}
      {/*           Part 1: Image Optimization         */}
      {/* ============================================ */}

      <section>
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          <span className="inline-block w-3 h-3 bg-cyan-500 rounded-sm mr-2" />
          一、next/image 图片优化
        </h2>

        {/* Concept intro */}
        <div className="bg-white/40 rounded-xl p-5 border border-cyan-200/60 mb-6">
          <p className="text-sm text-stone-500 leading-relaxed mb-3">
            Next.js 提供了内置的{" "}
            <code className="bg-cyan-100/60 px-1.5 rounded text-xs text-cyan-700">
              {"<Image>"}
            </code>{" "}
            组件（来自{" "}
            <code className="bg-cyan-100/60 px-1.5 rounded text-xs text-cyan-700">
              next/image
            </code>
            ），它是 HTML{" "}
            <code className="bg-stone-200/60 px-1.5 rounded text-xs">
              {"<img>"}
            </code>{" "}
            的增强版本，自动提供以下优化：
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border-l-4 border-cyan-400 bg-cyan-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-cyan-700 mb-1">
                尺寸优化 (Size Optimization)
              </p>
              <p className="text-xs text-stone-500">
                自动为每个设备生成合适尺寸的图片，使用 WebP 等现代格式
              </p>
            </div>
            <div className="border-l-4 border-cyan-400 bg-cyan-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-cyan-700 mb-1">
                视觉稳定性 (Visual Stability)
              </p>
              <p className="text-xs text-stone-500">
                预留图片空间，防止加载时的布局偏移（CLS）
              </p>
            </div>
            <div className="border-l-4 border-cyan-400 bg-cyan-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-cyan-700 mb-1">
                懒加载 (Lazy Loading)
              </p>
              <p className="text-xs text-stone-500">
                图片仅在进入视口时才加载，支持模糊占位符
              </p>
            </div>
            <div className="border-l-4 border-cyan-400 bg-cyan-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-cyan-700 mb-1">
                资源灵活性 (Asset Flexibility)
              </p>
              <p className="text-xs text-stone-500">
                支持按需调整图片大小，甚至远程服务器上的图片
              </p>
            </div>
          </div>
        </div>

        {/* Image Demo: Local images */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            1. 本地图片（Local Images）
          </h3>
          <p className="text-sm text-stone-500 mb-4">
            将图片放在{" "}
            <code className="bg-stone-200/60 px-1.5 rounded text-xs">
              public/
            </code>{" "}
            目录下，使用{" "}
            <code className="bg-cyan-100/60 px-1.5 rounded text-xs text-cyan-700">
              src=&quot;/filename.svg&quot;
            </code>{" "}
            引用。需要手动设置{" "}
            <code className="bg-stone-200/60 px-1.5 rounded text-xs">
              width
            </code>{" "}
            和{" "}
            <code className="bg-stone-200/60 px-1.5 rounded text-xs">
              height
            </code>
            （或使用静态导入自动推断）。
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="bg-stone-800 rounded-lg p-3 flex items-center justify-center w-full h-20">
                <Image
                  src="/next.svg"
                  alt="Next.js Logo"
                  width={120}
                  height={30}
                />
              </div>
              <p className="text-xs text-stone-400 text-center">next.svg</p>
            </div>
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="bg-stone-100 rounded-lg p-3 flex items-center justify-center w-full h-20">
                <Image
                  src="/vercel.svg"
                  alt="Vercel Logo"
                  width={120}
                  height={30}
                />
              </div>
              <p className="text-xs text-stone-400 text-center">vercel.svg</p>
            </div>
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="bg-stone-100 rounded-lg p-3 flex items-center justify-center w-full h-20">
                <Image
                  src="/globe.svg"
                  alt="Globe icon"
                  width={50}
                  height={50}
                />
              </div>
              <p className="text-xs text-stone-400 text-center">globe.svg</p>
            </div>
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4 flex flex-col items-center gap-2">
              <div className="bg-stone-100 rounded-lg p-3 flex items-center justify-center w-full h-20">
                <Image
                  src="/demo-image.svg"
                  alt="Demo landscape image"
                  width={120}
                  height={90}
                />
              </div>
              <p className="text-xs text-stone-400 text-center">
                demo-image.svg
              </p>
            </div>
          </div>

          <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed">
            {`import Image from "next/image";

// 本地图片：src 以 / 开头，引用 public/ 目录下的文件
<Image
  src="/next.svg"       // public/next.svg
  alt="Next.js Logo"
  width={120}           // 必须指定 width
  height={30}           // 必须指定 height
/>

// 静态导入：自动推断 width、height、blurDataURL
import profilePic from "./profile.png";
<Image
  src={profilePic}
  alt="Profile"
  // width/height 自动从文件推断
  // placeholder="blur"  // 可选：加载时显示模糊占位
/>`}
          </pre>
        </div>

        {/* Image Demo: fill mode */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            2. fill 填充模式
          </h3>
          <p className="text-sm text-stone-500 mb-4">
            当图片尺寸未知时，使用{" "}
            <code className="bg-cyan-100/60 px-1.5 rounded text-xs text-cyan-700">
              fill
            </code>{" "}
            属性让图片自动填满父容器。父容器必须设置{" "}
            <code className="bg-stone-200/60 px-1.5 rounded text-xs">
              position: relative
            </code>
            。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4">
              <p className="text-xs text-cyan-600 font-semibold mb-2">
                object-fit: contain
              </p>
              <div className="relative h-40 bg-stone-100 rounded-lg overflow-hidden">
                <Image
                  src="/demo-image.svg"
                  alt="Fill contain demo"
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
              <p className="text-xs text-stone-400 mt-2">
                保持比例，完整显示在容器内
              </p>
            </div>
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4">
              <p className="text-xs text-cyan-600 font-semibold mb-2">
                object-fit: cover
              </p>
              <div className="relative h-40 bg-stone-100 rounded-lg overflow-hidden">
                <Image
                  src="/demo-image.svg"
                  alt="Fill cover demo"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <p className="text-xs text-stone-400 mt-2">
                填满容器，可能裁切部分图片
              </p>
            </div>
            <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-4">
              <p className="text-xs text-cyan-600 font-semibold mb-2">
                object-fit: none
              </p>
              <div className="relative h-40 bg-stone-100 rounded-lg overflow-hidden">
                <Image
                  src="/demo-image.svg"
                  alt="Fill none demo"
                  fill
                  style={{ objectFit: "none" }}
                />
              </div>
              <p className="text-xs text-stone-400 mt-2">
                原始尺寸，不缩放
              </p>
            </div>
          </div>

          <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed">
            {`// fill 模式：图片填满父容器，无需 width/height
// 父容器必须设置 position: relative
<div style={{ position: "relative", height: "200px" }}>
  <Image
    src="/demo-image.svg"
    alt="Fill mode demo"
    fill                              // 启用 fill 模式
    style={{ objectFit: "cover" }}    // 控制裁切方式
    sizes="(max-width: 768px) 100vw, 33vw"  // 响应式 sizes
  />
</div>`}
          </pre>
        </div>

        {/* Image Props reference */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            3. 常用属性 (Props) 速查
          </h3>
          <div className="overflow-x-auto rounded-xl border border-cyan-200/60">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cyan-50/60">
                  <th className="text-left p-3 font-semibold text-stone-600 border-b border-cyan-200/60">
                    属性
                  </th>
                  <th className="text-left p-3 font-semibold text-stone-600 border-b border-cyan-200/60">
                    类型
                  </th>
                  <th className="text-left p-3 font-semibold text-stone-600 border-b border-cyan-200/60">
                    说明
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/40">
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      src
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">
                    String | StaticImport
                  </td>
                  <td className="p-3 text-stone-600 text-xs">
                    <strong>必填</strong>。图片路径，可以是本地路径、远程 URL
                    或静态导入
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      alt
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">String</td>
                  <td className="p-3 text-stone-600 text-xs">
                    <strong>必填</strong>
                    。图片描述文本，用于无障碍和 SEO
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      width / height
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">Integer (px)</td>
                  <td className="p-3 text-stone-600 text-xs">
                    图片固有尺寸，用于预留空间防止 CLS。使用 fill 时不需要
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      fill
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">Boolean</td>
                  <td className="p-3 text-stone-600 text-xs">
                    让图片填满父容器，父元素需 position: relative
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      sizes
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">String</td>
                  <td className="p-3 text-stone-600 text-xs">
                    响应式尺寸提示，帮助浏览器选择合适大小。使用 fill 时推荐设置
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      quality
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">
                    Integer (1-100)
                  </td>
                  <td className="p-3 text-stone-600 text-xs">
                    图片质量，默认 75。数值越高质量越好，文件越大
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      preload
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">Boolean</td>
                  <td className="p-3 text-stone-600 text-xs">
                    预加载图片，用于首屏关键图片（如 LCP 图片）
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      placeholder
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">String</td>
                  <td className="p-3 text-stone-600 text-xs">
                    加载占位：&quot;blur&quot;（模糊占位）或
                    &quot;empty&quot;（空白，默认）
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      loading
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">String</td>
                  <td className="p-3 text-stone-600 text-xs">
                    &quot;lazy&quot;（默认，懒加载）或
                    &quot;eager&quot;（立即加载）
                  </td>
                </tr>
                <tr>
                  <td className="p-3">
                    <code className="text-cyan-700 text-xs bg-cyan-50 px-1 rounded">
                      unoptimized
                    </code>
                  </td>
                  <td className="p-3 text-stone-400 text-xs">Boolean</td>
                  <td className="p-3 text-stone-600 text-xs">
                    跳过优化，直接使用原始图片
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison: with vs without next/image */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            4. 对比：next/image vs 原生 img
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-green-50/40 border border-green-200/60 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
                  next/image
                </span>
                <span className="text-xs text-green-600">推荐</span>
              </div>
              <div className="bg-white rounded-lg p-3 mb-3 flex items-center justify-center">
                <Image
                  src="/demo-image.svg"
                  alt="Optimized image demo"
                  width={300}
                  height={225}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <ul className="space-y-1.5 text-xs text-stone-500">
                <li className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">&#10003;</span>
                  自动懒加载（仅在可见时加载）
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">&#10003;</span>
                  自动生成 srcset（多尺寸适配）
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">&#10003;</span>
                  自动转换为 WebP/AVIF 格式
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">&#10003;</span>
                  预留空间，防止布局偏移 (CLS=0)
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">&#10003;</span>
                  支持 blur placeholder 模糊占位
                </li>
              </ul>
            </div>
            <div className="bg-red-50/40 border border-red-200/60 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-red-400 text-white text-xs font-bold px-2 py-0.5 rounded">
                  {"<img>"}
                </span>
                <span className="text-xs text-red-500">原生标签</span>
              </div>
              <div className="bg-white rounded-lg p-3 mb-3 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/demo-image.svg"
                  alt="Unoptimized image demo"
                  width={300}
                  height={225}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <ul className="space-y-1.5 text-xs text-stone-500">
                <li className="flex items-start gap-1.5">
                  <span className="text-red-400 mt-0.5">&#10007;</span>
                  默认立即加载（阻塞首屏）
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-400 mt-0.5">&#10007;</span>
                  不生成 srcset（无自适应）
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-400 mt-0.5">&#10007;</span>
                  不自动转换格式
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-400 mt-0.5">&#10007;</span>
                  未设宽高时可能导致布局偏移
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-400 mt-0.5">&#10007;</span>
                  无内置占位符
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Remote images explanation */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            5. 远程图片（Remote Images）
          </h3>
          <div className="bg-white/40 rounded-xl p-5 border border-cyan-200/60">
            <p className="text-sm text-stone-500 leading-relaxed mb-3">
              使用远程图片时，必须在{" "}
              <code className="bg-stone-200/60 px-1.5 rounded text-xs">
                next.config.ts
              </code>{" "}
              中配置{" "}
              <code className="bg-cyan-100/60 px-1.5 rounded text-xs text-cyan-700">
                remotePatterns
              </code>{" "}
              白名单，以防止恶意使用。同时必须手动指定{" "}
              <code className="bg-stone-200/60 px-1.5 rounded text-xs">
                width
              </code>{" "}
              和{" "}
              <code className="bg-stone-200/60 px-1.5 rounded text-xs">
                height
              </code>
              ，或使用{" "}
              <code className="bg-stone-200/60 px-1.5 rounded text-xs">
                fill
              </code>
              。
            </p>

            {/* Simulated remote image placeholder */}
            <div className="border-2 border-dashed border-cyan-300 rounded-xl p-6 bg-cyan-50/20 text-center mb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full mb-3">
                <svg
                  className="w-8 h-8 text-cyan-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-sm text-cyan-600 font-semibold">
                远程图片示意
              </p>
              <p className="text-xs text-stone-400 mt-1">
                远程图片需要配置 remotePatterns 才能使用
              </p>
              <p className="text-xs text-stone-400">
                例如: https://picsum.photos/800/600
              </p>
            </div>

            <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed">
              {`// next.config.ts — 配置远程图片白名单
import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",   // 允许的域名
        port: "",
        pathname: "/**",             // 允许的路径
      },
    ],
  },
};

export default config;

// 使用远程图片
<Image
  src="https://picsum.photos/800/600"
  alt="Random photo"
  width={800}          // 远程图片必须指定
  height={600}         // 远程图片必须指定
/>

// 或使用 fill 模式
<div style={{ position: "relative", height: 400 }}>
  <Image
    src="https://picsum.photos/800/600"
    alt="Random photo"
    fill
    style={{ objectFit: "cover" }}
  />
</div>`}
            </pre>
          </div>
        </div>

        {/* Image best practices */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            6. 图片优化最佳实践
          </h3>
          <div className="space-y-3">
            <div className="border-l-4 border-cyan-400 bg-cyan-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                首屏图片使用 preload
              </p>
              <p className="text-xs text-stone-500">
                对于 LCP（最大内容绘制）图片，设置{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  preload={"{true}"}
                </code>{" "}
                以优先加载，禁用懒加载
              </p>
            </div>
            <div className="border-l-4 border-cyan-400 bg-cyan-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                始终提供 alt 属性
              </p>
              <p className="text-xs text-stone-500">
                为无障碍性和 SEO 提供有意义的描述文字。装饰性图片使用{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  alt=&quot;&quot;
                </code>
              </p>
            </div>
            <div className="border-l-4 border-cyan-400 bg-cyan-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                使用 sizes 属性优化响应式
              </p>
              <p className="text-xs text-stone-500">
                当使用 fill 或响应式布局时，提供 sizes 帮助浏览器选择合适大小的图片，如{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  sizes=&quot;(max-width: 768px) 100vw, 50vw&quot;
                </code>
              </p>
            </div>
            <div className="border-l-4 border-sky-400 bg-sky-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                避免使用原生 {"<img>"} 标签
              </p>
              <p className="text-xs text-stone-500">
                Next.js 的 ESLint 规则{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  @next/next/no-img-element
                </code>{" "}
                会提醒你使用 Image 组件
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-cyan-200/60" />

      {/* ============================================ */}
      {/*           Part 2: Font Optimization          */}
      {/* ============================================ */}

      <section>
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          <span className="inline-block w-3 h-3 bg-sky-500 rounded-sm mr-2" />
          二、next/font 字体优化
        </h2>

        {/* Concept intro */}
        <div className="bg-white/40 rounded-xl p-5 border border-sky-200/60 mb-6">
          <p className="text-sm text-stone-500 leading-relaxed mb-3">
            <code className="bg-sky-100/60 px-1.5 rounded text-xs text-sky-700">
              next/font
            </code>{" "}
            模块自动优化字体加载，提供以下核心优势：
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border-l-4 border-sky-400 bg-sky-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-sky-700 mb-1">
                零布局偏移
              </p>
              <p className="text-xs text-stone-500">
                使用 CSS size-adjust 属性，确保字体切换时不产生任何布局跳动
              </p>
            </div>
            <div className="border-l-4 border-sky-400 bg-sky-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-sky-700 mb-1">
                自动自托管
              </p>
              <p className="text-xs text-stone-500">
                构建时下载字体文件并与应用一起部署，无需运行时请求 Google 等外部服务
              </p>
            </div>
            <div className="border-l-4 border-sky-400 bg-sky-50/40 rounded-r-lg p-3">
              <p className="text-sm font-semibold text-sky-700 mb-1">
                隐私保护
              </p>
              <p className="text-xs text-stone-500">
                浏览器不向 Google 发送任何请求，保护用户隐私
              </p>
            </div>
          </div>
        </div>

        {/* How fonts work in this project */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            1. 本项目的字体配置
          </h3>
          <p className="text-sm text-stone-500 mb-4">
            本项目在根布局中引入了两个 Geist 字体族，并通过 CSS 变量全局使用。
          </p>

          <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed mb-4">
            {`// app/layout.tsx — 根布局字体配置
import { Geist, Geist_Mono } from "next/font/google";

// 1. 创建字体实例，指定 variable 选项生成 CSS 变量
const geistSans = Geist({
  variable: "--font-geist-sans",   // CSS 变量名
  subsets: ["latin"],              // 只加载 latin 子集
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. 将 CSS 变量类名注入 <html>
<html className={\`\${geistSans.variable} \${geistMono.variable}\`}>
  <body>{children}</body>
</html>

// 3. 在 globals.css 中使用变量
// @theme inline {
//   --font-sans: var(--font-geist-sans);
//   --font-mono: var(--font-geist-mono);
// }`}
          </pre>

          {/* CSS Variable flow diagram */}
          <div className="bg-white/40 border border-sky-200/60 rounded-xl p-5">
            <p className="text-xs text-sky-600 font-semibold mb-3">
              CSS 变量工作流程
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 text-xs">
              <div className="bg-sky-100 border border-sky-300 rounded-lg px-4 py-3 text-center">
                <p className="font-semibold text-sky-700">next/font/google</p>
                <p className="text-stone-500 mt-1">
                  构建时下载字体
                </p>
              </div>
              <span className="text-sky-400 text-lg hidden sm:block">
                &rarr;
              </span>
              <span className="text-sky-400 text-lg sm:hidden">
                &darr;
              </span>
              <div className="bg-sky-100 border border-sky-300 rounded-lg px-4 py-3 text-center">
                <p className="font-semibold text-sky-700">
                  variable: &quot;--font-geist-sans&quot;
                </p>
                <p className="text-stone-500 mt-1">
                  生成 CSS 变量类名
                </p>
              </div>
              <span className="text-sky-400 text-lg hidden sm:block">
                &rarr;
              </span>
              <span className="text-sky-400 text-lg sm:hidden">
                &darr;
              </span>
              <div className="bg-sky-100 border border-sky-300 rounded-lg px-4 py-3 text-center">
                <p className="font-semibold text-sky-700">
                  className 注入 {"<html>"}
                </p>
                <p className="text-stone-500 mt-1">
                  全局可用
                </p>
              </div>
              <span className="text-sky-400 text-lg hidden sm:block">
                &rarr;
              </span>
              <span className="text-sky-400 text-lg sm:hidden">
                &darr;
              </span>
              <div className="bg-sky-100 border border-sky-300 rounded-lg px-4 py-3 text-center">
                <p className="font-semibold text-sky-700">
                  font-family: var(...)
                </p>
                <p className="text-stone-500 mt-1">
                  任意元素使用
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Font usage methods */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            2. 字体使用方式
          </h3>

          <div className="space-y-3 mb-4">
            <div className="bg-white/40 border border-sky-200/60 rounded-xl p-4">
              <p className="text-sm font-semibold text-sky-700 mb-2">
                方式一：className 直接应用
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
                {`// 直接使用 className
const geist = Geist({ subsets: ["latin"] });

<p className={geist.className}>
  这段文字使用 Geist 字体
</p>`}
              </pre>
            </div>

            <div className="bg-white/40 border border-sky-200/60 rounded-xl p-4">
              <p className="text-sm font-semibold text-sky-700 mb-2">
                方式二：CSS 变量（推荐用于全局）
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
                {`// 通过 variable 选项创建 CSS 变量
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// 注入到根元素
<html className={geistSans.variable}>

// 在 CSS 或 style 中使用
<p style={{ fontFamily: "var(--font-geist-sans)" }}>
  通过 CSS 变量使用字体
</p>

// 或在 Tailwind CSS 中配置
// globals.css:
// @theme inline {
//   --font-sans: var(--font-geist-sans);
// }`}
              </pre>
            </div>

            <div className="bg-white/40 border border-sky-200/60 rounded-xl p-4">
              <p className="text-sm font-semibold text-sky-700 mb-2">
                方式三：本地字体
              </p>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
                {`import localFont from "next/font/local";

const myFont = localFont({
  src: "./my-font.woff2",          // 相对路径
  display: "swap",                  // 字体显示策略
  variable: "--font-my-custom",
});

<div className={myFont.variable}>
  <p style={{ fontFamily: "var(--font-my-custom)" }}>
    使用本地字体文件
  </p>
</div>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Interactive font playground */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            3. 字体试验场（Interactive Playground）
          </h3>
          <p className="text-sm text-stone-500 mb-4">
            拖动滑块调整字体大小和粗细，切换字体族查看效果差异。
          </p>
          <FontPlayground />
        </div>

        {/* Font optimization comparison */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            4. 字体优化对比
          </h3>
          <div className="overflow-x-auto rounded-xl border border-sky-200/60">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-sky-50/60">
                  <th className="text-left p-3 font-semibold text-stone-600 border-b border-sky-200/60">
                    对比项
                  </th>
                  <th className="text-center p-3 font-semibold text-sky-700 border-b border-sky-200/60 bg-sky-50/40">
                    next/font
                  </th>
                  <th className="text-center p-3 font-semibold text-stone-500 border-b border-sky-200/60">
                    传统 Google Fonts
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white/40">
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">加载方式</td>
                  <td className="p-3 text-center text-sky-600 font-semibold">
                    构建时下载，自托管
                  </td>
                  <td className="p-3 text-center text-stone-400">
                    运行时请求 Google CDN
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">网络请求</td>
                  <td className="p-3 text-center text-sky-600 font-semibold">
                    零外部请求
                  </td>
                  <td className="p-3 text-center text-red-400">
                    每次访问请求 Google
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">布局偏移 (CLS)</td>
                  <td className="p-3 text-center text-sky-600 font-semibold">
                    零偏移 (size-adjust)
                  </td>
                  <td className="p-3 text-center text-red-400">
                    FOUT/FOIT 闪烁
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">用户隐私</td>
                  <td className="p-3 text-center text-sky-600 font-semibold">
                    无第三方追踪
                  </td>
                  <td className="p-3 text-center text-red-400">
                    Google 可追踪
                  </td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="p-3 text-stone-600">性能</td>
                  <td className="p-3 text-center text-sky-600 font-semibold">
                    与应用同源，快速加载
                  </td>
                  <td className="p-3 text-center text-stone-400">
                    跨域请求，DNS 解析开销
                  </td>
                </tr>
                <tr>
                  <td className="p-3 text-stone-600">配置难度</td>
                  <td className="p-3 text-center text-sky-600 font-semibold">
                    一行导入即可
                  </td>
                  <td className="p-3 text-center text-stone-400">
                    需手动添加 link 标签
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Font best practices */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-stone-600">
            5. 字体最佳实践
          </h3>
          <div className="space-y-3">
            <div className="border-l-4 border-sky-400 bg-sky-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                1. 优先使用可变字体 (Variable Font)
              </p>
              <p className="text-xs text-stone-500">
                可变字体一个文件包含所有粗细，比加载多个静态字体文件更高效。Geist
                就是可变字体
              </p>
            </div>
            <div className="border-l-4 border-sky-400 bg-sky-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                2. 使用 CSS 变量方式注入
              </p>
              <p className="text-xs text-stone-500">
                通过{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  variable: &quot;--font-xxx&quot;
                </code>{" "}
                创建 CSS 变量，比 className
                更灵活，可在 Tailwind 中配置使用
              </p>
            </div>
            <div className="border-l-4 border-sky-400 bg-sky-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                3. 在根布局中加载字体
              </p>
              <p className="text-xs text-stone-500">
                字体作用域限于使用它的组件。在{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  app/layout.tsx
                </code>{" "}
                中加载字体可确保全应用生效
              </p>
            </div>
            <div className="border-l-4 border-sky-400 bg-sky-50/30 rounded-r-lg p-4">
              <p className="text-sm text-stone-600 font-semibold mb-1">
                4. 只加载需要的子集 (subset)
              </p>
              <p className="text-xs text-stone-500">
                通过{" "}
                <code className="bg-stone-200/60 px-1 rounded">
                  subsets: [&quot;latin&quot;]
                </code>{" "}
                仅加载需要的字符集，减小字体文件大小
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary decision tree */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-stone-600">
          Image & Font 决策总结
        </h2>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-sm overflow-x-auto leading-relaxed">
          {`图片优化决策
├─ 本地图片？
│   ├─ 是 → import Image from "next/image"
│   │       使用 public/ 路径 或 静态 import
│   └─ 否（远程图片）
│       └─ 配置 next.config.ts 的 remotePatterns
│          └─ 指定 width + height 或使用 fill
│
├─ 尺寸已知？
│   ├─ 是 → 使用 width={w} height={h}
│   └─ 否 → 使用 fill + 父容器 position: relative
│
├─ 首屏关键图片？
│   ├─ 是 → 设置 preload={true}
│   └─ 否 → 默认 lazy loading 即可
│
字体优化决策
├─ Google Fonts？
│   └─ 是 → import { FontName } from "next/font/google"
│
├─ 自定义字体？
│   └─ 是 → import localFont from "next/font/local"
│
├─ 全局使用？
│   └─ 是 → 在根 layout.tsx 中加载，使用 variable 注入 CSS 变量
│
└─ 局部使用？
    └─ 使用 className 直接应用到特定元素`}
        </pre>
      </section>
    </div>
  );
}
