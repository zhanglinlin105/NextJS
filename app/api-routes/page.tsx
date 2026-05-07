"use client";

import Link from "next/link";
import { useState, useCallback } from "react";

// ---------- 类型 ----------
interface ApiResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: unknown;
  duration: number;
}

interface RequestLog {
  id: number;
  method: string;
  url: string;
  body?: string;
  response: ApiResponse;
  timestamp: string;
}

// ---------- 预设请求 ----------
const PRESETS = [
  {
    label: "获取所有 Todos",
    method: "GET",
    url: "/api-routes/api/todos",
    body: "",
    desc: "GET 请求获取 todo 列表",
  },
  {
    label: "筛选已完成",
    method: "GET",
    url: "/api-routes/api/todos?completed=true",
    body: "",
    desc: "使用 searchParams 过滤",
  },
  {
    label: "创建 Todo",
    method: "POST",
    url: "/api-routes/api/todos",
    body: JSON.stringify({ title: "新的待办事项", completed: false }, null, 2),
    desc: "POST 请求创建新 todo",
  },
  {
    label: "获取单个 Todo",
    method: "GET",
    url: "/api-routes/api/todos/1",
    body: "",
    desc: "动态路由 [id] 参数",
  },
  {
    label: "更新 Todo",
    method: "PUT",
    url: "/api-routes/api/todos/1",
    body: JSON.stringify({ title: "已更新的标题", completed: true }, null, 2),
    desc: "PUT 请求更新 todo",
  },
  {
    label: "删除 Todo",
    method: "DELETE",
    url: "/api-routes/api/todos/3",
    body: "",
    desc: "DELETE 请求删除 todo",
  },
  {
    label: "404 测试",
    method: "GET",
    url: "/api-routes/api/todos/999",
    body: "",
    desc: "请求不存在的资源",
  },
  {
    label: "请求信息演示",
    method: "GET",
    url: "/api-routes/api/demo?name=test&page=1",
    body: "",
    desc: "展示 headers、cookies 等信息",
  },
  {
    label: "POST 回显",
    method: "POST",
    url: "/api-routes/api/demo",
    body: JSON.stringify({ message: "Hello Route Handler!" }, null, 2),
    desc: "POST 请求体回显",
  },
  {
    label: "验证错误",
    method: "POST",
    url: "/api-routes/api/todos",
    body: JSON.stringify({ wrong_field: "oops" }, null, 2),
    desc: "缺少 title 字段触发 400",
  },
] as const;

// ---------- 方法颜色映射 ----------
const METHOD_COLORS: Record<string, string> = {
  GET: "bg-emerald-100 text-emerald-700 border-emerald-300",
  POST: "bg-blue-100 text-blue-700 border-blue-300",
  PUT: "bg-amber-100 text-amber-700 border-amber-300",
  DELETE: "bg-rose-100 text-rose-700 border-rose-300",
  PATCH: "bg-purple-100 text-purple-700 border-purple-300",
};

const STATUS_COLORS: Record<string, string> = {
  "2": "text-emerald-600",
  "3": "text-blue-600",
  "4": "text-amber-600",
  "5": "text-rose-600",
};

function getStatusColor(status: number): string {
  const key = String(status)[0];
  return STATUS_COLORS[key] || "text-stone-600";
}

