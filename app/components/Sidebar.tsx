"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

/* ------------------------------------------------------------------ */
/*  数据结构                                                           */
/* ------------------------------------------------------------------ */

type NavChild = { href: string; label: string };

type NavItem = {
  href: string;
  label: string;
  children?: NavChild[];
};

type NavGroup = {
  title: string;
  items: NavItem[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    title: "基础概念",
    items: [
      {
        href: "/client-server",
        label: "SC vs CC",
        children: [
          { href: "/client-server", label: "概念对比" },
          { href: "/client-server/composition", label: "组合模式" },
          { href: "/client-server/async-boundary", label: "async 限制 & 边界传播" },
          { href: "/client-server/params-searchparams", label: "params & searchParams" },
        ],
      },
      {
        href: "/demo",
        label: "特殊文件",
        children: [
          { href: "/demo", label: "Demo 首页" },
          { href: "/demo/posts/1", label: "文章 #1" },
          { href: "/demo/posts/2", label: "文章 #2 (慢加载)" },
          { href: "/demo/posts/error", label: "触发错误" },
          { href: "/demo/posts/404", label: "触发 Not Found" },
        ],
      },
      {
        href: "/nesting",
        label: "嵌套布局",
        children: [
          { href: "/nesting", label: "第 1 层" },
          { href: "/nesting/child", label: "第 2 层" },
          { href: "/nesting/child/grandchild", label: "第 3 层" },
        ],
      },
    ],
  },
  {
    title: "路由系统",
    items: [
      {
        href: "/groups",
        label: "路由分组",
        children: [
          { href: "/groups", label: "分组说明" },
          { href: "/groups/about", label: "关于我们 (marketing)" },
          { href: "/groups/blog", label: "博客 (marketing)" },
          { href: "/groups/cart", label: "购物车 (shop)" },
          { href: "/groups/checkout", label: "结算 (shop)" },
        ],
      },
      {
        href: "/catch-all",
        label: "Catch-all",
        children: [
          { href: "/catch-all", label: "概念说明" },
          { href: "/catch-all/required/a/b", label: "[...slug] 必选" },
          { href: "/catch-all/optional", label: "[[...slug]] 可选" },
        ],
      },
    ],
  },
  {
    title: "导航与交互",
    items: [
      {
        href: "/navigation-demo",
        label: "导航",
        children: [
          { href: "/navigation-demo", label: "导航概览" },
          { href: "/navigation-demo/link-demo", label: "Link 组件" },
          { href: "/navigation-demo/use-router", label: "useRouter" },
          { href: "/navigation-demo/use-pathname", label: "usePathname" },
          { href: "/navigation-demo/redirect-demo", label: "redirect()" },
        ],
      },
      {
        href: "/server-actions",
        label: "Server Actions",
        children: [
          { href: "/server-actions", label: "Actions 概览" },
          { href: "/server-actions/form-basic", label: "基础表单" },
          { href: "/server-actions/form-advanced", label: "高级表单" },
        ],
      },
    ],
  },
  {
    title: "高级路由",
    items: [
      {
        href: "/parallel",
        label: "并行路由",
        children: [
          { href: "/parallel", label: "概览" },
          { href: "/parallel/details", label: "详情" },
        ],
      },
      { href: "/intercepting", label: "拦截路由" },
    ],
  },
  {
    title: "数据与渲染",
    items: [
      {
        href: "/data-fetching",
        label: "数据获取",
        children: [
          { href: "/data-fetching", label: "基础获取" },
          { href: "/data-fetching/parallel", label: "并行获取" },
          { href: "/data-fetching/sequential", label: "顺序获取" },
        ],
      },
      {
        href: "/streaming",
        label: "Streaming",
        children: [
          { href: "/streaming", label: "概念说明" },
          { href: "/streaming/demo", label: "交互式演示" },
        ],
      },
      { href: "/api-routes", label: "API Routes" },
    ],
  },
  {
    title: "工程化",
    items: [
      {
        href: "/middleware-demo",
        label: "中间件",
        children: [
          { href: "/middleware-demo", label: "Middleware 概念" },
          { href: "/middleware-demo/protected", label: "受保护页面" },
        ],
      },
      {
        href: "/metadata-seo",
        label: "Metadata & SEO",
        children: [
          { href: "/metadata-seo", label: "静态 Metadata" },
          { href: "/metadata-seo/dynamic/my-blog-post", label: "动态 generateMetadata" },
          { href: "/metadata-seo/template", label: "Title Template" },
        ],
      },
      { href: "/image-font", label: "图片 & 字体" },
    ],
  },
];

