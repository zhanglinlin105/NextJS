"use client";

import { useEffect, useState } from "react";

export default function DemoTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mountTime, setMountTime] = useState("");

  useEffect(() => {
    setMountTime(new Date().toLocaleTimeString("zh-CN"));
  }, []);

  return (
    <div className="border-2 border-purple-200 rounded-lg p-4 bg-purple-50/25">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-purple-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          template.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/template.tsx — 每次导航都重新挂载
        </span>
        {mountTime && (
          <span className="text-xs bg-purple-100/60 text-purple-500 px-2 py-0.5 rounded-full">
            挂载时间: {mountTime}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
