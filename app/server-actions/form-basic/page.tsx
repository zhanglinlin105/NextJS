export default function FormBasicPage() {
  // 内联 Server Action：直接在 Server Component 中定义
  async function handleCreate(formData: FormData) {
    "use server";
    // 模拟服务器延迟
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    console.log("[Server] 创建待办:", { title, content });
  }

  async function handleDelete(formData: FormData) {
    "use server";
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const id = formData.get("id") as string;
    console.log("[Server] 删除待办:", { id });
  }

  async function handleUpdate(formData: FormData) {
    "use server";
    await new Promise((resolve) => setTimeout(resolve, 1200));
    const id = formData.get("id") as string;
    const title = formData.get("title") as string;
    const completed = formData.get("completed") === "true";
    console.log("[Server] 更新待办:", { id, title, completed });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          基础表单 - Server Action
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          在 Server Component 中，将 Server Action 直接传递给{" "}
          <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">
            {"<form action={...}>"}
          </code>
          。表单提交后，浏览器自动发送 POST 请求到服务器，
          Action 函数接收{" "}
          <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">
            FormData
          </code>{" "}
          对象。
        </p>
      </div>

      {/* ========== Demo 1: 创建待办 ========== */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-rose-500 mb-1">
          Demo 1：创建待办事项
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          提交后会有约 1.5 秒的服务器延迟（模拟数据库操作）。
          在此期间浏览器处于等待状态，提交完成后页面会自动刷新。
          可以打开终端查看服务器端 console.log 输出。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 交互表单 */}
          <form action={handleCreate} className="space-y-3">
            <div>
              <label
                htmlFor="title"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                标题 *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                placeholder="输入待办标题..."
                className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300 placeholder:text-stone-300"
              />
            </div>
            <div>
              <label
                htmlFor="content"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                描述
              </label>
              <textarea
                id="content"
                name="content"
                rows={2}
                placeholder="可选的描述信息..."
                className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300 placeholder:text-stone-300 resize-none"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-rose-500 rounded-lg hover:bg-rose-600 active:bg-rose-700 transition-colors"
            >
              创建待办
            </button>
          </form>

          {/* 代码说明 */}
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// form-basic/page.tsx (Server Component)

export default function Page() {
  // 内联定义 Server Action
  async function handleCreate(
    formData: FormData
  ) {
    'use server'  // ← 标记为 Server Action
    const title = formData.get('title')
    const content = formData.get('content')
    // 在服务器端处理数据...
    // 例如写入数据库
  }

  return (
    <form action={handleCreate}>
      <input name="title" required />
      <textarea name="content" />
      <button type="submit">
        创建待办
      </button>
    </form>
  )
}`}</pre>
        </div>
      </div>

      {/* ========== Demo 2: 删除待办 ========== */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-rose-500 mb-1">
          Demo 2：删除待办事项
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          使用 hidden input 传递 ID，演示如何通过表单传递非用户输入的数据。
          点击删除按钮后，服务器端会接收到对应的 ID。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 交互表单 */}
          <div className="space-y-2">
            {["abc-001", "abc-002", "abc-003"].map((id, i) => (
              <form
                key={id}
                action={handleDelete}
                className="flex items-center justify-between p-3 border border-stone-200/60 rounded-lg bg-white/30"
              >
                <input type="hidden" name="id" value={id} />
                <span className="text-sm text-stone-600">
                  待办事项 #{i + 1}
                  <span className="text-xs text-stone-400 ml-2">
                    ID: {id}
                  </span>
                </span>
                <button
                  type="submit"
                  className="px-3 py-1 text-xs font-medium text-rose-500 border border-rose-200 rounded-lg hover:bg-rose-50 hover:border-rose-300 active:bg-rose-100 transition-colors"
                >
                  删除
                </button>
              </form>
            ))}
          </div>

          {/* 代码说明 */}
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// 使用 hidden input 传递 ID
async function handleDelete(
  formData: FormData
) {
  'use server'
  const id = formData.get('id')
  // 根据 id 删除数据...
}

<form action={handleDelete}>
  <input
    type="hidden"
    name="id"
    value={todoId}
  />
  <button type="submit">删除</button>
</form>`}</pre>
        </div>
      </div>

      {/* ========== Demo 3: 更新待办 ========== */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-rose-500 mb-1">
          Demo 3：更新待办事项
        </h3>
        <p className="text-xs text-stone-400 mb-3">
          同时传递 hidden 字段和用户输入字段，演示复合表单提交。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 交互表单 */}
          <form action={handleUpdate} className="space-y-3">
            <input type="hidden" name="id" value="todo-xyz-789" />
            <div>
              <label
                htmlFor="update-title"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                修改标题
              </label>
              <input
                type="text"
                id="update-title"
                name="title"
                defaultValue="学习 Server Actions"
                required
                className="w-full px-3 py-2 text-sm border border-stone-200 rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="completed"
                name="completed"
                value="true"
                className="rounded border-stone-300 text-rose-500 focus:ring-rose-300"
              />
              <label
                htmlFor="completed"
                className="text-sm text-stone-600"
              >
                标记为已完成
              </label>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-rose-500 rounded-lg hover:bg-rose-600 active:bg-rose-700 transition-colors"
            >
              保存修改
            </button>
          </form>

          {/* 代码说明 */}
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// 更新表单：混合 hidden + 用户输入
async function handleUpdate(
  formData: FormData
) {
  'use server'
  const id = formData.get('id')
  const title = formData.get('title')
  const done =
    formData.get('completed') === 'true'
  // 更新数据...
}

<form action={handleUpdate}>
  <input type="hidden"
    name="id" value="todo-xyz" />
  <input name="title"
    defaultValue="学习 Server Actions" />
  <input type="checkbox"
    name="completed" value="true" />
  <button type="submit">
    保存修改
  </button>
</form>`}</pre>
        </div>
      </div>

      {/* ========== 独立文件 vs 内联 ========== */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-2">
          独立文件 vs 内联定义
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-rose-50/20 border border-rose-100 rounded-lg p-3">
            <div className="text-xs font-semibold text-rose-500 mb-1">
              内联定义（本页使用）
            </div>
            <pre className="text-xs text-stone-500 leading-relaxed">
{`// 直接在 Server Component 中
async function myAction(fd: FormData) {
  'use server'     // 函数级指令
  // ...
}`}</pre>
            <p className="text-xs text-stone-400 mt-2">
              适合：简单的、只在本组件使用的 action
            </p>
          </div>
          <div className="bg-rose-50/20 border border-rose-100 rounded-lg p-3">
            <div className="text-xs font-semibold text-rose-500 mb-1">
              独立文件（高级表单使用）
            </div>
            <pre className="text-xs text-stone-500 leading-relaxed">
{`// actions.ts
'use server'       // 文件级指令

export async function myAction(
  fd: FormData
) { ... }`}</pre>
            <p className="text-xs text-stone-400 mt-2">
              适合：需要在 Client Component 中使用，或多处复用
            </p>
          </div>
        </div>
      </div>

      {/* 关键说明 */}
      <div className="bg-rose-50/30 border border-rose-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-rose-500 mb-2">
          基础表单的特点
        </h3>
        <ul className="text-xs text-stone-500 space-y-1.5">
          <li>
            <span className="text-rose-400 font-bold">+</span>{" "}
            渐进式增强：即使 JS 禁用，表单也能正常提交（HTML 原生行为）
          </li>
          <li>
            <span className="text-rose-400 font-bold">+</span>{" "}
            无需额外状态管理，纯 Server Component 即可完成
          </li>
          <li>
            <span className="text-amber-500 font-bold">-</span>{" "}
            没有内置的 pending 状态反馈（用户不知道是否在加载中）
          </li>
          <li>
            <span className="text-amber-500 font-bold">-</span>{" "}
            没有内置的 error/success 状态展示
          </li>
          <li className="pt-1">
            <span className="text-stone-600 font-medium">
              需要更好的用户体验？
            </span>{" "}
            请查看{" "}
            <a
              href="/server-actions/form-advanced"
              className="text-rose-500 underline hover:text-rose-600"
            >
              高级表单 (useActionState)
            </a>{" "}
            演示
          </li>
        </ul>
      </div>
    </div>
  );
}
