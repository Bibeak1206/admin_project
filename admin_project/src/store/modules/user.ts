//登录页面接口:
import { defineStore } from 'pinia'
// 引入接口
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user/'
// 引入数据参数类型:
import type {
  LoginFormData,
  UserInfoResponseData,
  LoginResponseData,
} from '@/api/user/type'
import type { UserState } from '@/store/modules/types/type'
// 引入本地存储工具方法
import { Remove_Token, Get_Token, Set_Token } from '@/utils/token'
import { constantRoute, anyRoute ,asyncRoute} from '@/router/router'
import router from '@/router'

/**
 * 深拷贝函数 - 专门针对路由对象优化
 * 完整复制包含嵌套结构的路由对象，包括所有属性、方法和原型链信息
 * @param obj 要拷贝的对象
 * @param cache 用于循环引用检测的缓存
 * @returns 深拷贝后的对象
 */
export function deepClone<T>(obj: T, cache = new WeakMap()): T {
  // 处理 null 和 undefined
  if (obj === null || obj === undefined) {
    return obj
  }

  // 处理基本类型（直接返回）
  if (typeof obj !== 'object') {
    return obj
  }

  // 处理 Date 对象
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T
  }

  // 处理 RegExp 对象
  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags) as T
  }

  // 处理 Map 对象
  if (obj instanceof Map) {
    const clonedMap = new Map()
    cache.set(obj, clonedMap)
    obj.forEach((value, key) => {
      clonedMap.set(deepClone(key, cache), deepClone(value, cache))
    })
    return clonedMap as T
  }

  // 处理 Set 对象
  if (obj instanceof Set) {
    const clonedSet = new Set()
    cache.set(obj, clonedSet)
    obj.forEach(value => {
      clonedSet.add(deepClone(value, cache))
    })
    return clonedSet as T
  }

  // 处理 Array 对象
  if (Array.isArray(obj)) {
    const clonedArr: any[] = []
    cache.set(obj, clonedArr)
    obj.forEach((item, index) => {
      clonedArr[index] = deepClone(item, cache)
    })
    return clonedArr as T
  }

  // 处理普通对象
  if (obj instanceof Object) {
    // 检查循环引用
    if (cache.has(obj)) {
      return cache.get(obj)
    }

    // 创建新对象，保持原型链
    const clonedObj = Object.create(Object.getPrototypeOf(obj))
    cache.set(obj, clonedObj)

    // 复制所有属性（包括 Symbol 属性）
    const allKeys = [
      ...Object.keys(obj),
      ...Object.getOwnPropertySymbols(obj)
    ]

    for (const key of allKeys) {
      const descriptor = Object.getOwnPropertyDescriptor(obj, key)
      if (descriptor) {
        if (descriptor.value) {
          // 递归拷贝属性值
          descriptor.value = deepClone(descriptor.value, cache)
        }
        Object.defineProperty(clonedObj, key, descriptor)
      }
    }

    return clonedObj
  }

  return obj
}

/**
 * 过滤异步路由
 * @param asyncRoute 异步路由数组
 * @param routers 用户拥有的路由权限
 * @returns 过滤后的路由数组（深拷贝）
 */
function filterAsyncRoute(asyncRoute: any, routers: any): any[] {
  // 深拷贝路由数组，避免修改原始对象
  const clonedRoutes = deepClone(asyncRoute)

  return clonedRoutes.filter((item: any) => {
    if (routers.includes(item.name)) {
      if (item.children && item.children.length > 0) {
        item.children = filterAsyncRoute(item.children, routers)
      }
      return true
    }
    return false
  })
} 
const useUserStore = defineStore('user', {
  state: (): UserState => {
    return {
      token: Get_Token() || '', // 用户的唯一标识符
      menuRoutes: constantRoute, //仓库存储菜单生成的(数组)路由
      username: '', //用户姓名
      avatar: '', //用户头像
      buttons: [], //当前用户拥有的按钮权限
    }
  },
  actions: {
    async userLogin(data: LoginFormData) {
      const result: LoginResponseData = await reqLogin(data)
      //登录成功200状态码:返回token
      //登录失败返回404状态码:抛出错误信息
      if (result.code === 200) {
        this.token = result.data as string
        Set_Token(result.data as string)
        return 'OK'
      } else {
        return Promise.reject(new Error(result.data))
      }
    },
    async UserInfo() {
      //获取用户信息
      // eslint-disable-next-line prefer-const
      let result: UserInfoResponseData = await reqUserInfo()
      //将用户信息赋值给state
      if (result.code === 200) {
        this.username = result.data.name as string
        this.avatar = result.data.avatar as string
        this.buttons = (result.data.buttons || []) as string[]
        const userAsyncRoutes = filterAsyncRoute(asyncRoute,result.data.routes)
        this.menuRoutes = [...constantRoute, ...userAsyncRoutes]
        const allRoutes = [...userAsyncRoutes,anyRoute]
        allRoutes.forEach((route:any)=>{
          router.addRoute(route)
        })
        return 'OK'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    //退出登录的业务方法
    async userLogout() {
      const result: any = await reqLogout()
      if (result.code === 200) {
        this.token = ''
        this.username = ''
        this.avatar = ''
        this.buttons = []
        Remove_Token()
        return 'OK'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
  },
  getters: {},
})
export default useUserStore
