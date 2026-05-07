import Link from "next/link";

export default function ServerActionsPage() {
  return (
    <div className="space-y-6">
      {/* 标题与简介 */}
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          Server Actions（服务器操作）
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          Server Actions 是在服务器上执行的异步函数。它们可以在{" "}
          <Link href="/client-server" className="text-violet-500 hover:underline">Server Component 和
          Client Component</Link> 中被调用，用于处理表单提交、数据修改等操作。
          底层使用 <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">POST</code> 请求，
          只有这种 HTTP 方法可以调用它们。
        </p>
      </div>

      {/* 核心概念 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">核心概念</h3>
        <ul className="text-sm text-stone-500 space-y-2">
          <li className="flex gap-2">
            <span className="text-rose-400 font-bold shrink-0">1.</span>
            <span>
              使用{" "}
              <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">
                &quot;use server&quot;
              </code>{" "}
              指令标记函数为 Server Action
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-rose-400 font-bold shrink-0">2.</span>
            <span>
              可以直接作为{" "}
              <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">
                {"<form action={...}>"}
              </code>{" "}
              的值使用
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-rose-400 font-bold shrink-0">3.</span>
            <span>
              自动接收{" "}
              <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">
                FormData
              </code>{" "}
              对象，无需手动处理请求
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-rose-400 font-bold shrink-0">4.</span>
            <span>
              支持渐进式增强：即使 JavaScript 未加载，表单仍然可以提交
            </span>
          </li>
        </ul>
      </div>

      {/* 两种定义方式对比 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 方式一：内联定义 */}
        <div className="bg-rose-50/30 border border-rose-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-rose-500 mb-2">
            方式一：内联定义（Server Component）
          </h3>
          <p className="text-xs text-stone-500 mb-3">
            在 Server Component 内部直接定义，在函数体顶部添加{" "}
            <code className="bg-rose-100/60 px-1 rounded text-rose-600">
              &quot;use server&quot;
            </code>
          </p>
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// app/page.tsx (Server Component)
export default function Page() {
  async function createPost(formData: FormData) {
    'use server'     // ← 标记为 Server Action
    const title = formData.get('title')
    // 在服务器上处理数据...
  }

  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">提交</button>
    </form>
  )
}`}</pre>
        </div>

        {/* 方式二：独立文件 */}
        <div className="bg-rose-50/30 border border-rose-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-rose-500 mb-2">
            方式二：独立文件（可在 Client Component 中使用）
          </h3>
          <p className="text-xs text-stone-500 mb-3">
            在文件顶部添加{" "}
            <code className="bg-rose-100/60 px-1 rounded text-rose-600">
              &quot;use server&quot;
            </code>
            ，所有导出函数自动成为 Server Action
          </p>
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// app/actions.ts
'use server'         // ← 文件级指令

export async function createPost(
  formData: FormData
) {
  const title = formData.get('title')
  // 在服务器上处理数据...
}

export async function deletePost(
  formData: FormData
) {
  const id = formData.get('id')
  // 删除数据...
}`}</pre>
        </div>
      </div>

      {/* 注意事项 */}
      <div className="bg-amber-50/40 border border-amber-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-amber-600 mb-2">
          注意事项
        </h3>
        <ul className="text-xs text-stone-500 space-y-1.5">
          <li>
            <span className="text-amber-500 font-bold">!</span>{" "}
            <Link href="/client-server" className="text-violet-500 hover:underline">Client Component</Link>{" "}
            中<strong className="text-stone-600">不能定义</strong> Server Action（→{" "}
            <Link href="/client-server/async-boundary" className="text-violet-500 hover:underline">&apos;use client&apos; 边界</Link>），
            只能从独立文件中导入使用
          </li>
          <li>
            <span className="text-amber-500 font-bold">!</span>{" "}
            Server Action 底层使用 POST 请求，确保在 Action 内部验证身份和权限
          </li>
          <li>
            <span className="text-amber-500 font-bold">!</span>{" "}
            使用{" "}
            <code className="bg-amber-100/60 px-1 rounded text-amber-700">
              useActionState
            </code>{" "}
            时，Action 函数签名变为{" "}
            <code className="bg-amber-100/60 px-1 rounded text-amber-700">
              (prevState, formData)
            </code>
          </li>
        </ul>
      </div>

      {/* Demo 导航 */}
      <div>
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          交互式演示
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            href="/server-actions/form-basic"
            className="block p-4 rounded-xl border border-stone-200/60 bg-white/50 hover:border-rose-300 hover:bg-rose-50/40 transition-all"
          >
            <div className="font-medium text-stone-600 mb-1">
              基础表单
            </div>
            <div className="text-xs text-stone-400">
              使用 form action 直接提交到 Server Action，展示 FormData 接收与处理
            </div>
          </Link>
          <Link
            href="/server-actions/form-advanced"
            className="block p-4 rounded-xl border border-stone-200/60 bg-white/50 hover:border-rose-300 hover:bg-rose-50/40 transition-all"
          >
            <div className="font-medium text-stone-600 mb-1">
              高级表单 (useActionState)
            </div>
            <div className="text-xs text-stone-400">
              使用 React 19 的 useActionState 管理 pending / success / error 状态
            </div>
          </Link>
        </div>
      </div>

      {/* 文件结构 */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          本 Demo 文件结构
        </h3>
        <pre className="text-xs text-stone-500 leading-relaxed">
{`app/server-actions/
├── layout.tsx          ← 共享布局 + 导航（玫红色边框）
├── page.tsx            ← 本页面（概念说明）
├── actions.ts          ← "use server" 文件，共享 Server Actions
├── form-basic/
│   └── page.tsx        ← 基础表单演示
└── form-advanced/
    └── page.tsx        ← 高级表单演示 (useActionState)`}</pre>
      </div>
    </div>
  );
}
