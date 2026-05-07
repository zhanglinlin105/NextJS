/**
 * Route Handler：单个 Todo 端点（动态路由）
 *
 * 文件路径：app/api-routes/api/todos/[id]/route.ts
 * 对应 URL：/api-routes/api/todos/:id
 *
 * ⚠️ Next.js 16 重大变更：
 * params 现在是一个 Promise，必须使用 await 才能获取参数值。
 * 可以使用 RouteContext 类型帮助器来获取强类型的 params。
 */

import { NextRequest } from "next/server";

// ---------- 类型定义 ----------
interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// 共享内存数据（与 ../route.ts 共享同一个 globalThis 存储）
const globalForTodos = globalThis as typeof globalThis & {
  __todos?: Todo[];
};

function getTodos(): Todo[] {
  return globalForTodos.__todos || [];
}

// ---------- GET：获取单个 todo ----------
export async function GET(
  _request: NextRequest,
  // ⚠️ Next.js 16: params 是 Promise，必须 await
  { params }: { params: Promise<{ id: string }> }
) {
  // 必须 await params 才能获取动态路由参数
  const { id } = await params;
  const todoId = parseInt(id, 10);

  // 验证 id 是否为有效数字
  if (isNaN(todoId)) {
    return Response.json(
      { success: false, error: `无效的 ID: "${id}"，ID 必须是数字` },
      { status: 400 }
    );
  }

  const todo = getTodos().find((t) => t.id === todoId);

  // 404 处理：找不到对应的 todo
  if (!todo) {
    return Response.json(
      { success: false, error: `未找到 ID 为 ${todoId} 的 Todo` },
      { status: 404 }
    );
  }

  return Response.json({
    success: true,
    data: todo,
    _meta: { method: "GET", params: { id } },
  });
}

// ---------- PUT：更新 todo ----------
export async function PUT(
  request: NextRequest,
  // ⚠️ Next.js 16: params 是 Promise
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const todoId = parseInt(id, 10);

  if (isNaN(todoId)) {
    return Response.json(
      { success: false, error: `无效的 ID: "${id}"` },
      { status: 400 }
    );
  }

  const todos = getTodos();
  const index = todos.findIndex((t) => t.id === todoId);

  if (index === -1) {
    return Response.json(
      { success: false, error: `未找到 ID 为 ${todoId} 的 Todo` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    // 更新字段（只更新提供的字段）
    if (body.title !== undefined) {
      todos[index].title = String(body.title).trim();
    }
    if (body.completed !== undefined) {
      todos[index].completed = Boolean(body.completed);
    }

    return Response.json({
      success: true,
      data: todos[index],
      message: "Todo 更新成功",
      _meta: { method: "PUT", params: { id } },
    });
  } catch {
    return Response.json(
      { success: false, error: "无法解析请求体" },
      { status: 400 }
    );
  }
}

// ---------- DELETE：删除 todo ----------
export async function DELETE(
  _request: NextRequest,
  // ⚠️ Next.js 16: params 是 Promise
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const todoId = parseInt(id, 10);

  if (isNaN(todoId)) {
    return Response.json(
      { success: false, error: `无效的 ID: "${id}"` },
      { status: 400 }
    );
  }

  const todos = getTodos();
  const index = todos.findIndex((t) => t.id === todoId);

  if (index === -1) {
    return Response.json(
      { success: false, error: `未找到 ID 为 ${todoId} 的 Todo` },
      { status: 404 }
    );
  }

  // 从数组中移除
  const deleted = todos.splice(index, 1)[0];

  return Response.json({
    success: true,
    data: deleted,
    message: "Todo 删除成功",
    _meta: { method: "DELETE", params: { id } },
  });
}
