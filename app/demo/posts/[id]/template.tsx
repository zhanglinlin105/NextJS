"use client";

import { useEffect, useState } from "react";

export default function PostTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mountTime, setMountTime] = useState("");

  useEffect(() => {
    setMountTime(new Date().toLocaleTimeString("zh-CN"));
  }, []);

  return (
    <div className="border-2 border-violet-200 rounded-lg p-4 bg-violet-50/20">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-violet-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          template.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/posts/[id]/template.tsx — 嵌套模板
        </span>
        {mountTime && (
          <span className="text-xs bg-violet-100/50 text-violet-500 px-2 py-0.5 rounded-full">
            挂载时间: {mountTime}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