// ---------- 主组件 ----------
export default function ApiRoutesPage() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("/api-routes/api/todos");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<RequestLog[]>([]);
  const [logCounter, setLogCounter] = useState(0);

  const sendRequest = useCallback(async () => {
    setLoading(true);
    const start = performance.now();

    try {
      const options: RequestInit = {
        method,
        headers: { "Content-Type": "application/json" },
      };

      if (method !== "GET" && method !== "DELETE" && body.trim()) {
        options.body = body;
      }

      const res = await fetch(url, options);
      const duration = Math.round(performance.now() - start);

      let responseBody: unknown;
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        responseBody = await res.json();
      } else {
        responseBody = await res.text();
      }

      // 提取部分响应头
      const responseHeaders: Record<string, string> = {};
      res.headers.forEach((value, key) => {
        responseHeaders[key] = value;
      });

      const log: RequestLog = {
        id: logCounter + 1,
        method,
        url,
        body: method !== "GET" && method !== "DELETE" ? body : undefined,
        response: {
          status: res.status,
          statusText: res.statusText,
          headers: responseHeaders,
          body: responseBody,
          duration,
        },
        timestamp: new Date().toLocaleTimeString("zh-CN"),
      };

      setLogs((prev) => [log, ...prev]);
      setLogCounter((c) => c + 1);
    } catch (err) {
      const duration = Math.round(performance.now() - start);
      const log: RequestLog = {
        id: logCounter + 1,
        method,
        url,
        response: {
          status: 0,
          statusText: "Network Error",
          headers: {},
          body: { error: String(err) },
          duration,
        },
        timestamp: new Date().toLocaleTimeString("zh-CN"),
      };
      setLogs((prev) => [log, ...prev]);
      setLogCounter((c) => c + 1);
    } finally {
      setLoading(false);
    }
  }, [method, url, body, logCounter]);

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setMethod(preset.method);
    setUrl(preset.url);
    setBody(preset.body);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-6">
      <div className="border-2 border-teal-200 rounded-xl p-5 bg-teal-50/10">
        {/* 标题 */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Link
              href="/"
              className="text-xs px-3 py-1.5 rounded-full border border-stone-200/60 bg-white/50 text-stone-500 hover:border-teal-300 hover:text-teal-600 transition-all"
            >
              &larr; 返回首页
            </Link>
          </div>
          <h2 className="text-lg font-semibold text-stone-700">
            API Routes (Route Handlers)
          </h2>
          <p className="text-sm text-stone-500 leading-relaxed mt-1">
            Route Handlers 允许你在 App Router 中创建自定义 API 端点。
            通过在 <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">route.ts</code> 文件中导出
            HTTP 方法函数（GET、POST、PUT、DELETE 等），即可定义对应的请求处理器。
          </p>
        </div>

        {/* 核心概念 */}
        <div className="bg-white/40 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-stone-600 mb-3">核心概念</h3>
          <ul className="text-sm text-stone-500 space-y-2">
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold shrink-0">1.</span>
              <span>
                <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">route.ts</code>{" "}
                文件定义 API 端点，导出的函数名就是 HTTP 方法（GET、POST、PUT、DELETE...）
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold shrink-0">2.</span>
              <span>
                使用标准 Web <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">Request</code> /{" "}
                <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">Response</code> API，
                Next.js 扩展为 <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">NextRequest</code> /{" "}
                <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">NextResponse</code>
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold shrink-0">3.</span>
              <span>
                <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">route.ts</code> 和{" "}
                <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">page.tsx</code>{" "}
                <strong className="text-stone-600">不能</strong>在同一层级同时存在
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-teal-500 font-bold shrink-0">4.</span>
              <span>
                动态路由参数通过第二个参数的{" "}
                <code className="bg-teal-100/60 px-1.5 rounded text-xs text-teal-700">params</code> 获取
              </span>
            </li>
          </ul>
        </div>

        {/* Next.js 16 Breaking Change 提示 */}
        <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-amber-600 mb-2">
            Next.js 16 重大变更
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed mb-3">
            从 Next.js 15 开始，Route Handler 的{" "}
            <code className="bg-amber-100/60 px-1 rounded text-amber-700">params</code>{" "}
            变为 <strong className="text-stone-600">Promise</strong>，必须使用{" "}
            <code className="bg-amber-100/60 px-1 rounded text-amber-700">await</code> 才能获取参数值
            （→ <Link href="/client-server/params-searchparams" className="text-violet-500 hover:underline">params 完整讲解</Link>）。
            可以使用 <code className="bg-amber-100/60 px-1 rounded text-amber-700">RouteContext</code> 类型帮助器获得强类型支持。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="text-xs font-semibold text-rose-500 mb-1">旧写法（已废弃）</div>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ❌ 不再可用
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id  // 直接访问
}`}
              </pre>
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-500 mb-1">新写法（Next.js 16）</div>
              <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// ✅ params 是 Promise
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params  // 必须 await
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* 文件结构与 URL 映射 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white/40 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-stone-600 mb-2">文件结构</h3>
            <pre className="text-xs text-stone-500 leading-relaxed">
{`app/api-routes/
├── page.tsx              ← 本页面（API 测试器）
└── api/
    ├── todos/
    │   ├── route.ts      ← GET/POST 处理器
    │   └── [id]/
    │       └── route.ts  ← GET/PUT/DELETE 处理器
    └── demo/
        └── route.ts      ← 功能演示处理器`}
            </pre>
          </div>
          <div className="bg-white/40 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-stone-600 mb-2">URL 映射</h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <code className="bg-stone-100 px-2 py-0.5 rounded text-stone-600">todos/route.ts</code>
                <span className="text-stone-400">&rarr;</span>
                <code className="bg-teal-100/60 px-2 py-0.5 rounded text-teal-700">/api-routes/api/todos</code>
              </div>
              <div className="flex items-center gap-2">
                <code className="bg-stone-100 px-2 py-0.5 rounded text-stone-600">[id]/route.ts</code>
                <span className="text-stone-400">&rarr;</span>
                <code className="bg-teal-100/60 px-2 py-0.5 rounded text-teal-700">/api-routes/api/todos/:id</code>
              </div>
              <div className="flex items-center gap-2">
                <code className="bg-stone-100 px-2 py-0.5 rounded text-stone-600">demo/route.ts</code>
                <span className="text-stone-400">&rarr;</span>
                <code className="bg-teal-100/60 px-2 py-0.5 rounded text-teal-700">/api-routes/api/demo</code>
              </div>
            </div>
            <p className="text-xs text-stone-400 mt-3">
              route.ts 可以放在 app 目录下的任何位置，
              URL 路径与文件系统路径一一对应。
            </p>
          </div>
        </div>

        {/* route.ts 代码示例 */}
        <div className="bg-teal-50/30 border border-teal-200 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-teal-600 mb-2">route.ts 基本模式</h3>
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// app/api-routes/api/todos/route.ts
import { NextRequest } from "next/server"

// GET  /api-routes/api/todos
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const filter = searchParams.get("completed")
  // ... 查询数据
  return Response.json({ data: todos })
}

// POST /api-routes/api/todos
export async function POST(request: NextRequest) {
  const body = await request.json()  // 解析请求体
  // ... 创建数据
  return Response.json({ data: newTodo }, { status: 201 })
}

// ——————— 动态路由 [id] ———————
// app/api-routes/api/todos/[id]/route.ts
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }  // ⚠️ Promise!
) {
  const { id } = await params  // 必须 await
  // ... 根据 id 查找
  return Response.json({ data: todo })
}`}
          </pre>
        </div>

        {/* ===== API 测试器 ===== */}
        <div className="bg-white/60 rounded-lg border border-teal-200 p-4 mb-6">
          <h3 className="text-sm font-semibold text-teal-700 mb-4">
            API 测试器（Interactive Playground）
          </h3>

          {/* 预设按钮 */}
          <div className="mb-4">
            <div className="text-xs text-stone-400 mb-2">快速预设：</div>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => applyPreset(preset)}
                  className="text-xs px-2.5 py-1.5 rounded-lg border border-stone-200/60 bg-white/80 text-stone-500 hover:border-teal-300 hover:text-teal-600 hover:bg-teal-50/30 transition-all"
                  title={preset.desc}
                >
                  <span
                    className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-mono font-bold mr-1.5 border ${
                      METHOD_COLORS[preset.method] || "bg-stone-100 text-stone-600"
                    }`}
                  >
                    {preset.method}
                  </span>
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 请求输入区 */}
          <div className="space-y-3">
            {/* 方法 + URL */}
            <div className="flex gap-2">
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-sm font-mono font-bold text-stone-600 focus:outline-none focus:border-teal-400"
              >
                {["GET", "POST", "PUT", "DELETE", "PATCH"].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-stone-200 bg-white text-sm font-mono text-stone-600 focus:outline-none focus:border-teal-400"
                placeholder="/api-routes/api/todos"
              />
              <button
                onClick={sendRequest}
                disabled={loading}
                className="px-5 py-2 rounded-lg bg-teal-500 text-white text-sm font-semibold hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? "发送中..." : "发送"}
              </button>
            </div>

            {/* 请求体（非 GET 时显示） */}
            {method !== "GET" && method !== "DELETE" && (
              <div>
                <div className="text-xs text-stone-400 mb-1">请求体 (JSON)：</div>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 bg-white text-sm font-mono text-stone-600 focus:outline-none focus:border-teal-400 resize-y"
                  rows={4}
                  placeholder='{"title": "新的待办事项"}'
                />
              </div>
            )}
          </div>
        </div>

        {/* ===== 请求日志 ===== */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-stone-600">
              请求记录 {logs.length > 0 && <span className="text-stone-400 font-normal">({logs.length})</span>}
            </h3>
            {logs.length > 0 && (
              <button
                onClick={() => setLogs([])}
                className="text-xs text-stone-400 hover:text-rose-500 transition-colors"
              >
                清空
              </button>
            )}
          </div>

          {logs.length === 0 ? (
            <div className="text-center py-12 text-stone-400 text-sm">
              <div className="text-3xl mb-2 opacity-30">&#x1f4e1;</div>
              点击上方的预设按钮或自定义请求，发送 API 请求查看结果
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="bg-white/50 rounded-lg border border-stone-200/60 overflow-hidden"
                >
                  {/* 请求头 */}
                  <div className="flex items-center gap-2 px-3 py-2 bg-stone-50/50 border-b border-stone-100">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-mono font-bold border ${
                        METHOD_COLORS[log.method] || "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {log.method}
                    </span>
                    <code className="text-xs text-stone-500 font-mono flex-1 truncate">
                      {log.url}
                    </code>
                    <span
                      className={`text-xs font-bold font-mono ${getStatusColor(
                        log.response.status
                      )}`}
                    >
                      {log.response.status} {log.response.statusText}
                    </span>
                    <span className="text-xs text-stone-400">{log.response.duration}ms</span>
                    <span className="text-xs text-stone-300">{log.timestamp}</span>
                  </div>

                  {/* 请求体（如果有） */}
                  {log.body && (
                    <div className="px-3 py-2 border-b border-stone-100">
                      <div className="text-xs text-stone-400 mb-1">Request Body:</div>
                      <pre className="text-xs font-mono text-stone-500 bg-stone-50 rounded p-2 overflow-x-auto max-h-24 overflow-y-auto">
                        {log.body}
                      </pre>
                    </div>
                  )}

                  {/* 响应体 */}
                  <div className="px-3 py-2">
                    <div className="text-xs text-stone-400 mb-1">Response Body:</div>
                    <pre className="text-xs font-mono text-stone-500 bg-stone-50 rounded p-2 overflow-x-auto max-h-60 overflow-y-auto">
                      {typeof log.response.body === "string"
                        ? log.response.body
                        : JSON.stringify(log.response.body, null, 2)}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 注意事项 */}
        <div className="bg-amber-50/40 border border-amber-200 rounded-lg p-4 mt-6">
          <h3 className="text-sm font-semibold text-amber-600 mb-2">注意事项</h3>
          <ul className="text-xs text-stone-500 space-y-1.5">
            <li>
              <span className="text-amber-500 font-bold">!</span>{" "}
              <code className="bg-amber-100/60 px-1 rounded text-amber-700">route.ts</code> 和{" "}
              <code className="bg-amber-100/60 px-1 rounded text-amber-700">page.tsx</code>{" "}
              不能在同一个目录层级同时存在。因此本 demo 将 API 路由放在{" "}
              <code className="bg-amber-100/60 px-1 rounded text-amber-700">api-routes/api/</code> 子目录下
            </li>
            <li>
              <span className="text-amber-500 font-bold">!</span>{" "}
              默认情况下 Route Handler 不会被缓存（Next.js 15+ 变更）。可通过{" "}
              <code className="bg-amber-100/60 px-1 rounded text-amber-700">export const dynamic = &apos;force-static&apos;</code>{" "}
              手动开启缓存
            </li>
            <li>
              <span className="text-amber-500 font-bold">!</span>{" "}
              Route Handlers 使用标准 Web API（Request/Response），不需要像 Pages Router 的 API Routes 那样使用{" "}
              <code className="bg-amber-100/60 px-1 rounded text-amber-700">req.query</code>、
              <code className="bg-amber-100/60 px-1 rounded text-amber-700">res.status()</code> 等自定义 API
            </li>
            <li>
              <span className="text-amber-500 font-bold">!</span>{" "}
              本 demo 使用内存数据（globalThis），刷新页面后数据会重置。实际项目中应使用数据库
            </li>
          </ul>
        </div>

        {/* 对比表 */}
        <div className="bg-white/40 rounded-lg p-4 mt-6">
          <h3 className="text-sm font-semibold text-stone-600 mb-3">
            Route Handlers vs <Link href="/server-actions" className="text-rose-500 hover:underline">Server Actions</Link> 对比
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-stone-500">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="text-left py-2 px-2 text-stone-600">特性</th>
                  <th className="text-left py-2 px-2 text-teal-600">Route Handlers</th>
                  <th className="text-left py-2 px-2 text-rose-600">Server Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr>
                  <td className="py-2 px-2 font-medium">文件</td>
                  <td className="py-2 px-2"><code className="bg-teal-50 px-1 rounded">route.ts</code></td>
                  <td className="py-2 px-2"><code className="bg-rose-50 px-1 rounded">&apos;use server&apos;</code> 函数</td>
                </tr>
                <tr>
                  <td className="py-2 px-2 font-medium">HTTP 方法</td>
                  <td className="py-2 px-2">GET / POST / PUT / DELETE / PATCH</td>
                  <td className="py-2 px-2">仅 POST</td>
                </tr>
                <tr>
                  <td className="py-2 px-2 font-medium">使用场景</td>
                  <td className="py-2 px-2">构建 RESTful API / Webhook / 第三方集成</td>
                  <td className="py-2 px-2">表单提交 / 数据变更</td>
                </tr>
                <tr>
                  <td className="py-2 px-2 font-medium">调用方式</td>
                  <td className="py-2 px-2">fetch() / 任何 HTTP 客户端</td>
                  <td className="py-2 px-2">form action / 直接调用函数</td>
                </tr>
                <tr>
                  <td className="py-2 px-2 font-medium">渐进增强</td>
                  <td className="py-2 px-2">否</td>
                  <td className="py-2 px-2">是（无 JS 也可提交表单）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
