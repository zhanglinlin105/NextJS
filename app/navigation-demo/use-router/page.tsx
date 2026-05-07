"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UseRouterPage() {
  const router = useRouter();
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString("zh-CN")}] ${message}`,
      ...prev.slice(0, 9),
    ]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          useRouter() Hook 演示
        </h2>
        <p className="text-sm text-stone-500 mb-1">
          <code className="bg-cyan-100/60 px-1.5 rounded text-xs text-cyan-700">
            useRouter()
          </code>{" "}
          允许在客户端组件中编程式地改变路由。适用于事件处理器中的导航场景。
        </p>
        <div className="mt-2 bg-amber-50/50 border border-amber-200 rounded-lg p-3">
          <p className="text-xs text-amber-700">
            <strong>注意：</strong>useRouter 必须在{" "}
            <code className="bg-amber-100/60 px-1 rounded">&apos;use client&apos;</code>{" "}
            客户端组件中使用。如果不需要编程式导航，推荐使用 {"<Link>"} 组件。
          </p>
        </div>
      </div>

      {/* 操作按钮区 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          交互式演示
        </h3>
        <p className="text-xs text-stone-400 mb-4">
          点击下方按钮体验 useRouter 的各种方法，操作日志会显示在下方。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* router.push */}
          <div className="border border-sky-200 rounded-lg p-3 bg-sky-50/30">
            <div className="font-mono text-xs text-sky-600 mb-1">
              router.push(url)
            </div>
            <p className="text-xs text-stone-400 mb-2">
              导航到新页面，添加历史记录条目
            </p>
            <button
              onClick={() => {
                addLog("router.push('/navigation-demo/link-demo')");
                router.push("/navigation-demo/link-demo");
              }}
              className="text-xs px-3 py-1.5 rounded-lg border border-sky-300 bg-sky-100/50 text-sky-600 hover:bg-sky-200/50 transition-all cursor-pointer"
            >
              Push 到 Link 页面
            </button>
          </div>

          {/* router.replace */}
          <div className="border border-amber-200 rounded-lg p-3 bg-amber-50/30">
            <div className="font-mono text-xs text-amber-600 mb-1">
              router.replace(url)
            </div>
            <p className="text-xs text-stone-400 mb-2">
              导航到新页面，替换当前历史记录
            </p>
            <button
              onClick={() => {
                addLog("router.replace('/navigation-demo/link-demo')");
                router.replace("/navigation-demo/link-demo");
              }}
              className="text-xs px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-100/50 text-amber-600 hover:bg-amber-200/50 transition-all cursor-pointer"
            >
              Replace 到 Link 页面
            </button>
          </div>

          {/* router.back */}
          <div className="border border-emerald-200 rounded-lg p-3 bg-emerald-50/30">
            <div className="font-mono text-xs text-emerald-600 mb-1">
              router.back()
            </div>
            <p className="text-xs text-stone-400 mb-2">
              返回浏览器历史记录中的上一页
            </p>
            <button
              onClick={() => {
                addLog("router.back()");
                router.back();
              }}
              className="text-xs px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-100/50 text-emerald-600 hover:bg-emerald-200/50 transition-all cursor-pointer"
            >
              后退
            </button>
          </div>

          {/* router.forward */}
          <div className="border border-violet-200 rounded-lg p-3 bg-violet-50/30">
            <div className="font-mono text-xs text-violet-600 mb-1">
              router.forward()
            </div>
            <p className="text-xs text-stone-400 mb-2">
              前进到浏览器历史记录中的下一页
            </p>
            <button
              onClick={() => {
                addLog("router.forward()");
                router.forward();
              }}
              className="text-xs px-3 py-1.5 rounded-lg border border-violet-300 bg-violet-100/50 text-violet-600 hover:bg-violet-200/50 transition-all cursor-pointer"
            >
              前进
            </button>
          </div>

          {/* router.refresh */}
          <div className="border border-rose-200 rounded-lg p-3 bg-rose-50/30 sm:col-span-2">
            <div className="font-mono text-xs text-rose-600 mb-1">
              router.refresh()
            </div>
            <p className="text-xs text-stone-400 mb-2">
              重新获取当前路由的服务端数据，不会清除客户端状态（如 React state、滚动位置）。
              注意：这不是浏览器的硬刷新，而是重新请求服务端组件。
            </p>
            <button
              onClick={() => {
                addLog("router.refresh() — 重新获取服务端数据");
                router.refresh();
              }}
              className="text-xs px-3 py-1.5 rounded-lg border border-rose-300 bg-rose-100/50 text-rose-600 hover:bg-rose-200/50 transition-all cursor-pointer"
            >
              刷新当前页面
            </button>
          </div>
        </div>
      </section>

      {/* 操作日志 */}
      <section className="bg-white/40 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-stone-600">操作日志</h3>
          <button
            onClick={() => setLogs([])}
            className="text-xs text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
          >
            清除
          </button>
        </div>
        <div className="bg-stone-800 rounded-lg p-3 min-h-[100px] max-h-[200px] overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-xs text-stone-500 italic">
              点击上方按钮，操作记录将显示在这里...
            </p>
          ) : (
            <div className="space-y-1">
              {logs.map((log, i) => (
                <div key={i} className="text-xs font-mono text-stone-300">
                  {log}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* push vs replace 对比 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          push() vs replace() 对比
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="border border-sky-200 rounded-lg p-3 bg-sky-50/20">
            <div className="font-mono text-xs text-sky-600 font-bold mb-2">
              router.push()
            </div>
            <div className="text-xs text-stone-500 space-y-1">
              <p>A -{">"} B -{">"} C（push D）</p>
              <p>
                结果：A -{">"} B -{">"} C -{">"} <strong>D</strong>
              </p>
              <p className="text-stone-400">
                后退到 C，再后退到 B...（历史栈增长）
              </p>
            </div>
          </div>
          <div className="border border-amber-200 rounded-lg p-3 bg-amber-50/20">
            <div className="font-mono text-xs text-amber-600 font-bold mb-2">
              router.replace()
            </div>
            <div className="text-xs text-stone-500 space-y-1">
              <p>A -{">"} B -{">"} C（replace D）</p>
              <p>
                结果：A -{">"} B -{">"} <strong>D</strong>
              </p>
              <p className="text-stone-400">
                后退到 B（C 被替换，不在历史栈中）
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 代码示例 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          代码示例
        </h3>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`"use client";
