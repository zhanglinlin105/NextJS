"use client";

import { useActionState } from "react";
import { createTodoWithState, type ActionState, type Todo } from "../actions";

const initialState: ActionState = {
  status: "idle",
  message: "",
};

export default function FormAdvancedPage() {
  const [state, formAction, pending] = useActionState(
    createTodoWithState,
    initialState
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2 text-stone-700">
          高级表单 - useActionState
        </h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          使用 React 19 的{" "}
          <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600">
            useActionState
          </code>{" "}
          Hook 管理表单状态。它提供三个返回值：
          <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600 mx-1">
            state
          </code>
          （当前状态）、
          <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600 mx-1">
            formAction
          </code>
          （传给 form 的 action）、
          <code className="bg-rose-100/60 px-1.5 rounded text-xs text-rose-600 mx-1">
            pending
          </code>
          （是否处理中）。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* ========== 交互表单 ========== */}
        <div className="space-y-4">
          <form action={formAction} className="space-y-3">
            {/* 标题字段 */}
            <div>
              <label
                htmlFor="adv-title"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                标题 *
              </label>
              <input
                type="text"
                id="adv-title"
                name="title"
                placeholder="输入待办标题..."
                disabled={pending}
                className={`w-full px-3 py-2 text-sm border rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300 placeholder:text-stone-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                  state.errors?.title
                    ? "border-red-400 ring-1 ring-red-200"
                    : "border-stone-200"
                }`}
              />
              {state.errors?.title && (
                <p className="mt-1 text-xs text-red-500">{state.errors.title}</p>
              )}
            </div>

            {/* 内容字段 */}
            <div>
              <label
                htmlFor="adv-content"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                描述 *
              </label>
              <textarea
                id="adv-content"
                name="content"
                rows={3}
                placeholder="输入描述信息..."
                disabled={pending}
                className={`w-full px-3 py-2 text-sm border rounded-lg bg-white/70 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-300 placeholder:text-stone-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed ${
                  state.errors?.content
                    ? "border-red-400 ring-1 ring-red-200"
                    : "border-stone-200"
                }`}
              />
              {state.errors?.content && (
                <p className="mt-1 text-xs text-red-500">
                  {state.errors.content}
                </p>
              )}
            </div>

            {/* 提交按钮 - 展示 pending 状态 */}
            <button
              type="submit"
              disabled={pending}
              className="px-4 py-2 text-sm font-medium text-white bg-rose-500 rounded-lg hover:bg-rose-600 active:bg-rose-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {pending && (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              )}
              {pending ? "提交中..." : "创建待办"}
            </button>
          </form>

          {/* ========== 状态反馈区域 ========== */}
          <div className="space-y-2">
            {/* Pending 状态 */}
            {pending && (
              <div className="flex items-center gap-2 p-3 bg-blue-50/50 border border-blue-200 rounded-lg">
                <span className="inline-block w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
                <span className="text-sm text-blue-600">
                  正在处理中，请稍候...
                </span>
              </div>
            )}

            {/* 成功状态 */}
            {state.status === "success" && !pending && (
              <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    ok
                  </span>
                  <span className="text-sm font-medium text-emerald-600">
                    {state.message}
                  </span>
                </div>
                {state.data && (
                  <div className="text-xs text-stone-500 bg-white/50 rounded p-2 space-y-0.5">
                    <div>
                      <strong>ID:</strong> {state.data.id}
                    </div>
                    <div>
                      <strong>标题:</strong> {state.data.title}
                    </div>
                    <div>
                      <strong>描述:</strong> {state.data.content}
                    </div>
                    <div>
                      <strong>创建时间:</strong> {state.data.createdAt}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 错误状态 */}
            {state.status === "error" && !pending && (
              <div className="p-3 bg-red-50/50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    !!
                  </span>
                  <span className="text-sm font-medium text-red-600">
                    {state.message}
                  </span>
                </div>
              </div>
            )}

            {/* 空闲状态 */}
            {state.status === "idle" && !pending && (
              <div className="p-3 bg-stone-50/50 border border-stone-200/60 rounded-lg">
                <span className="text-xs text-stone-400">
                  填写表单并点击提交，观察状态变化
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ========== 代码说明 ========== */}
        <div className="space-y-4">
          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`'use client'
import { useActionState } from "react";
import { createTodoWithState } from "../actions";

const initialState = {
  status: "idle",
  message: "",
};

export default function Page() {
  const [state, formAction, pending] =
    useActionState(
      createTodoWithState,
      initialState
    );

  return (
    <form action={formAction}>
      <input name="title"
        disabled={pending} />
      <textarea name="content"
        disabled={pending} />

      {/* 字段级错误 */}
      {state.errors?.title && (
        <p>{state.errors.title}</p>
      )}

      {/* pending 状态 */}
      <button disabled={pending}>
        {pending ? "提交中..." : "创建"}
      </button>

      {/* 结果反馈 */}
      {state.status === "success" && (
        <p>{state.message}</p>
      )}
      {state.status === "error" && (
        <p>{state.message}</p>
      )}
    </form>
  );
}`}</pre>

          <pre className="bg-stone-800 text-stone-300 rounded-lg p-3 text-xs overflow-x-auto leading-relaxed">
{`// actions.ts - useActionState 版本
"use server";

export async function createTodoWithState(
  prevState: ActionState,  // ← 第一个参数
  formData: FormData       // ← 第二个参数
): Promise<ActionState> {
  await delay(1500);

  const title = formData.get("title");
  if (!title) {
    return {
      status: "error",
      message: "标题不能为空",
      errors: { title: "请输入标题" },
    };
  }

  return {
    status: "success",
    message: "创建成功！",
    data: { id: "...", title, ... },
  };
}`}</pre>
        </div>
      </div>

      {/* ========== useActionState 详解 ========== */}
      <div className="bg-white/40 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-stone-600 mb-3">
          useActionState 详解
        </h3>
        <div className="space-y-3">
          <div className="border-l-4 border-rose-300 bg-rose-50/20 p-3 rounded-r">
            <code className="text-xs font-mono text-rose-600">
              const [state, formAction, pending] = useActionState(fn,
              initialState)
            </code>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-rose-50/20 border border-rose-100 rounded-lg p-3">
              <div className="text-xs font-semibold text-rose-500 mb-1">
                state
              </div>
              <p className="text-xs text-stone-500">
                Action 返回的最新状态。初始渲染时为 initialState，
                每次 Action 完成后更新为返回值。
              </p>
            </div>
            <div className="bg-rose-50/20 border border-rose-100 rounded-lg p-3">
              <div className="text-xs font-semibold text-rose-500 mb-1">
                formAction
              </div>
              <p className="text-xs text-stone-500">
                包装后的 Action 函数，传递给{" "}
                <code className="text-rose-600">{"<form action={...}>"}</code>
                。会自动处理 prevState 的传递。
              </p>
            </div>
            <div className="bg-rose-50/20 border border-rose-100 rounded-lg p-3">
              <div className="text-xs font-semibold text-rose-500 mb-1">
                pending
              </div>
              <p className="text-xs text-stone-500">
                布尔值，表示 Action 是否正在执行中。
                用于显示加载动画、禁用按钮等。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 与基础表单对比 */}
      <div className="bg-rose-50/30 border border-rose-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-rose-500 mb-2">
          与基础表单的区别
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="text-xs text-stone-500 space-y-1.5">
            <div className="font-medium text-stone-600">基础表单</div>
            <ul className="space-y-1">
              <li>- Server Component，无需 &quot;use client&quot;</li>
              <li>- 没有 pending 状态反馈</li>
              <li>- 没有 error/success 反馈</li>
              <li>- 支持渐进式增强（JS 禁用也可用）</li>
            </ul>
          </div>
          <div className="text-xs text-stone-500 space-y-1.5">
            <div className="font-medium text-stone-600">
              useActionState 表单
            </div>
            <ul className="space-y-1">
              <li>
                - Client Component，需要{" "}
                <code className="text-rose-600">&quot;use client&quot;</code>
              </li>
              <li>- 内置 pending 状态，可显示加载动画</li>
              <li>- 支持 state 反馈（成功/错误/验证）</li>
              <li>- 更好的用户交互体验</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 测试提示 */}
      <div className="bg-amber-50/40 border border-amber-200 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-amber-600 mb-2">
          试试以下操作
        </h3>
        <ul className="text-xs text-stone-500 space-y-1.5">
          <li>
            <span className="text-amber-500 font-bold">1.</span>{" "}
            不填写任何内容直接提交 - 观察字段级验证错误
          </li>
          <li>
            <span className="text-amber-500 font-bold">2.</span>{" "}
            只填写标题，不填描述 - 观察部分验证错误
          </li>
          <li>
            <span className="text-amber-500 font-bold">3.</span>{" "}
            填写完整信息提交 - 观察 pending 加载动画和成功状态
          </li>
          <li>
            <span className="text-amber-500 font-bold">4.</span>{" "}
            多次提交完整信息 - 有约 20% 概率触发模拟服务器错误
          </li>
        </ul>
      </div>
    </div>
  );
}
