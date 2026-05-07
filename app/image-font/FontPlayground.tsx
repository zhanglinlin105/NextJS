"use client";

import { useState } from "react";

export default function FontPlayground() {
  const [fontSize, setFontSize] = useState(18);
  const [fontWeight, setFontWeight] = useState(400);
  const [useMonoFont, setUseMonoFont] = useState(false);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs text-stone-500 block mb-1">
            字体大小: {fontSize}px
          </label>
          <input
            type="range"
            min={12}
            max={48}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
        <div>
          <label className="text-xs text-stone-500 block mb-1">
            字体粗细: {fontWeight}
          </label>
          <input
            type="range"
            min={100}
            max={900}
            step={100}
            value={fontWeight}
            onChange={(e) => setFontWeight(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
        <div>
          <label className="text-xs text-stone-500 block mb-1">字体族</label>
          <div className="flex gap-2">
            <button
              onClick={() => setUseMonoFont(false)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                !useMonoFont
                  ? "bg-cyan-500 text-white border-cyan-500"
                  : "bg-white/50 border-stone-200/60 text-stone-500 hover:border-cyan-300"
              }`}
            >
              Geist Sans
            </button>
            <button
              onClick={() => setUseMonoFont(true)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                useMonoFont
                  ? "bg-cyan-500 text-white border-cyan-500"
                  : "bg-white/50 border-stone-200/60 text-stone-500 hover:border-cyan-300"
              }`}
            >
              Geist Mono
            </button>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white/60 border border-cyan-200/60 rounded-xl p-5">
        <p className="text-xs text-cyan-500 mb-2">
          font-family: var(--font-geist-{useMonoFont ? "mono" : "sans"}) |
          font-size: {fontSize}px | font-weight: {fontWeight}
        </p>
        <p
          style={{
            fontFamily: useMonoFont
              ? "var(--font-geist-mono)"
              : "var(--font-geist-sans)",
            fontSize: `${fontSize}px`,
            fontWeight,
            lineHeight: 1.6,
          }}
          className="text-stone-700"
        >
          The quick brown fox jumps over the lazy dog.
        </p>
        <p
          style={{
            fontFamily: useMonoFont
              ? "var(--font-geist-mono)"
              : "var(--font-geist-sans)",
            fontSize: `${fontSize}px`,
            fontWeight,
            lineHeight: 1.6,
          }}
          className="text-stone-700 mt-1"
        >
          ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
        </p>
        <p
          style={{
            fontFamily: useMonoFont
              ? "var(--font-geist-mono)"
              : "var(--font-geist-sans)",
            fontSize: `${fontSize}px`,
            fontWeight,
            lineHeight: 1.6,
          }}
          className="text-stone-700 mt-1"
        >
          Next.js 字体优化让文字加载零闪烁。
        </p>
      </div>

      {/* Comparison: Sans vs Mono side by side */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-sky-50/40 border border-sky-200/60 rounded-xl p-4">
          <p className="text-xs text-sky-600 font-semibold mb-2">
            Geist Sans (--font-geist-sans)
          </p>
          <p
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontSize: "16px",
            }}
            className="text-stone-600 leading-relaxed"
          >
            无衬线字体，适用于正文和 UI 界面。清晰现代，易读性强。
          </p>
          <p
            style={{
              fontFamily: "var(--font-geist-sans)",
              fontSize: "14px",
            }}
            className="text-stone-400 mt-2"
          >
            AaBbCcDdEeFf 1234567890
          </p>
        </div>
        <div className="bg-sky-50/40 border border-sky-200/60 rounded-xl p-4">
          <p className="text-xs text-sky-600 font-semibold mb-2">
            Geist Mono (--font-geist-mono)
          </p>
          <p
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "16px",
            }}
            className="text-stone-600 leading-relaxed"
          >
            等宽字体，适用于代码和技术内容。每个字符占据相同宽度。
          </p>
          <p
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "14px",
            }}
            className="text-stone-400 mt-2"
          >
            AaBbCcDdEeFf 1234567890
          </p>
        </div>
      </div>
    </div>
  );
}
