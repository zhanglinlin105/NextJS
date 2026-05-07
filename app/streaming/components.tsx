function formatTime() {
  return new Date().toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
  });
}

// ========== 快速组件：500ms 延迟 ==========
export async function FastComponent() {
  const startTime = formatTime();
  await new Promise((resolve) => setTimeout(resolve, 500));
  const endTime = formatTime();

  return (
    <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50/30">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-green-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          FastComponent
        </span>
        <span className="text-xs text-stone-400">延迟 500ms</span>
      </div>
      <div className="text-sm text-stone-600 mb-2">
        <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-1.5" />
        快速数据加载完成！这是第一个出现的组件。
      </div>
      <div className="text-xs text-stone-400 space-y-0.5">
        <div>
          开始时间：<code className="bg-stone-100 px-1 rounded">{startTime}</code>
        </div>
        <div>
          完成时间：<code className="bg-green-100 text-green-700 px-1 rounded font-medium">{endTime}</code>
        </div>
      </div>
      <div className="mt-2 bg-green-100/60 rounded p-2">
        <p className="text-xs text-green-700">
          此组件模拟了一个快速的数据库查询（如读取缓存数据）。
          它在 500ms 后完成，HTML 立即流式发送到浏览器，替换骨架屏。
        </p>
      </div>
    </div>
  );
}

// ========== 中速组件：2000ms 延迟 ==========
export async function MediumComponent() {
  const startTime = formatTime();
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const endTime = formatTime();

  return (
    <div className="border-2 border-amber-200 rounded-lg p-4 bg-amber-50/30">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-amber-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          MediumComponent
        </span>
        <span className="text-xs text-stone-400">延迟 2000ms</span>
      </div>
      <div className="text-sm text-stone-600 mb-2">
        <span className="inline-block w-2 h-2 bg-amber-400 rounded-full mr-1.5" />
        中速数据加载完成！这是第二个出现的组件。
      </div>
      <div className="text-xs text-stone-400 space-y-0.5">
        <div>
          开始时间：<code className="bg-stone-100 px-1 rounded">{startTime}</code>
        </div>
        <div>
          完成时间：<code className="bg-amber-100 text-amber-700 px-1 rounded font-medium">{endTime}</code>
        </div>
      </div>
      <div className="mt-2 bg-amber-100/60 rounded p-2">
        <p className="text-xs text-amber-700">
          此组件模拟了一个中等速度的 API 调用（如查询外部服务）。
          注意它独立于快速组件加载 —— 每个 Suspense 边界互不阻塞。
        </p>
      </div>
    </div>
  );
}

// ========== 慢速组件：4000ms 延迟 ==========
export async function SlowComponent() {
  const startTime = formatTime();
  await new Promise((resolve) => setTimeout(resolve, 4000));
  const endTime = formatTime();

  return (
    <div className="border-2 border-rose-200 rounded-lg p-4 bg-rose-50/30">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-rose-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          SlowComponent
        </span>
        <span className="text-xs text-stone-400">延迟 4000ms</span>
      </div>
      <div className="text-sm text-stone-600 mb-2">
        <span className="inline-block w-2 h-2 bg-rose-400 rounded-full mr-1.5" />
        慢速数据加载完成！这是最后一个出现的组件。
      </div>
      <div className="text-xs text-stone-400 space-y-0.5">
        <div>
          开始时间：<code className="bg-stone-100 px-1 rounded">{startTime}</code>
        </div>
        <div>
          完成时间：<code className="bg-rose-100 text-rose-700 px-1 rounded font-medium">{endTime}</code>
        </div>
      </div>
      <div className="mt-2 bg-rose-100/60 rounded p-2">
        <p className="text-xs text-rose-700">
          此组件模拟了一个慢速操作（如复杂的数据库聚合查询或第三方 API）。
          在传统 SSR 中，这个 4 秒的延迟会阻塞整个页面。
          但使用 Streaming 后，用户在 0 秒就能看到页面框架，0.5 秒看到快速数据！
        </p>
      </div>
    </div>
  );
}

// ========== 骨架屏组件 ==========
export function SkeletonCard({
  label,
  color = "sky",
}: {
  label: string;
  color?: "green" | "amber" | "rose" | "sky";
}) {
  const colorMap = {
    green: {
      border: "border-green-200",
      bg: "bg-green-50/30",
      spinBorder: "border-green-300",
      textColor: "text-green-500",
      barBg: "bg-green-100",
    },
    amber: {
      border: "border-amber-200",
      bg: "bg-amber-50/30",
      spinBorder: "border-amber-300",
      textColor: "text-amber-500",
      barBg: "bg-amber-100",
    },
    rose: {
      border: "border-rose-200",
      bg: "bg-rose-50/30",
      spinBorder: "border-rose-300",
      textColor: "text-rose-500",
      barBg: "bg-rose-100",
    },
    sky: {
      border: "border-sky-200",
      bg: "bg-sky-50/30",
      spinBorder: "border-sky-300",
      textColor: "text-sky-500",
      barBg: "bg-sky-100",
    },
  };

  const c = colorMap[color];

  return (
    <div className={`border-2 ${c.border} rounded-lg p-4 ${c.bg} animate-pulse`}>
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`h-5 w-5 border-2 ${c.spinBorder} border-t-transparent rounded-full animate-spin`}
        />
        <span className={`${c.textColor} text-sm font-medium`}>
          {label} 加载中...
        </span>
      </div>
      <div className="space-y-2">
        <div className={`h-4 ${c.barBg} rounded w-3/4`} />
        <div className="h-3 bg-stone-100 rounded w-full" />
        <div className="h-3 bg-stone-100 rounded w-5/6" />
      </div>
    </div>
  );
}