const QA_NAV: NavItem = {
  href: "/qa",
  label: "Q&A 问答集",
  children: [
    { href: "/qa", label: "全部问答" },
    { href: "/qa/rendering", label: "渲染与性能" },
    { href: "/qa/routing", label: "路由系统" },
    { href: "/qa/data", label: "数据与交互" },
    { href: "/qa/engineering", label: "工程化" },
  ],
};

/* ------------------------------------------------------------------ */
/*  子组件                                                             */
/* ------------------------------------------------------------------ */

function NavItemComponent({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive = pathname === item.href;
  const isParentActive =
    item.children?.some((c) => pathname === c.href) ||
    pathname.startsWith(item.href + "/");
  const [open, setOpen] = useState(isActive || isParentActive);

  useEffect(() => {
    if (isActive || isParentActive) setOpen(true);
  }, [isActive, isParentActive]);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className="sidebar-item block text-[13px] py-1.5 px-3 rounded-md"
        data-active={isActive || undefined}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="sidebar-item w-full flex items-center gap-1.5 text-[13px] py-1.5 px-3 rounded-md text-left"
        data-active={(isActive || isParentActive) || undefined}
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`shrink-0 transition-transform duration-150 ${open ? "rotate-90" : ""}`}
        >
          <path
            d="M4.5 2.5L8 6L4.5 9.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="flex-1">{item.label}</span>
      </button>

      {open && (
        <div
          className="ml-[18px] pl-2.5 mt-0.5 space-y-0.5"
          style={{ borderLeft: "1px solid var(--border)" }}
        >
          {item.children.map((child) => {
            const childActive = pathname === child.href;
            return (
              <Link
                key={child.href}
                href={child.href}
                className="sidebar-child block text-xs py-1 px-2 rounded-md"
                data-active={childActive || undefined}
              >
                {child.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  主组件                                                             */
/* ------------------------------------------------------------------ */

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo — 固定顶部 */}
      <div
        className="shrink-0 px-4 h-14 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: "var(--text-heading)" }}>
            <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor" opacity="0.15" />
            <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="font-semibold text-sm leading-tight" style={{ color: "var(--text-heading)" }}>
              Next.js Demo
            </div>
            <div className="sidebar-section-label text-[11px] leading-tight">App Router</div>
          </div>
        </Link>
        <ThemeToggle />
      </div>

      {/* 菜单区 — 独立滚动 */}
      <nav className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-3 py-3 space-y-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <div className="px-3 mb-1.5">
              <span className="sidebar-section-label text-[11px] font-semibold">
                {group.title}
              </span>
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavItemComponent key={item.href} item={item} pathname={pathname} />
              ))}
            </div>
          </div>
        ))}

        {/* Q&A */}
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.75rem" }}>
          <div className="px-3 mb-1.5">
            <span className="sidebar-section-label text-[11px] font-semibold">问答</span>
          </div>
          <NavItemComponent item={QA_NAV} pathname={pathname} />
        </div>
      </nav>
    </div>
  );

  return (
    <>
      {/* 移动端汉堡按钮 */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-3 left-3 z-50 lg:hidden rounded-md p-1.5 transition-colors"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          color: "var(--text-secondary)",
        }}
        aria-label="Toggle menu"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {mobileOpen ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18" />
          )}
        </svg>
      </button>

      {/* 移动端遮罩 */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "var(--overlay-scrim)" }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* 侧边栏 */}
      <aside
        className={`fixed top-0 left-0 h-screen w-[260px] z-40 transition-transform duration-200 ease-in-out
          lg:translate-x-0 lg:static lg:shrink-0
          ${mobileOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"}
        `}
        style={{
          background: "var(--sidebar-bg)",
          borderRight: "1px solid var(--border)",
        }}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
