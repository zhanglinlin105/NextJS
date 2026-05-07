export type QAItem = {
  id: string;
  question: string;
  answer: string[];        // 每段一个字符串，渲染为 <p>
  keyPoints?: string[];    // 要点列表
  relatedDemo?: string;    // 关联 demo 路径
  relatedLabel?: string;   // 关联 demo 名称
  supplementary?: number[]; // 补充说明段落的索引（从 0 开始），渲染时添加下划线标记
};

export type QACategory = {
  slug: string;
  title: string;
  desc: string;
  color: string;           // border + bg 色系
  tagColor: string;        // 标签背景色
  items: QAItem[];
};

export const QA_CATEGORIES: QACategory[] = [
  {
    slug: "rendering",
    title: "渲染与性能",
    desc: "Server Components、Client Components、Streaming、Suspense 等渲染机制相关问题",
    color: "border-sky-200 bg-sky-50/30",
    tagColor: "bg-sky-400",
    items: [
      /* ── Q1 基础概念 ────────────────────────────────────────── */
      {
        id: "prerendering-and-rendering-modes",
        question: "什么是预渲染？SSG、SSR、CSR、ISR、Hydration 如何理解？",
        answer: [
          "预渲染（Pre-rendering）= 在 HTML 到达浏览器之前，就已经生成好了内容。SSG 和 SSR 都属于预渲染，区别只在于「什么时候生成」。CSR 不是预渲染——浏览器拿到的是空壳 HTML，全靠 JS 画出界面。",
          "【CSR — Client-Side Rendering（客户端渲染）】",
          "浏览器下载一个几乎为空的 HTML（只有 <div id=\"root\">）和一个巨大的 JS bundle。JS 下载 → 解析 → 执行 → fetch 数据 → 渲染界面，用户在此期间看到白屏或 loading。FCP 非常慢。典型代表：create-react-app、纯 Vite 项目。比喻：食材和菜谱发给你，你自己在家做。",
          "【SSG — Static Site Generation（静态站点生成）】",
          "在 next build 时，Next.js 执行组件代码、获取数据、生成完整的 HTML 文件，部署到 CDN。用户请求时 CDN 直接返回，零服务器计算。速度最快，但内容在下次构建前不会变化。适合博客、文档等。比喻：预制菜——提前做好，冷藏在仓库，点单直接上。",
          "【SSR — Server-Side Rendering（服务端渲染）】",
          "每次用户请求时，服务器执行组件代码、获取最新数据、生成 HTML 返回。内容永远最新，但每次请求都消耗服务器计算资源。适合个性化内容（用户主页）、实时数据（股票行情）。比喻：现炒——客人点单后厨房现做。",
          "【ISR — Incremental Static Regeneration（增量静态再生）】",
          "SSG 和 SSR 的中间地带。页面在构建时预渲染（和 SSG 一样），但可以设定一个「重新验证」时间（如 60 秒）。在这个时间窗口内，用户拿到的是缓存的静态页面；过期后，下一个请求触发后台重新渲染，新页面替换旧缓存。用户始终得到即时响应（不等服务器渲染），同时内容不会过于陈旧。比喻：预制菜每隔一段时间换新批次，但你拿到手的总是已经做好的。",
          "【Hydration（注水 / 水合）】",
          "不管 SSG 还是 SSR，浏览器收到的 HTML 都是「可见但不可交互」的——按钮点不动，输入框打不了字。Hydration 是 React 在客户端「接管」这段 HTML 的过程：① 加载 Client Component 的 JS；② 对比已有 DOM 和虚拟 DOM；③ 绑定事件处理、初始化 useState、运行 useEffect。完成后，页面从「能看」变成「能用」。比喻：预制菜端上桌后，服务员帮你拆封、摆餐具、倒饮料——菜可以吃了。",
          "重要区分：Hydration 只发生在 Client Components 上。Server Components 的输出是纯 HTML 描述，不需要 hydration，也不会有 JS 发送到客户端——这就是 Server Components「零 JS 开销」的含义。详见「Server 和 Client 组件在 Next.js 中如何协作」。",
          "【Selective Hydration（选择性注水，React 18+）】",
          "传统 Hydration 是「全有或全无」的——整个页面必须一次性 hydrate 完毕，任何一个慢组件都会阻塞全局。React 18 引入了 Selective Hydration：配合 Suspense 边界，React 可以独立地 hydrate 页面的不同部分。更关键的是，如果用户点击了某个尚未 hydrate 的区域，React 会优先 hydrate 那个区域——用户交互驱动优先级。",
          "【Next.js App Router 的渲染模型】",
          "Next.js App Router 不再简单地分 SSG/SSR，而是自动判断：",
          "① Static Rendering（默认）：等同于 SSG。页面不使用动态 API 时，构建时自动预渲染为静态 HTML。",
          "② Dynamic Rendering：等同于 SSR。使用了 cookies()、headers()、searchParams 等动态 API 时，自动切换为请求时渲染。详见「为什么要用 Suspense 处理运行时数据」。",
          "③ Streaming：SSR 的进化版。配合 Suspense 先发送静态外壳，再逐块流入异步数据。每个 Suspense 边界是一个「流式切割点」。",
          "④ Partial Prerendering / PPR：最新的混合模式。Suspense 外 = 构建时预渲染的静态外壳（SSG），Suspense 内 = 请求时动态渲染并流式填入（SSR + Streaming）。同一页面同时享有 SSG 的速度和 SSR 的实时性。",
          "演进路径：CSR → SSR → SSG → ISR → Streaming → PPR。每一步都在「更早地让用户看到内容」这个方向上优化。",
        ],
        keyPoints: [
          "预渲染 = HTML 在到达浏览器前就生成好了，SSG 和 SSR 都是预渲染，CSR 不是",
          "CSR：空 HTML + JS → 白屏等 JS 执行 → FCP 最慢",
          "SSG：构建时生成 → CDN 直返 → 最快但内容固定",
          "SSR：请求时生成 → 内容实时但消耗服务器资源",
          "ISR：SSG + 定时后台重新渲染 → 兼顾速度和新鲜度",
          "Hydration：React 接管已有 HTML → 绑定事件 → 「可见」变「可交互」，只作用于 Client Components",
          "Selective Hydration（React 18）：Suspense 划分独立 hydration 区域，用户点击可抢占优先级",
          "Next.js 自动判断：无动态 API → Static；有动态 API → Dynamic",
          "演进路径：CSR → SSR → SSG → ISR → Streaming → PPR",
        ],
        relatedDemo: "/streaming",
        relatedLabel: "Streaming & Suspense 演示",
      },

      /* ── Q2 SC 与 FCP ──────────────────────────────────────── */
      {
        id: "sc-fcp",
        question: "为什么 Server Components 有利于 FCP（首次内容绘制）？",
        answer: [
          "FCP（First Contentful Paint）衡量浏览器从导航开始到渲染出第一块有意义内容所花的时间。理解 FCP 优化前，建议先阅读「什么是预渲染」了解 CSR/SSR/SSG 的区别。Server Components 从三个维度压缩 FCP：",
          "第一，零客户端 JS 开销。Server Components 的代码不进入客户端 bundle。它们在服务器执行后，渲染结果被序列化为 RSC Payload（详见「什么是 RSC Payload」），再由 Next.js 转换为 HTML 发送给浏览器。浏览器收到的是纯 HTML，不需要下载、解析、执行 JS 才能看到内容。",
          "第二，服务端直出 HTML。完整流水线是：Server Component 执行 → RSC Payload（中间产物）→ HTML（最终产物）。从宏观效果看，服务器完成了数据获取和渲染，浏览器收到 HTML 后可以立即绘制，不需要等 JS 执行。这是预渲染（SSR/SSG）相比 CSR 的根本优势。",
          "第三，配合 Streaming 渐进式渲染。当页面有多个数据源、速度不一时，Server Components 配合 Suspense 可以实现流式渲染：先发送页面的静态外壳（导航、骨架屏），再逐块流入异步数据。FCP ≈ 静态外壳的传输时间，而非最慢数据源的等待时间。详见「为什么要用 Suspense 处理运行时数据」。",
        ],
        keyPoints: [
          "Server Components 代码不进入客户端 bundle → JS 体积更小",
          "HTML 在服务器直出 → 浏览器收到即可绘制 → 不等 JS 执行",
          "Streaming + Suspense → 静态外壳先发 → FCP ≈ 外壳传输时间",
          "CSR 的 FCP 路径：下载 JS → 解析 → 执行 → fetch 数据 → 渲染（层层阻塞）",
          "SSR + SC 的 FCP 路径：服务器获取数据 → RSC Payload → HTML → 浏览器接收即绘制",
        ],
        supplementary: [1, 2],
        relatedDemo: "/streaming",
        relatedLabel: "Streaming & Suspense 演示",
      },

      /* ── Q3 RSC Payload ────────────────────────────────────── */
      {
        id: "rsc-payload",
        question: "什么是 RSC Payload？它包含哪些信息？",
        answer: [
          "RSC Payload 是 React 在服务器和客户端之间传递 Server Component 渲染结果的一种紧凑二进制流式格式。它不是 HTML，也不是 JSON，而是 React 专门设计的可流式传输的序列化协议。",
          "理解 RSC Payload 在整条流水线中的位置至关重要。Server Component 的直接产出物是 RSC Payload（而非 HTML）。但「服务端直出 HTML」的说法并不矛盾——完整流水线是两步：① Server Component 执行 → RSC Payload（中间格式）；② Next.js 用 RSC Payload + Client Component 代码 → 生成 HTML（最终格式）。「SC 渲染成 HTML」是宏观简化表述，「SC 产出 RSC Payload」是内部精确表述，它们描述同一条流水线的不同视角。",
          "RSC Payload 包含五类信息：",
          "① Server Component 的渲染输出：JSX 运算结果被序列化为节点描述树。例如 <Article /> 渲染出的 <h1>、<p> 等节点。",
          "② Client Component 的「占位洞」：遇到 Client Component 时不渲染，只插入占位引用——记录该位置应渲染哪个组件及其 JS bundle 路径。",
          "③ 跨边界 props：从 Server Component 传给 Client Component 的 props，必须可序列化（字符串、数字、对象、数组），不能传函数或 class 实例。",
          "④ Suspense 边界信息：标记流式渲染的切割点和 fallback，告诉客户端哪些部分可以先显示占位 UI。",
          "⑤ 多层合并结果：Layout、Template、Page 等多层 Server Component 的输出被合并到同一份 RSC Payload 中。",
          "RSC Payload 在两种场景下被使用，行为不同：首次加载时，它用于生成 HTML（SSR）并内联在页面中供客户端 Reconciliation；后续导航时（详见「Server 和 Client 组件如何协作」），客户端直接请求 RSC Payload（不再请求 HTML），React 在内存中 diff 更新。",
        ],
        supplementary: [1],
        keyPoints: [
          "完整流水线：SC 执行 → RSC Payload（中间格式）→ HTML（最终格式）→ 浏览器",
          "RSC Payload 是二进制可流式格式，不是 HTML 也不是 JSON",
          "Server Component → 序列化为节点描述写入 Payload",
          "Client Component → 以「占位洞 + bundle 引用」的形式存在",
          "跨边界 props 必须可序列化（不能传函数）",
          "首次加载：生成 HTML + 内联供 Reconciliation",
          "后续导航：客户端直接请求 RSC Payload，不再请求 HTML",
        ],
        relatedDemo: "/client-server",
        relatedLabel: "SC vs CC 概念对比",
      },

      /* ── Q4 SC/CC 协作流程（合并原 Q3+Q4）───────────────── */
      {
        id: "sc-cc-nextjs-workflow",
        question: "Server 和 Client 组件在 Next.js 中如何协作？（完整流程）",
        answer: [
          "理解两种组件的协作，核心在于分清「谁在哪里执行，产出是什么」。Server Component 只在服务器执行，渲染结果写入 RSC Payload（详见「什么是 RSC Payload」），客户端不会下载其 JS。Client Component 的代码需要在客户端执行（交互、状态、副作用），在 RSC Payload 中仅以占位引用的形式存在。",
          "一个直观的类比：RSC Payload 是一张「装修图纸」。Server Component 的部分是图纸上已经画好的墙壁和固定家具（不需要再施工）；Client Component 的部分是图纸上标注了「这里放一台电视」的预留位（需要客户端去安装通电）。",
          "【阶段一：首次加载（浏览器输入 URL / 刷新）】",
          "Step 1 — 服务器渲染：Next.js 遍历组件树。遇到 Server Component → 执行它，获取数据，将 JSX 结果序列化进 RSC Payload。遇到 Client Component → 不执行，只在 Payload 中记录「占位洞」+ bundle 引用 + 序列化后的 props。",
          "Step 2 — HTML 生成（SSR）：Next.js 利用 RSC Payload + Client Component 代码在服务器上再做一次渲染，生成完整的 HTML。注意：Client Component 此时也会在服务器上执行一次（仅生成初始 HTML），但 useEffect 等副作用不会运行。",
          "Step 3 — 发送给浏览器：浏览器收到三样东西：① 完整的 HTML（立即显示，FCP 极快）；② RSC Payload（内联在 HTML 中）；③ Client Component 的 JS bundles（异步加载）。",
          "Step 4 — Hydration：React 用 RSC Payload 重建虚拟 DOM 树，把 Client Component 的 JS 挂载上去——绑定事件、初始化 state、运行 useEffect。Server Component 部分不参与 hydration（零 JS 开销）。配合 Selective Hydration（详见「什么是预渲染」），各 Suspense 区域可独立 hydrate，用户点击可抢占优先级。页面从「可见」变为「可交互」。",
          "【阶段二：后续导航（点击 <Link> 或 router.push）】",
          "Step 1 — 客户端发起 RSC 请求：Next.js 不请求整个 HTML 页面，而是向服务器请求目标路由的 RSC Payload（轻量级请求）。",
          "Step 2 — 服务器返回 RSC Payload：只渲染目标路由的 Server Components，生成新的 RSC Payload。不生成 HTML。",
          "Step 3 — 客户端 Reconciliation：React 将新旧虚拟 DOM 进行 diff，只更新变化部分。Client Component 如果 props 没变则完全复用，已有的客户端状态（输入框内容、滚动位置等）得以保持。",
          "这就是 Next.js App Router 导航如此快速流畅的原因——后续导航不重新加载页面、不重新下载全部 JS、不丢失客户端状态。",
        ],
        keyPoints: [
          "Server Component：服务器执行 → 输出写入 RSC Payload → 客户端不下载其 JS",
          "Client Component：服务器不执行（SSR 阶段执行一次生成 HTML）→ Payload 中存占位引用 → 客户端 hydrate",
          "RSC Payload 是两种组件之间的「传输桥梁」",
          "首次加载产出三件套：HTML + RSC Payload + Client JS bundles",
          "Hydration 只作用于 Client Components + Selective Hydration 支持独立/按需 hydrate",
          "后续导航只传输 RSC Payload（不传 HTML），极其轻量",
          "React Reconciliation 保证客户端状态不丢失",
          "'use client' 是 Server→Client 的边界标记，告诉打包器这个文件需要进入客户端 bundle",
        ],
        relatedDemo: "/client-server",
        relatedLabel: "SC vs CC 概念对比",
      },

      /* ── Q5 Suspense + 运行时数据 ─────────────────────────── */
      {
        id: "suspense-runtime-data",
        question: "为什么要用 Suspense 处理运行时数据（cookies/headers/searchParams）？",
        answer: [
          "cookies()、headers()、searchParams 的值取决于「当前用户的当前请求」——构建时不可能知道。使用这些 API 的组件只能在请求到来时执行，即「运行时数据」。这个概念是「什么是预渲染」中 Static/Dynamic Rendering 区分的关键。",
          "问题在于：如果页面中有任何组件使用了这些动态 API，默认行为是整个页面变成动态渲染——即使导航栏、侧边栏等 90% 的内容是静态的。这浪费了预渲染的优势。",
          "Suspense 的解决方案：将使用动态 API 的组件用 <Suspense> 包裹。Next.js 就能分辨「静态 vs 动态」，实现 Partial Prerendering（PPR）：",
          "① 静态外壳（Static Shell）：Suspense 外面的内容在构建时预渲染为 HTML，请求时立即返回。FCP 极快。",
          "② 动态填充（Dynamic Streaming）：Suspense 里面的组件等请求到来后执行，获取 cookies/headers/searchParams，流式发送给浏览器替换 fallback。",
          "举个例子：电商页面的头部导航是静态的，但右上角「购物车数量」依赖 cookies。不加 Suspense 整页变动态；加了 Suspense 后：",
          "```\nexport default function ShopPage() {\n  return (\n    <div>\n      <Header />           {/* ← 静态，构建时预渲染 */}\n      <ProductList />      {/* ← 静态，构建时预渲染 */}\n      <Suspense fallback={<CartSkeleton />}>\n        <CartBadge />      {/* ← 动态，运行时读 cookies() */}\n      </Suspense>\n    </div>\n  );\n}\n```",
          "用户瞬间看到 Header + ProductList + 购物车骨架屏，购物车数量在毫秒后流式填入。体验接近纯静态站点，又能展示个性化数据。",
          "注意：Suspense 在这里还有另一个好处——它为 Selective Hydration（详见「什么是预渲染」）提供了切割边界。每个 Suspense 区域可以独立 hydrate，不会因为某个组件慢而阻塞全局交互。",
        ],
        keyPoints: [
          "cookies()、headers()、searchParams 是运行时 API，构建时值未知",
          "不加 Suspense → 整个页面变动态渲染（即使 90% 是静态的）",
          "加 Suspense → 静态外壳预渲染 + 动态部分流式填入 = PPR",
          "fallback UI（骨架屏）在静态外壳中一起发送，保证视觉连贯",
          "Suspense 边界同时是 PPR 切割线和 Selective Hydration 切割线",
        ],
        relatedDemo: "/streaming",
        relatedLabel: "Streaming & Suspense 演示",
      },

      /* ── Q6 'use cache' ──────────────────────────────────────── */
      {
        id: "use-cache-directive",
        question: "'use cache' 指令是什么？和 'use client'、'use server' 有什么关系？",
        answer: [
          "Next.js 有三个核心指令，各自标记一种「边界」：'use client' 标记客户端边界（组件需要在浏览器执行）；'use server' 标记服务端动作边界（Server Actions）；'use cache' 标记缓存边界（函数/组件的返回值应该被缓存复用）。三者构成 Next.js 的架构三柱。",
          "【'use cache' 解决什么问题？】",
          "在「什么是预渲染」中我们知道，Next.js 自动将页面分为 Static（构建时）和 Dynamic（请求时）。但这个粒度太粗——是整个页面的级别。如果你只想缓存页面中某一个数据库查询的结果，而不是整个页面呢？'use cache' 就是答案：它让你在函数级别控制缓存，而不是页面级别。",
          "【三种缓存类型】",
          "'use cache'（默认）：缓存存储在当前服务器本地。适合单服务器部署或构建时预渲染。数据被所有用户共享。",
          "'use cache: remote'：缓存存储在远程共享缓存（如 Redis）。适合 Serverless 部署——每次请求可能由不同服务器处理，本地缓存无意义。数据跨服务器实例共享。",
          "'use cache: private'：按用户隔离的缓存。可以使用 cookies()、headers() 等动态 API，缓存结果绑定到特定用户，绝不会跨用户共享。适合个性化数据（用户推荐、购物车等）。",
          "【cacheLife — 控制缓存生命周期】",
          "通过 cacheLife() 函数设定缓存策略。它接受预设名称或自定义配置：\n• cacheLife('minutes') — 使用预设（还有 'seconds'、'hours'、'days'、'weeks'、'max'）\n• cacheLife({ stale: 300, revalidate: 900, expire: 3600 }) — 自定义：\n  - stale：客户端可以直接使用缓存而不检查服务器的时间（秒）\n  - revalidate：服务器在后台重新生成缓存内容的频率（秒）\n  - expire：缓存在没有请求的情况下多久后过期（秒）",
          "【cacheTag + revalidateTag — 精确失效】",
          "用 cacheTag('products') 给缓存打标签，然后在 Server Action 中调用 revalidateTag('products') 精确清除该标签关联的所有缓存。比如用户提交新文章后，清除文章列表缓存：",
          "```\n// 数据获取函数\nasync function getPosts() {\n  'use cache'\n  cacheTag('posts')\n  cacheLife('hours')\n  return db.posts.findMany()\n}\n\n// Server Action — 发布文章后清除缓存\nasync function createPost(formData) {\n  'use server'\n  await db.posts.create({ data: { ... } })\n  revalidateTag('posts')  // ← 精确清除 posts 缓存\n}\n```",
          "【和 ISR 的关系】",
          "ISR（增量静态再生，详见「什么是预渲染」）是页面级别的缓存策略——整个页面定时重新渲染。'use cache' 是函数级别的缓存策略——同一个页面中不同数据可以有不同的缓存时间和失效策略。'use cache' 是 ISR 思想的细粒度版本。",
          "【完整示例：一个页面混合三种缓存】",
          "```\n// 静态产品数据 — 构建时缓存（默认 'use cache'）\nasync function getProduct(id) {\n  'use cache'\n  cacheTag(`product-${id}`)\n  return db.products.find({ where: { id } })\n}\n\n// 共享价格 — 远程缓存，5 分钟过期\nasync function getPrice(id) {\n  'use cache: remote'\n  cacheTag(`price-${id}`)\n  cacheLife({ expire: 300 })\n  return db.products.getPrice(id)\n}\n\n// 用户推荐 — 私有缓存，1 分钟过期\nasync function getRecommendations(productId) {\n  'use cache: private'\n  cacheLife({ expire: 60 })\n  const session = (await cookies()).get('session-id')?.value\n  return db.recommendations.findMany({ productId, session })\n}\n\nexport default async function ProductPage({ params }) {\n  const { id } = (await params)\n  const product = await getProduct(id)  // 构建时缓存\n  return (\n    <div>\n      <h1>{product.name}</h1>\n      <Suspense fallback={<PriceSkeleton />}>\n        <Price productId={id} />           {/* 远程缓存 */}\n      </Suspense>\n      <Suspense fallback={<RecSkeleton />}>\n        <Recommendations productId={id} /> {/* 私有缓存 */}\n      </Suspense>\n    </div>\n  )\n}\n```",
          "注意：使用 'use cache' 的函数和组件必须是 async 的。所有传入参数和返回值都必须是可序列化的（和 RSC Payload 的限制一致，详见「什么是 RSC Payload」）。",
        ],
        keyPoints: [
          "三大指令：'use client'（客户端边界）、'use server'（服务端动作）、'use cache'（缓存边界）",
          "'use cache'：本地缓存，所有用户共享",
          "'use cache: remote'：远程共享缓存，适合 Serverless 多实例",
          "'use cache: private'：按用户隔离缓存，可使用 cookies/headers",
          "cacheLife()：控制 stale / revalidate / expire 时间，或使用预设（'minutes'、'hours' 等）",
          "cacheTag() + revalidateTag()：给缓存打标签 + 在 Server Action 中精确清除",
          "vs ISR：ISR 是页面级缓存，'use cache' 是函数级缓存——更细粒度",
          "限制：函数必须 async，参数和返回值必须可序列化",
        ],
        relatedDemo: "/data-fetching",
        relatedLabel: "数据获取演示",
      },
    ],
  },
  {
    slug: "routing",
    title: "路由系统",
    desc: "动态路由、路由分组、并行路由、拦截路由、Catch-all 等路由机制相关问题",
    color: "border-blue-200 bg-blue-50/30",
    tagColor: "bg-blue-400",
    items: [],
  },
  {
    slug: "data",
    title: "数据与交互",
    desc: "数据获取、Server Actions、导航、API Routes 等数据流和交互相关问题",
    color: "border-teal-200 bg-teal-50/30",
    tagColor: "bg-teal-400",
    items: [],
  },
  {
    slug: "engineering",
    title: "工程化",
    desc: "Middleware、Metadata/SEO、Image/Font 优化等工程实践相关问题",
    color: "border-orange-200 bg-orange-50/30",
    tagColor: "bg-orange-400",
    items: [],
  },
];

/** 获取所有 QA 条目（扁平化） */
export function getAllQAs(): (QAItem & { categorySlug: string; categoryTitle: string })[] {
  return QA_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({
      ...item,
      categorySlug: cat.slug,
      categoryTitle: cat.title,
    }))
  );
}

/** 按 slug 获取分类 */
export function getCategoryBySlug(slug: string): QACategory | undefined {
  return QA_CATEGORIES.find((cat) => cat.slug === slug);
}