import { useRouter } from "next/navigation";

export default function MyComponent() {
  const router = useRouter();

  function handleSubmit() {
    // 表单提交成功后跳转
    router.push("/success");
  }

  function handleLogin() {
    // 登录后替换当前页面（防止后退回登录页）
    router.replace("/dashboard");
  }

  function handleRefresh() {
    // 重新获取服务端数据（不丢失客户端状态）
    router.refresh();
  }

  return (
    <div>
      <button onClick={handleSubmit}>提交</button>
      <button onClick={() => router.back()}>返回</button>
    </div>
  );
}`}
        </pre>
      </section>

      {/* useRouter vs Link */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          何时使用 useRouter？何时使用 Link？
        </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-stone-400 border-b border-stone-200/60">
              <th className="pb-2 font-medium">场景</th>
              <th className="pb-2 font-medium">推荐</th>
            </tr>
          </thead>
          <tbody className="text-stone-500">
            <tr className="border-b border-stone-100">
              <td className="py-2">静态导航链接</td>
              <td className="py-2">
                <span className="text-sky-500 font-medium">{"<Link>"}</span>
              </td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2">表单提交后跳转</td>
              <td className="py-2">
                <span className="text-cyan-500 font-medium">useRouter</span>
              </td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2">条件导航（if/else 判断）</td>
              <td className="py-2">
                <span className="text-cyan-500 font-medium">useRouter</span>
              </td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2">需要预取和 SEO</td>
              <td className="py-2">
                <span className="text-sky-500 font-medium">{"<Link>"}</span>
              </td>
            </tr>
            <tr>
              <td className="py-2">需要后退/前进/刷新</td>
              <td className="py-2">
                <span className="text-cyan-500 font-medium">useRouter</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
