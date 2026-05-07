import { headers } from "next/headers";

export default async function ProtectedPage() {
  // 读取 proxy 设置的自定义请求头
  const headersList = await headers();
  const middlewareDemo = headersList.get("x-middleware-demo");
  const requestUrl = headersList.get("x-request-url");
  const requestMethod = headersList.get("x-request-method");

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3 text-orange-700">
        受保护页面示例
      </h2>
      <p className="text-sm text-stone-500 mb-4">
        这个页面模拟了一个需要认证才能访问的「受保护」路由。
        在实际应用中，Proxy（中间件）可以在请求到达此页面之前检查用户身份。
      </p>

      {/* Proxy 执行证明 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          Proxy 已执行 -- 请求头证据
        </h3>
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <code className="bg-orange-100 px-2 py-1 rounded text-xs text-orange-700 font-mono shrink-0">
              x-middleware-demo
            </code>
            <span className="text-stone-600 text-xs break-all py-1">
              {middlewareDemo || "(未设置)"}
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
            Proxy 已成功拦截此请求！请求在到达本页面之前经过了 proxy.ts 的处理。
          </div>
        )}
      </div>

      {/* 认证保护示例代码 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          认证保护示例代码
        </h3>
        <p className="text-xs text-stone-400 mb-2">
          以下是一个典型的认证 Proxy 实现（仅做演示，本 Demo 未实际使用）：
        </p>
        <pre className="bg-stone-800 text-stone-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed">
{`// proxy.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // 检查是否有认证 token
  const token = request.cookies.get('auth-token')?.value

  // 未登录则重定向到登录页
  if (!token) {
    const loginUrl = new URL('/login', request.url)
    // 保存原始路径，登录后可以跳回
    loginUrl.searchParams.set('from',
      request.nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  // 可以验证 token 有效性
  // const isValid = await verifyToken(token)
  // if (!isValid) {
  //   return NextResponse.redirect(
  //     new URL('/login', request.url)
  //   )
  // }

  // token 有效，设置用户信息到请求头
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-user-id', 'user-123')
  requestHeaders.set('x-user-role', 'admin')

  return NextResponse.next({
    request: { headers: requestHeaders },
  })
}

export const config = {
  matcher: ['/dashboard/:path*', '/settings/:path*'],
}`}
        </pre>
      </div>

      {/* 重定向示例 */}
      <div className="bg-white/60 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-orange-600 mb-3">
          其他常见保护模式
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              基于角色的访问控制
            </div>
            <pre className="text-xs text-stone-500 bg-stone-100/50 rounded p-2 mt-1 overflow-x-auto">
{`// 检查用户角色
const role = request.cookies
  .get('role')?.value
if (role !== 'admin') {
  return NextResponse.redirect(
    new URL('/forbidden', request.url)
  )
}`}
            </pre>
          </div>
          <div className="bg-orange-50/50 border border-orange-200/60 rounded-lg p-3">
            <div className="text-xs font-semibold text-orange-600 mb-1">
              基于 IP 的限制
            </div>
            <pre className="text-xs text-stone-500 bg-stone-100/50 rounded p-2 mt-1 overflow-x-auto">
{`// 获取客户端 IP
const ip = request.headers
  .get('x-forwarded-for')
const blocked = ['1.2.3.4']
if (blocked.includes(ip ?? '')) {
  return new Response('Forbidden',
    { status: 403 })
}`}
            </pre>
          </div>
        </div>
      </div>

      {/* 重要提示 */}
      <div className="bg-orange-50/60 border border-orange-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-orange-600 mb-2">
          安全最佳实践
        </h3>
        <ul className="text-xs text-stone-500 space-y-1.5">
          <li>
            &bull; Proxy 不应是唯一的安全层 -- 始终在 Server Action 和 API 路由中也验证权限
          </li>
          <li>
            &bull; 避免在 Proxy 中执行重型逻辑（如数据库查询），它应该快速执行
          </li>
          <li>
            &bull; matcher 变更或重构可能意外移除 Proxy 覆盖，每个 Server Function 内部也应验证权限
          </li>
          <li>
            &bull; 不要在请求头中传递敏感数据，避免泄露到外部服务
          </li>
        </ul>
      </div>
    </div>
  );
}
