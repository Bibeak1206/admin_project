
// 所有接口返回的公共数据结构
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// 单个角色数据类型
export interface RoleData {
  id?: number // 角色ID（新增时可选）
  createTime?: string // 创建时间
  updateTime?: string // 更新时间
  roleName: string // 角色名称（必填）
  remark?: null | string // 备注（可选）
}

// 角色列表数组类型
export type Records = RoleData[]

// 获取角色列表接口的响应数据类型
export interface RoleResponseData extends ResponseData {
  data: {
    records: Records // 角色列表数组
    total: number // 总条数,
    size: number
    current : number
    orders : []
    optimizeCountSql: boolean
    hitCount: boolean
    countId: number
    maxLimit: number
    searchCount: boolean
    pages: number
  }
}

//菜单与按钮数据的ts类型:
export interface MenuData {
  id: number
  createTime: string
  updateTime: string
  pid: number
  name: string
  code: string
  toCode: string
  type: number
  status: null
  level: number
  children?: MenuList
  select: boolean
}

export type MenuList = MenuData[]
export interface MenuResponseData extends ResponseData {
  data: MenuList
}