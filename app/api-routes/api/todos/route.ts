/**
 * Route Handler：Todo 集合端点
 *
 * 文件路径：app/api-routes/api/todos/route.ts
 * 对应 URL：/api-routes/api/todos
 *
 * 每个 route.ts 文件导出的 HTTP 方法函数（GET、POST 等）
 * 就是这个路由的请求处理器。
 */

import { NextRequest } from "next/server";

// ---------- 模拟数据（内存数据库）----------
// 实际项目中应该使用真正的数据库
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// 使用 globalThis 保存数据，避免模块热更新时丢失
const globalForTodos = globalThis as typeof globalThis & {
  __todos?: Todo[];
};

if (!globalForTodos.__todos) {
  globalForTodos.__todos = [
    {
      id: 1,
      title: "学习 Next.js Route Handlers",
      completed: false,
      createdAt: "2024-01-01T00:00:00.000Z",
    },
    {
      id: 2,
      title: "创建 API 端点",
      completed: true,
      createdAt: "2024-01-02T00:00:00.000Z",
    },
    {
      id: 3,
      title: "测试 GET/POST/PUT/DELETE",
      completed: false,
      createdAt: "2024-01-03T00:00:00.000Z",
    },
  ];
}

function getTodos(): Todo[] {
  return globalForTodos.__todos!;
}

// ---------- GET 处理器 ----------
// 获取所有 todos，支持 searchParams 过滤
export async function GET(request: NextRequest) {
  // 通过 nextUrl.searchParams 获取查询参数
  const searchParams = request.nextUrl.searchParams;
  const completed = searchParams.get("completed"); // ?completed=true

  let todos = getTodos();

  // 根据查询参数过滤
  if (completed !== null) {
    const isCompleted = completed === "true";
    todos = todos.filter((t) => t.completed === isCompleted);
  }

  // 使用 Response.json() 返回 JSON 响应
  return Response.json({
    success: true,
    data: todos,
    total: todos.length,
    // 演示：返回请求信息
    _meta: {
      method: "GET",
      url: request.nextUrl.pathname,
      searchParams: Object.fromEntries(searchParams.entries()),
    },
  });
}

// ---------- POST 处理器 ----------
// 创建新的 todo
export async function POST(request: NextRequest) {
  try {
    // 解析请求体 JSON
    const body = await request.json();

    // 简单验证
    if (!body.title || typeof body.title !== "string") {
      return Response.json(
        {
          success: false,
          error: "缺少 title 字段，或 title 不是字符串",
        },
        { status: 400 } // 返回 400 Bad Request
      );
    }

    const todos = getTodos();

    // 创建新 todo
    const newTodo: Todo = {
      id: todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1,
      title: body.title.trim(),
      completed: body.completed ?? false,
      createdAt: new Date().toISOString(),
    };

    // 添加到数组
    todos.push(newTodo);

    // 返回 201 Created
    return Response.json(
      {
        success: true,
        data: newTodo,
        message: "Todo 创建成功",
      },
      { status: 201 }
    );
  } catch {
    // JSON 解析失败等错误
    return Response.json(
      {
        success: false,
        error: "无法解析请求体，请确保发送了有效的 JSON",
      },
      { status: 400 }
    );
  }
}
