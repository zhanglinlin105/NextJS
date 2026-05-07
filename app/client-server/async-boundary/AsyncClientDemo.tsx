"use client";

import { useState, useEffect } from "react";

export default function AsyncClientDemo() {
  const [time, setTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟异步操作：Client Component 中使用 useEffect
    const timer = setTimeout(() => {
      setTime(new Date().toLocaleTimeString("zh-CN"));
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="bg-orange-50/50 border border-orange-200 rounded-lg p-3">
        <p className="text-xs text-orange-600 font-semibold mb-1">
          Client Component 加载中...
        </p>
        <div className="h-4 bg-orange-100 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-orange-50/50 border border-orange-200 rounded-lg p-3">
      <p className="text-xs text-orange-600 font-semibold mb-1">
        我是 Client Component（用 useEffect 获取数据）
      </p>
      <p className="text-xs text-stone-500">
        客户端获取时间: <strong className="text-orange-700">{time}</strong>（useEffect 中 500ms 延迟）
      </p>
    </div>
  );
}
