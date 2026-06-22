export interface ResponseData {
  code: number
  msg: string
  ok: boolean
}

// 菜单数据与按钮数据的ts类型
export interface Permission {
  id?: number
  createTime: string
  updateTime: string
  pid: number
  name: string
  code: null | string
  toCode: null | string
  type: number
  status: null | number
  level: number
  children?: Permission
  select?: boolean
}
export type PermissionList = Permission[]
export interface PermissionResponseData extends ResponseData {
  data: PermissionList
}

export interface MenuParams {
  id?: number 
  code: string //权限数值 
  level: number //菜单等级
  name : string //菜单名称
  pid : number  // 已有菜单id

}