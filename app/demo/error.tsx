"use client";

export default function DemoError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="border-2 border-rose-200 rounded-lg p-6 bg-rose-50/30">
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-rose-300 text-white text-xs font-bold px-2 py-0.5 rounded">
          error.tsx
        </span>
        <span className="text-xs text-stone-400">
          /demo/error.tsx — 错误边界捕获了错误
        </span>
      </div>
      <div className="bg-rose-50/50 rounded-lg p-4">
        <h3 className="text-rose-600 font-semibold mb-2">Demo 区域发生错误</h3>
        <p className="text-rose-500 text-sm mb-3 font-mono">
          {error.message}
        </p>
        <button
          onClick={reset}
          className="px-4 py-2 bg-rose-400 text-white text-sm rounded-lg hover:bg-rose-500 transition-colors"
        >
          重试
        </button>
      </div>
    </div>
  );
}
