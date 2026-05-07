/**
 * children 插槽的默认回退。
 * 并行路由需要每个插槽都有 default.tsx，
 * 以便在路由不匹配时正确恢复渲染。
 *
 * 这里的 default 与 page.tsx 内容一致（重新导出），
 * 确保在模态框打开时 children 插槽仍能正常渲染画廊。
 */
export { default } from "./page";
