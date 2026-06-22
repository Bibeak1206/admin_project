//定义小仓库state的类型:
import type { RouteRecordRaw } from 'vue-router'
import type { CategoryObj } from '@/api/product/attr/type.ts'
export interface UserState {
  token: string | null
  menuRoutes: RouteRecordRaw[]
  username: string //用户姓名
  avatar: string //用户头像
  buttons: string[] //当前用户拥有的按钮权限
}
// 商品管理模块的仓库state类型定义
export interface CategoryState {
  c1id: number | string
  category1List: CategoryObj[]
  category2List: CategoryObj[]
  c2id: number | string
  category3List: CategoryObj[]
  c3id: number | string
}
