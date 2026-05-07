import { headers } from "next/headers";

export default async function MiddlewareDemoPage() {
  // 读取 proxy（中间件）设置的自定义请求头
  const headersList = await headers();
  const middlewareDemo = headersList.get("x-middleware-demo");
  const requestUrl = headersList.get("x-request-url");
  const requestMethod = headersList.get("x-request-method");

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3 text-orange-700">
        Middleware / Proxy（中间件）
      </h2>
      <p className="text-sm text-stone-500 mb-4">
        Middleware（中间件）是在请求到达页面<strong className="text-stone-600">之前</strong>执行的代码。
        它可以修改请求、重定向、重写、设置请求头等。
      </p>
      <p className="text-sm text-stone-500 mb-6">
        <strong className="text-orange-600">Next.js 16 重要变更：</strong>
        <code className="bg-orange-100/60 px-1.5 rounded text-xs">middleware.ts</code> 已被废弃，
        重命名为 <code className="bg-orange-100/60 px-1.5 rounded text-xs">proxy.ts</code>，
        导出函数名也从 <code className="bg-orange-100/60 px-1.5 rounded text-xs">middleware</code> 改为
        <code className="bg-orange-100/60 px-1.5 rounded text-xs">proxy</code>。
        功能完全相同，只是命名约定更新了。
      </p>

      {/* 请求流程可视化 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          请求执行流程
        </h3>
        <div className="flex items-center gap-2 flex-wrap text-sm">
          <div className="px-3 py-2 bg-stone-100 rounded-lg border border-stone-200 text-stone-600 font-medium">
            Client 请求
          </div>
          <span className="text-orange-400 font-bold text-lg">&rarr;</span>
          <div className="px-3 py-2 bg-orange-100 rounded-lg border-2 border-orange-400 text-orange-700 font-bold">
            Proxy（中间件）
          </div>
          <span className="text-orange-400 font-bold text-lg">&rarr;</span>
          <div className="px-3 py-2 bg-stone-100 rounded-lg border border-stone-200 text-stone-600 font-medium">
            Route Handler / Page
          </div>
          <span className="text-orange-400 font-bold text-lg">&rarr;</span>
          <div className="px-3 py-2 bg-stone-100 rounded-lg border border-stone-200 text-stone-600 font-medium">
            Response 响应
          </div>
        </div>
        <p className="text-xs text-stone-400 mt-3">
          Proxy 在所有路由之前执行，可以在请求到达页面前进行拦截和修改
        </p>
      </div>

      {/* 中间件注入的请求头 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          Proxy 注入的请求头（实时数据）
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          以下请求头由 <code className="bg-stone-200/60 px-1 rounded">proxy.ts</code> 在请求到达本页面之前设置，
          页面通过 <code className="bg-stone-200/60 px-1 rounded">headers()</code> 函数读取：
        </p>
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <code className="bg-orange-100 px-2 py-1 rounded text-xs text-orange-700 font-mono shrink-0">
              x-middleware-demo
            </code>
            <span className="text-stone-600 text-xs break-all py-1">
              {middlewareDemo || "(未设置 - proxy 未执行)"}
            </span>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <code className="bg-orange-100 px-2 py-1 rounded text-xs text-orange-700 font-mono shrink-0">
              x-request-url
            </code>
            <span className="text-stone-600 text-xs break-all py-1">
              {requestUrl || "(未设置)"}
            </span>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <code className="bg-orange-100 px-2 py-1 rounded text-xs text-orange-700 font-mono shrink-0">
              x-request-method
            </code>
            <span className="text-stone-600 text-xs break-all py-1">
              {requestMethod || "(未设置)"}
            </span>
          </div>
        </div>
        {middlewareDemo && (
          <div className="mt-3 text-xs text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200">
            Proxy 已成功执行！上面的请求头值证明请求经过了 proxy.ts 的处理。
          </div>
        )}
      </div>

      {/* proxy.ts 源码 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          proxy.ts 源码
        </h3>
        <p className="text-xs text-stone-400 mb-2">
          文件位置：项目根目录（与 <code className="bg-stone-200/60 px-1 rounded">app/</code> 同级），
          不能放在 <code className="bg-stone-200/60 px-1 rounded">app/</code> 内部
        </p>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
{`import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Next.js 16 将 middleware 重命名为 proxy
// 文件名: proxy.ts（不是 middleware.ts）
// 函数名: proxy（不是 middleware）

export function proxy(request: NextRequest) {
  // 记录请求日志
  console.log(\`[Proxy] \${request.method} \${request.nextUrl.pathname}\`)

  // 克隆请求头并添加自定义请求头
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-middleware-demo',
    \`proxy-executed-at-\${Date.now()}\`)
  requestHeaders.set('x-request-url',
    request.nextUrl.pathname)
  requestHeaders.set('x-request-method',
    request.method)

  // 继续请求处理，将修改后的请求头传递给上游
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })

  return response
}

// matcher 配置：只对匹配的路径执行 proxy
export const config = {
  matcher: ['/middleware-demo/:path*'],
}`}
        </pre>
      </div>

      {/* Matcher 配置说明 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          Matcher 配置选项
        </h3>
        <div className="space-y-3 text-sm text-stone-500">
          <div>
            <code className="bg-stone-200/60 px-1.5 rounded text-xs font-mono">
              {`matcher: '/about'`}
            </code>
            <span className="text-xs ml-2">单个路径匹配</span>
          </div>
          <div>
            <code className="bg-stone-200/60 px-1.5 rounded text-xs font-mono">
              {`matcher: ['/about', '/contact']`}
            </code>
            <span className="text-xs ml-2">多个路径匹配</span>
          </div>
          <div>
            <code className="bg-stone-200/60 px-1.5 rounded text-xs font-mono">
              {`matcher: '/about/:path*'`}
            </code>
            <span className="text-xs ml-2">匹配 /about 及其所有子路径</span>
          </div>
          <div>
            <code className="bg-stone-200/60 px-1.5 rounded text-xs font-mono">
              {`matcher: '/((?!api|_next).*)'`}
            </code>
            <span className="text-xs ml-2">正则排除特定路径</span>
          </div>
          <div>
            <code className="bg-stone-200/60 px-1.5 rounded text-xs font-mono whitespace-pre-wrap">
              {`matcher: [{ source: '/api/:path*', has: [...], missing: [...] }]`}
            </code>
            <span className="text-xs ml-2">高级条件匹配（has/missing）</span>
          </div>
        </div>
      </div>

      {/* 常见使用场景 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          常见使用场景
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              认证 / 授权
            </div>
            <p className="text-xs text-stone-500">
              检查用户 token 或 session，未登录则重定向到登录页
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              重定向 (Redirects)
            </div>
            <p className="text-xs text-stone-500">
              基于条件将请求重定向到不同 URL，如旧路径迁移
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              重写 (Rewrites)
            </div>
            <p className="text-xs text-stone-500">
              保持 URL 不变但实际请求不同路径，常用于 A/B 测试
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              设置请求头 (Headers)
            </div>
            <p className="text-xs text-stone-500">
              添加、修改请求头，传递信息给下游页面或 API
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              速率限制 (Rate Limiting)
            </div>
            <p className="text-xs text-stone-500">
              限制某个 IP 或用户的请求频率，防止滥用
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              日志记录 (Logging)
            </div>
            <p className="text-xs text-stone-500">
              记录请求信息用于监控和调试
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              国际化 / 语言检测 (i18n)
            </div>
            <p className="text-xs text-stone-500">
              检测用户语言偏好并重定向到对应语言版本
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              CORS 处理
            </div>
            <p className="text-xs text-stone-500">
              设置跨域请求头，处理 preflight OPTIONS 请求
            </p>
          </div>
        </div>
      </div>

      {/* 执行顺序 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          完整执行顺序
        </h3>
        <div className="space-y-1.5">
          {[
            { step: "1", label: "next.config.js 中的 headers", active: false },
            { step: "2", label: "next.config.js 中的 redirects", active: false },
            { step: "3", label: "Proxy（重写、重定向等）", active: true },
            { step: "4", label: "next.config.js 中的 beforeFiles rewrites", active: false },
            { step: "5", label: "文件系统路由（public/、_next/static/、app/）", active: false },
            { step: "6", label: "next.config.js 中的 afterFiles rewrites", active: false },
            { step: "7", label: "动态路由（/blog/[slug]）", active: false },
            { step: "8", label: "next.config.js 中的 fallback rewrites", active: false },
          ].map((item) => (
            <div
              key={item.step}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                item.active
                  ? "bg-orange-100 border-2 border-orange-400 text-orange-700 font-bold"
                  : "bg-stone-50 border border-stone-200/60 text-stone-500"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  item.active
                    ? "bg-orange-500 text-white"
                    : "bg-stone-200 text-stone-500"
                }`}
              >
                {item.step}
              </span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* 页面中读取请求头 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          页面中读取 Proxy 设置的请求头
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
{`import { headers } from 'next/headers'

// Server Component 中读取请求头
export default async function Page() {
  const headersList = await headers()

  // 读取 proxy.ts 中设置的自定义请求头
  const demo = headersList.get('x-middleware-demo')
  const url = headersList.get('x-request-url')
  const method = headersList.get('x-request-method')

  return <div>Proxy header: {demo}</div>
}`}
        </pre>
        <p className="text-xs text-stone-400 mt-2">
          注意：<code className="bg-stone-200/60 px-1 rounded">headers()</code> 在 Next.js 15+ 中是
          <strong className="text-stone-600"> 异步函数</strong>，需要 <code className="bg-stone-200/60 px-1 rounded">await</code>
        </p>
      </div>

      {/* Next.js 16 变更说明 */}
      <div className="bg-orange-50/60 border border-orange-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-orange-600 mb-2">
          Next.js 16 变更：middleware &rarr; proxy
        </h3>
        <div className="text-xs text-stone-500 space-y-2">
          <p>
            Next.js 16 将 <code className="bg-orange-100/60 px-1 rounded">middleware.ts</code> 重命名为
            <code className="bg-orange-100/60 px-1 rounded">proxy.ts</code>。原因包括：
          </p>
          <ul className="space-y-1 ml-3">
            <li>
              &bull; &ldquo;middleware&rdquo; 容易与 Express.js 的中间件概念混淆
            </li>
            <li>
              &bull; &ldquo;proxy&rdquo; 更准确地描述了它的网络代理行为
            </li>
            <li>
              &bull; 明确功能边界，鼓励开发者优先使用更合适的 API
            </li>
          </ul>
          <p className="mt-2">
            迁移命令：
            <code className="bg-stone-800 text-stone-300 px-2 py-0.5 rounded text-xs ml-1">
              npx @next/codemod@canary middleware-to-proxy .
            </code>
          </p>
        </div>
      </div>
    </div>
  );
}
