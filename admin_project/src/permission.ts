import router from './router'
import nprogress from 'nprogress'
import 'nprogress/nprogress.css'
import pinia from './store/index.ts'
import useUserStore from './store/modules/user.ts'
import setting from '@/setting'
nprogress.configure({ showSpinner: false }) //
const userStore = useUserStore(pinia)
//全局守卫:项目当中的任意路由,都需要先判断是否有权限访问
router.beforeEach(async (to, from, next) => {
  const username = userStore.username
  const token = userStore.token
  document.title = setting.title + '-' + (to.meta.title as string)
  nprogress.start()
  if (token) {
    //用户已登录
    if (to.path === '/login') {
      next('/')
    } else {
      //判断用户是否登录
      if (username) {
        //用户已登录
        next()
      } else {
        try {
          await userStore.UserInfo()
          next({ ...to })
        } catch (error) {
          //token 过期 手动修改本地存储中的token
          //退出登录用户相关数据清空
          await userStore.userLogout()
          next({ path: '/login', query: { redirect: to.path } })
          //报错信息提醒用户登录过期,请重新登录
          console.log(error)
        }
      }
    }
  } else {
    //用户未登录
    if (to.path === '/login') {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.path } })
    }
  }
})
// 全局后置守卫
router.afterEach(() => {
  nprogress.done()
})
