export default function ServerInfo() {
  const now = new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const nodeEnv = process.env.NODE_ENV;
  const nodeVersion = process.version;

  return (
    <div className="border-l-4 border-green-500 bg-green-50/40 rounded-r-lg p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded">
          Server Component
        </span>
        <span className="text-xs text-stone-400">
          ServerInfo.tsx — 无需任何指令，默认就是服务端组件
        </span>
      </div>

      <p className="text-sm text-stone-600 font-semibold mb-1">
        这是服务端组件
      </p>
      <p className="text-sm text-stone-500 mb-4">
        服务端组件在服务器上渲染，可以直接访问服务端资源（环境变量、数据库、文件系统等），
        渲染结果以 HTML 发送到浏览器，<strong className="text-stone-600">不会增加客户端 JS 体积</strong>。
      </p>

      {/* 服务端数据展示 */}
      <div className="bg-white/60 rounded-lg p-4 mb-4">
        <h4 className="text-sm font-semibold text-stone-600 mb-3">服务端数据（仅服务端可获取）</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-stone-400 w-40 shrink-0">process.env.NODE_ENV:</span>
            <code className="bg-green-100 px-2 py-0.5 rounded text-xs font-bold text-green-700">
              {nodeEnv}
            </code>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-stone-400 w-40 shrink-0">Node.js 版本:</span>
            <code className="bg-green-100 px-2 py-0.5 rounded text-xs font-bold text-green-700">
              {nodeVersion}
            </code>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-stone-400 w-40 shrink-0">服务端渲染时间:</span>
            <code className="bg-green-100 px-2 py-0.5 rounded text-xs font-bold text-green-700">
              {now}
            </code>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-stone-400 w-40 shrink-0">运行平台:</span>
            <code className="bg-green-100 px-2 py-0.5 rounded text-xs font-bold text-green-700">
              {typeof window === "undefined" ? "服务端 (Node.js)" : "客户端 (Browser)"}
            </code>
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div>
        <h4 className="text-sm font-semibold text-stone-600 mb-2">关键代码</h4>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// 不需要 "use client" 指令
// 默认就是 Server Component

export default function ServerInfo() {
  // 可以直接访问服务端 API
  const env = process.env.NODE_ENV;
  const time = new Date().toLocaleString("zh-CN");

  // 甚至可以直接 await 异步操作
  // const data = await db.query("SELECT ...");
  // const file = await fs.readFile("...");

  return <div>{env} - {time}</div>;
}`}
        </pre>
      </div>
    </div>
  );
}
