"use server";

// ============================================================
// Server Actions 文件
// 在文件顶部添加 "use server" 指令，该文件中所有导出的函数
// 都会自动成为 Server Action，可以在客户端组件中导入使用。
// ============================================================

/**
 * 模拟数据库操作的延迟
 */
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ---------- 类型定义 ----------

export type Todo = {
  id: string;
  title: string;
  content: string;
  completed: boolean;
  createdAt: string;
};

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
  data?: Todo | null;
  errors?: Record<string, string>;
};

// ---------- createTodo ----------

/**
 * 创建待办事项
 * 接收 FormData，提取 title 和 content 字段
 * 模拟 1.5 秒的服务器处理延迟
 */
export async function createTodo(formData: FormData): Promise<ActionState> {
  await delay(1500); // 模拟数据库写入延迟

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  // 服务端验证
  if (!title || title.trim().length === 0) {
    return {
      status: "error",
      message: "标题不能为空",
      errors: { title: "请输入标题" },
    };
  }

  if (title.trim().length < 2) {
    return {
      status: "error",
      message: "标题太短",
      errors: { title: "标题至少需要 2 个字符" },
    };
  }

  // 模拟创建成功
  const newTodo: Todo = {
    id: crypto.randomUUID(),
    title: title.trim(),
    content: content?.trim() || "",
    completed: false,
    createdAt: new Date().toLocaleString("zh-CN"),
  };

  return {
    status: "success",
    message: `待办事项「${newTodo.title}」创建成功！`,
    data: newTodo,
  };
}

// ---------- createTodoWithState ----------

/**
 * 用于 useActionState 的版本
 * 第一个参数是 prevState（上一次的状态）
 * 第二个参数是 FormData
 */
export async function createTodoWithState(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await delay(1500);

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  const errors: Record<string, string> = {};

  // 服务端验证
  if (!title || title.trim().length === 0) {
    errors.title = "请输入标题";
  } else if (title.trim().length < 2) {
    errors.title = "标题至少需要 2 个字符";
  }

  if (!content || content.trim().length === 0) {
    errors.content = "请输入内容描述";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "表单验证失败，请检查输入",
      errors,
    };
  }

  // 模拟随机失败（约 20% 概率），演示错误处理
  if (Math.random() < 0.2) {
    return {
      status: "error",
      message: "服务器繁忙，请稍后重试（模拟随机错误）",
    };
  }

  const newTodo: Todo = {
    id: crypto.randomUUID(),
    title: title.trim(),
    content: content.trim(),
    completed: false,
    createdAt: new Date().toLocaleString("zh-CN"),
  };

  return {
    status: "success",
    message: `待办事项「${newTodo.title}」创建成功！`,
    data: newTodo,
  };
}

// ---------- deleteTodo ----------

/**
 * 删除待办事项
 * 接收 FormData，提取 id 字段
 */
export async function deleteTodo(formData: FormData): Promise<ActionState> {
  await delay(1000); // 模拟数据库删除延迟

  const id = formData.get("id") as string;

  if (!id) {
    return {
      status: "error",
      message: "缺少待办事项 ID",
    };
  }

  return {
    status: "success",
    message: `待办事项（ID: ${id.slice(0, 8)}...）已删除`,
  };
}

// ---------- updateTodo ----------

/**
 * 更新待办事项
 * 接收 FormData，提取 id、title、completed 字段
 */
export async function updateTodo(formData: FormData): Promise<ActionState> {
  await delay(1200); // 模拟数据库更新延迟

  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const completed = formData.get("completed") === "true";

  if (!id) {
    return {
      status: "error",
      message: "缺少待办事项 ID",
    };
  }

  if (!title || title.trim().length === 0) {
    return {
      status: "error",
      message: "标题不能为空",
      errors: { title: "请输入标题" },
    };
  }

  return {
    status: "success",
    message: `待办事项已更新：${title}（${completed ? "已完成" : "未完成"}）`,
    data: {
      id,
      title: title.trim(),
      content: "",
      completed,
      createdAt: new Date().toLocaleString("zh-CN"),
    },
  };
}
