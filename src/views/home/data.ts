/** 首页表格使用的示例项目 */
export interface Project {
  /** 表格行的稳定标识 */
  id: number
  /** 展示和搜索使用的项目名称 */
  name: string
  /** 完成进度，范围为 0 到 100，达到 100 时展示为已完成 */
  progress: number
}

/** 仅用于组件展示的静态示例数据 */
export const projects: Project[] = [
  { id: 1, name: '品牌官网更新', progress: 65 },
  { id: 2, name: '会员活动筹备', progress: 30 },
  { id: 3, name: '产品资料整理', progress: 100 },
  { id: 4, name: '新品宣传设计', progress: 45 },
  { id: 5, name: '客户满意度调研', progress: 100 },
  { id: 6, name: '线上商城优化', progress: 80 },
  { id: 7, name: '品牌内容策划', progress: 20 },
  { id: 8, name: '门店物料更新', progress: 55 },
  { id: 9, name: '会员权益升级', progress: 90 },
  { id: 10, name: '季度运营报告', progress: 100 },
  { id: 11, name: '产品使用指南', progress: 100 },
  { id: 12, name: '客户回访计划', progress: 10 },
]
