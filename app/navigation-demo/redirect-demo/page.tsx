import Link from "next/link";
import { redirect } from "next/navigation";

/* ------------------------------------------------------------------ */
/* 条件重定向演示 — 通过查询参数触发                                        */
/* ------------------------------------------------------------------ */

export default async function RedirectDemoPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const trigger = searchParams.trigger;

  // 条件重定向演示：当 URL 含 ?trigger=home 时重定向到首页
  if (trigger === "home") {
    redirect("/");
  }

  // 条件重定向演示：当 URL 含 ?trigger=demo 时重定向到 demo 页面
  if (trigger === "demo") {
    redirect("/demo");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          redirect() 服务端重定向演示
        </h2>
        <p className="text-sm text-stone-500">
          <code className="bg-indigo-100/60 px-1.5 rounded text-xs text-indigo-700">
            redirect()
          </code>{" "}
          用于在服务端组件、Server Action 或 Route Handler 中将用户重定向到其他 URL。
        </p>
      </div>

      {/* redirect() 基本用法 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          1. redirect() 基本用法
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          <code className="bg-indigo-100/60 px-1 rounded text-indigo-700">
            redirect(url)
          </code>{" "}
          会立即中止当前渲染并跳转到指定 URL。它通过抛出一个特殊的 Next.js
          内部错误来工作，因此应在 try/catch 之外调用。
        </p>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`import { redirect } from "next/navigation";

export default async function Page() {
  const user = await getUser();

  // 未登录 → 重定向到登录页
  if (!user) {
    redirect("/login");
  }

  // 已登录 → 正常渲染
  return <Dashboard user={user} />;
}`}
        </pre>
      </section>

      {/* redirect vs permanentRedirect */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          2. redirect() vs permanentRedirect()
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          两者功能相似，但返回不同的 HTTP 状态码，影响搜索引擎和浏览器的缓存行为。
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="border border-indigo-200 rounded-lg p-3 bg-indigo-50/20">
            <div className="font-mono text-xs text-indigo-600 font-bold mb-2">
              redirect()
            </div>
            <div className="text-xs text-stone-500 space-y-1.5">
              <p>
                HTTP 状态码：
                <span className="font-mono text-indigo-500 font-bold">
                  307
                </span>{" "}
                （临时重定向）
              </p>
              <p>搜索引擎不会更新索引</p>
              <p>
                <strong className="text-stone-600">适用场景：</strong>
                临时跳转，如未登录跳转到登录页
              </p>
            </div>
          </div>
          <div className="border border-violet-200 rounded-lg p-3 bg-violet-50/20">
            <div className="font-mono text-xs text-violet-600 font-bold mb-2">
              permanentRedirect()
            </div>
            <div className="text-xs text-stone-500 space-y-1.5">
              <p>
                HTTP 状态码：
                <span className="font-mono text-violet-500 font-bold">
                  308
                </span>{" "}
                （永久重定向）
              </p>
              <p>搜索引擎会更新索引到新 URL</p>
              <p>
                <strong className="text-stone-600">适用场景：</strong>
                URL 永久变更，如域名迁移、改名
              </p>
            </div>
          </div>
        </div>
        <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`import { redirect, permanentRedirect } from "next/navigation";

// 临时重定向 — 307
redirect("/new-page");

// 永久重定向 — 308
permanentRedirect("/new-permanent-page");`}
        </pre>
      </section>

      {/* 交互式条件重定向 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          3. 交互式演示：条件重定向
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          本页面包含条件重定向逻辑：当 URL 查询参数{" "}
          <code className="bg-indigo-100/60 px-1 rounded text-indigo-700">
            trigger
          </code>{" "}
          等于指定值时，服务端会在渲染前执行重定向。
        </p>
        <div className="bg-stone-800 rounded-lg p-3 mb-3">
          <div className="text-xs text-stone-400 mb-1">本页面的重定向逻辑：</div>
          <pre className="text-xs text-stone-300 leading-relaxed">
{`const searchParams = await props.searchParams;
const trigger = searchParams.trigger;

if (trigger === "home") {
  redirect("/");         // → 重定向到首页
}
if (trigger === "demo") {
  redirect("/demo");     // → 重定向到 demo 页面
}`}
          </pre>
        </div>
        <p className="text-xs text-stone-500 mb-3">
          点击下方链接体验条件重定向（会立即跳转到目标页面）：
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/navigation-demo/redirect-demo?trigger=home"
            className="text-xs px-4 py-2 rounded-lg border border-indigo-200 bg-indigo-50/50 text-indigo-600 hover:bg-indigo-100/60 transition-all"
          >
            ?trigger=home → 跳转首页
          </Link>
          <Link
            href="/navigation-demo/redirect-demo?trigger=demo"
            className="text-xs px-4 py-2 rounded-lg border border-violet-200 bg-violet-50/50 text-violet-600 hover:bg-violet-100/60 transition-all"
          >
            ?trigger=demo → 跳转 Demo
          </Link>
          <Link
            href="/navigation-demo/redirect-demo"
            className="text-xs px-4 py-2 rounded-lg border border-stone-200 bg-white/50 text-stone-500 hover:bg-stone-100/60 transition-all"
          >
            无参数 → 不重定向
          </Link>
        </div>
      </section>

      {/* 使用场景 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          4. 常见使用场景
        </h3>
        <div className="space-y-3">
          <div className="border border-stone-200/60 rounded-lg p-3">
            <div className="text-xs font-medium text-stone-600 mb-1">
              认证保护
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-2 text-xs overflow-x-auto">
{`// 服务端组件中检查登录状态
const session = await getSession();
if (!session) redirect("/login");`}
            </pre>
          </div>

          <div className="border border-stone-200/60 rounded-lg p-3">
            <div className="text-xs font-medium text-stone-600 mb-1">
              权限控制
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-2 text-xs overflow-x-auto">
{`// 非管理员无法访问管理页面
const user = await getUser();
if (user.role !== "admin") redirect("/unauthorized");`}
            </pre>
          </div>

          <div className="border border-stone-200/60 rounded-lg p-3">
            <div className="text-xs font-medium text-stone-600 mb-1">
              Server Action 中使用
            </div>
            <pre className="bg-stone-800 text-stone-300 rounded-lg p-2 text-xs overflow-x-auto">
{`"use server";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const post = await db.post.create({ ... });
  redirect(\`/posts/\${post.id}\`);  // 创建成功后跳转
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* 注意事项 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          注意事项
        </h3>
        <ul className="text-xs text-stone-500 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              <code className="bg-stone-200/60 px-1 rounded">redirect()</code>{" "}
              内部通过抛出错误实现，不要在 try/catch 块中调用它。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              <code className="bg-stone-200/60 px-1 rounded">redirect()</code>{" "}
              只能在服务端组件、Server Action 和 Route Handler 中使用。
              在客户端组件中请使用{" "}
              <code className="bg-stone-200/60 px-1 rounded">
                useRouter().push()
              </code>
              。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              <code className="bg-stone-200/60 px-1 rounded">redirect()</code>{" "}
              调用后的代码不会被执行（因为它是通过 throw 实现的）。
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">*</span>
            <span>
              默认情况下 redirect 返回 307 状态码。在 Server Action 中使用时，返回
              303 状态码（通常用于 POST 请求后的重定向）。
            </span>
          </li>
        </ul>
      </section>

      {/* 对比总结 */}
      <section className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          重定向方式对比
        </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-stone-400 border-b border-stone-200/60">
              <th className="pb-2 font-medium">方式</th>
              <th className="pb-2 font-medium">环境</th>
              <th className="pb-2 font-medium">HTTP 码</th>
              <th className="pb-2 font-medium">用途</th>
            </tr>
          </thead>
          <tbody className="text-stone-500">
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-indigo-500">redirect()</td>
              <td className="py-2">服务端</td>
              <td className="py-2">307 / 303</td>
              <td className="py-2">临时重定向</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-violet-500">
                permanentRedirect()
              </td>
              <td className="py-2">服务端</td>
              <td className="py-2">308</td>
              <td className="py-2">永久重定向</td>
            </tr>
            <tr className="border-b border-stone-100">
              <td className="py-2 font-mono text-cyan-500">router.push()</td>
              <td className="py-2">客户端</td>
              <td className="py-2">-</td>
              <td className="py-2">客户端导航</td>
            </tr>
            <tr>
              <td className="py-2 font-mono text-cyan-500">
                router.replace()
              </td>
              <td className="py-2">客户端</td>
              <td className="py-2">-</td>
              <td className="py-2">客户端替换导航</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
