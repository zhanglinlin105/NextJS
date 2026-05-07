export default function ActivityDetailsPage() {
  const detailedActivities = [
    {
      user: "张三",
      action: "创建了新订单",
      target: "#ORD-2024",
      time: "2024-12-20 14:32:15",
      status: "已完成",
      statusColor: "text-emerald-500 bg-emerald-50",
      details: "订购了 iPhone 16 Pro Max x1，选择次日达配送",
    },
    {
      user: "李四",
      action: "评论了产品",
      target: "MacBook Air M4",
      time: "2024-12-20 14:17:42",
      status: "已审核",
      statusColor: "text-blue-500 bg-blue-50",
      details: "评分 4.5/5 - 性能出色，续航满意，风扇噪音极小",
    },
    {
      user: "王五",
      action: "退货申请",
      target: "#RET-0892",
      time: "2024-12-20 13:45:03",
      status: "处理中",
      statusColor: "text-amber-500 bg-amber-50",
      details: "商品与描述不符，申请全额退款",
    },
    {
      user: "赵六",
      action: "会员升级",
      target: "金卡 → 铂金卡",
      time: "2024-12-20 12:20:31",
      status: "已生效",
      statusColor: "text-purple-500 bg-purple-50",
      details: "累计消费达到 \u00a550,000，自动升级铂金会员",
    },
  ];

  return (
    <div className="border-2 border-teal-300 rounded-xl p-4 bg-teal-50/20 h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-teal-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          @activity slot
        </span>
        <span className="text-xs text-stone-400">
          @activity/details/page.tsx
        </span>
      </div>

      <h3 className="text-sm font-semibold text-stone-600 mb-3">
        活动详情记录
      </h3>

      <div className="space-y-2.5">
        {detailedActivities.map((item, i) => (
          <div
            key={i}
            className="bg-white/50 rounded-lg px-3 py-2.5 border border-teal-100"
          >
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-stone-600">
                <strong className="text-stone-700">{item.user}</strong>{" "}
                {item.action}{" "}
                <span className="text-teal-600">{item.target}</span>
              </p>
              <span
                className={`text-xs px-1.5 py-0.5 rounded ${item.statusColor}`}
              >
                {item.status}
              </span>
            </div>
            <p className="text-xs text-stone-400">{item.details}</p>
            <p className="text-xs text-stone-300 mt-1">{item.time}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 p-2.5 bg-teal-100/40 rounded-lg">
        <p className="text-xs text-teal-600">
          这是 @activity 插槽的子路由。导航到 /parallel/details 时，@metrics 和
          @activity 插槽都会尝试匹配 details/ 子路由，实现各插槽的独立导航。
        </p>
      </div>
    </div>
  );
}
