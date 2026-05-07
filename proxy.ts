import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Next.js 16 将 middleware 重命名为 proxy
// 文件名从 middleware.ts 改为 proxy.ts，函数名从 middleware 改为 proxy
// 这个 proxy 会在匹配的请求到达页面之前执行

export function proxy(request: NextRequest) {
  // 记录请求日志
  console.log(`[Proxy] ${request.method} ${request.nextUrl.pathname} - ${new Date().toISOString()}`)

  // 克隆请求头并添加自定义请求头（传递给上游页面/路由）
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-middleware-demo', `proxy-executed-at-${Date.now()}`)
  requestHeaders.set('x-request-url', request.nextUrl.pathname)
  requestHeaders.set('x-request-method', request.method)

  // 使用 NextResponse.next() 继续请求处理
  // request.headers 会将自定义请求头传递给上游的页面组件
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
}
