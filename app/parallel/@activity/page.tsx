export default function ActivityPage() {
  const activities = [
    {
      user: "张三",
      action: "创建了新订单",
      target: "#ORD-2024",
      time: "2 分钟前",
      icon: "🛒",
    },
    {
      user: "李四",
      action: "评论了",
      target: "产品 A 的评价",
      time: "15 分钟前",
      icon: "💬",
    },
    {
      user: "王五",
      action: "更新了",
      target: "个人资料",
      time: "1 小时前",
      icon: "👤",
    },
    {
      user: "赵六",
      action: "支付了",
      target: "\u00a51,299.00",
      time: "2 小时前",
      icon: "💳",
    },
    {
      user: "孙七",
      action: "注册了",
      target: "新账号",
      time: "3 小时前",
      icon: "🎉",
    },
  ];

  return (
    <div className="border-2 border-teal-300 rounded-xl p-4 bg-teal-50/20 h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-teal-400 text-white text-xs font-bold px-2 py-0.5 rounded">
          @activity slot
        </span>
        <span className="text-xs text-stone-400">@activity/page.tsx</span>
      </div>

      <h3 className="text-sm font-semibold text-stone-600 mb-3">
        最近活动
      </h3>

      <div className="space-y-2">
        {activities.map((item, i) => (
          <div
            key={i}
            className="bg-white/50 rounded-lg px-3 py-2.5 border border-teal-100 flex items-start gap-2.5"
          >
            <span className="text-sm mt-0.5">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-stone-600">
                <strong className="text-stone-700">{item.user}</strong>{" "}
                {item.action}{" "}
                <span className="text-teal-600">{item.target}</span>
              </p>
              <p className="text-xs text-stone-400 mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-stone-400 mt-3">
        此插槽与 @metrics 同时渲染在同一页面，各自独立更新
      </p>
    </div>
  );
}
