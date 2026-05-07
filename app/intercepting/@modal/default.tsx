/**
 * @modal 并行路由插槽的默认回退。
 * 当没有拦截路由匹配时（例如首次加载画廊页面），
 * 模态框插槽需要返回 null，不渲染任何内容。
 */
export default function ModalDefault() {
  return null;
}
