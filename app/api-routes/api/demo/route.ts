/**
 * Route Handler 功能演示
 *
 * 文件路径：app/api-routes/api/demo/route.ts
 * 对应 URL：/api-routes/api/demo
 *
 * 展示 Route Handler 的各种功能：
 * - 读取请求头 (Headers)
 * - 读取 URL 和查询参数 (searchParams)
 * - 读取 cookies
 * - 解析请求体
 * - 设置响应头
 */

import { NextRequest } from "next/server";
import { cookies, headers } from "next/headers";

// ---------- GET：展示请求信息 ----------
export async function GET(request: NextRequest) {
  // 方式一：通过 request 对象读取
  const url = request.nextUrl;
  const searchParams = Object.fromEntries(url.searchParams.entries());
  const userAgent = request.headers.get("user-agent") || "未知";
  const accept = request.headers.get("accept") || "未知";

  // 方式二：通过 next/headers 函数读取（适用于不接收 request 参数的场景）
  const headersList = await headers();
  const host = headersList.get("host") || "未知";

  // 读取 cookies
  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll().map((c) => ({
    name: c.name,
    value: c.value.substring(0, 20) + (c.value.length > 20 ? "..." : ""),
  }));

  // 构造响应并设置自定义响应头
  return new Response(
    JSON.stringify(
      {
        success: true,
        message: "这是一个 Route Handler 功能演示",
        request_info: {
          method: "GET",
          pathname: url.pathname,
          searchParams,
          host,
        },
        headers_sample: {
          "user-agent": userAgent.substring(0, 80) + "...",
          accept,
          host,
        },
        cookies: allCookies.length > 0 ? allCookies : "无 cookies",
        tips: [
          "Route Handler 使用标准 Web Request/Response API",
          "NextRequest 扩展了 Request，提供 nextUrl、cookies 等便捷方法",
          "可以通过 next/headers 的 headers() 和 cookies() 函数读取请求信息",
          "搜索参数通过 request.nextUrl.searchParams 获取",
        ],
      },
      null,
      2
    ),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        // 自定义响应头
        "X-Demo-Header": "Hello from Route Handler!",
        "X-Powered-By": "Next.js Route Handler Demo",
      },
    }
  );
}

// ---------- POST：回显请求体 ----------
export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let body: unknown;

    // 根据 Content-Type 解析请求体
    if (contentType.includes("application/json")) {
      body = await request.json();
    } else if (contentType.includes("text/plain")) {
      body = await request.text();
    } else {
      body = await request.text();
    }

    return Response.json({
      success: true,
      message: "请求体回显",
      echo: {
        content_type: contentType,
        body,
        received_at: new Date().toISOString(),
      },
      request_info: {
        method: "POST",
        pathname: request.nextUrl.pathname,
        headers_count: [...request.headers.entries()].length,
      },
    });
  } catch {
    return Response.json(
      { success: false, error: "无法解析请求体" },
      { status: 400 }
    );
  }
}
