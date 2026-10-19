# themes-switch

基于 Vue 3、TypeScript、Vite、Element Plus 和 SCSS 的品牌主题切换演示项目，通过 CSS 变量统一切换普通元素与组件库样式。

## 演示内容

- `/login`：选择品牌模拟登录，无需账号密码
- `/home`：展示普通文案、表格、搜索、状态筛选、进度条和分页
- 登录身份保存在 `sessionStorage` 中，刷新后保留；退出登录后恢复默认主题

## 主题配置

主题文件位于 [`src/styles/themes`](src/styles/themes)，通过 `:root[data-theme="主题标识"]` 定义变量：

| 主题标识        | 主题文件             | 配色                |
|-------------|------------------|-------------------|
| `default`   | `default.scss`   | Element Plus 默认蓝色 |
| `fieldwork` | `fieldwork.scss` | 原野生活 · 绿色         |
| `seam`      | `seam.scss`      | 山海科技 · 蓝色         |
| `orbit`     | `orbit.scss`     | 星河零售 · 橙色         |

各主题文件独立声明 `--app-*` 和 `--el-*` 变量，全部使用固定值。修改对应 SCSS 即可调整配色，[`App.vue`](src/App.vue) 根据登录品牌更新根节点的 `data-theme`。
