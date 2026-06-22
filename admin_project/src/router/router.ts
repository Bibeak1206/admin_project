//对外暴露路由
export const constantRoute = [
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    name: 'Login', //路由命名
    meta: {
      title: '登录', //登录路由的标题
      hidden: true,
      icon: 'House',
    },
  },
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    name: 'layout', //路由命名
    meta: {
      title: '', //layout路由的标题
      hidden: false,
      icon: '',
    },
    redirect: '/home',
    children: [
      {
        path: '/home',
        component: () => import('@/views/home/index.vue'),
        name: 'home', //路由命名
        meta: {
          title: '首页', //首页路由的标题
          hidden: false,
          icon: 'HomeFilled',
        },
      },
    ],
  },
  {
    path: '/screen',
    component: () => import('@/views/screen/index.vue'),
    name: 'Screen', //路由命名
    meta: {
      title: '数据大屏', //屏幕监控路由的标题
      hidden: false,
      icon: 'Platform',
    },
  },

  //404路由
  {
    path: '/404',
    component: () => import('@/views/404/index.vue'),
    name: 'NotFound', //路由命名
    meta: {
      title: '404', //404路由的标题
      hidden: true,
    },
  },
  //任意路由
  
]
export default constantRoute

// 异步路由配置
export const asyncRoute = [
    //权限管理路由
  {
    path: '/acl',
    component: () => import('@/layout/index.vue'),
    name: 'Acl', //路由命名
    meta: {
      title: '权限管理', //权限管理路由的标题
      hidden: false,
      icon: 'Lock',
    },
    redirect: '/acl/user',
    children: [
      {
        path: '/acl/user',
        component: () => import('@/views/acl/user/index.vue'),
        name: 'User', //路由命名
        meta: {
          title: '用户管理', //用户管理路由的标题
          hidden: false,
          icon: 'User',
        },
      },
      {
        path: '/acl/role',
        component: () => import('@/views/acl/role/index.vue'),
        name: 'Role', //路由命名
        meta: {
          title: '角色管理', //角色管理路由的标题
          hidden: false,
          icon: 'Tools',
        },
      },
      {
        path: '/acl/permission',
        component: () => import('@/views/acl/permission/index.vue'),
        name: 'Permission', //路由命名
        meta: {
          title: '菜单管理', //菜单管理路由的标题
          hidden: false,
          icon: 'Monitor',
        },
      },
    ],
  },
  //商品管理路由
  {
    path: '/product',
    component: () => import('@/layout/index.vue'),
    name: 'Product', //路由命名
    meta: {
      title: '商品管理', //商品管理路由的标题
      hidden: false,
      icon: 'Goods',
    },
    redirect: '/product/trademark',
    children: [
      {
        path: '/product/trademark',
        component: () => import('@/views/product/trademark/index.vue'),
        name: 'Trademark', //路由命名
        meta: {
          title: '品牌管理', //品牌管理路由的标题
          hidden: false,
          icon: 'ShoppingCartFull',
        },
      },
      {
        path: '/product/attr',
        component: () => import('@/views/product/attr/index.vue'),
        name: 'Attr', //路由命名
        meta: {
          title: '属性管理', //商品属性管理路由的标题
          hidden: false,
          icon: 'ChromeFilled',
        },
      },

      {
        path: '/product/spu',
        component: () => import('@/views/product/spu/index.vue'),
        name: 'Spu', //路由命名
        meta: {
          title: 'SPU管理', //商品SPU管理路由的标题
          icon: 'Calendar',
        },
      },
      {
        path: '/product/sku',
        component: () => import('@/views/product/sku/index.vue'),
        name: 'Sku', //路由命名
        meta: {
          title: 'SKU管理', //商品SKU管理路由的标题
          icon: 'Orange',
        },
      },
    ],
  }
]

// 任意路由
export const anyRoute = {
  path: '/:pathMatch(.*)*',
  redirect: '/404',
  name: 'Any', //路由命名
  meta: {
    title: '任意路由', //任意路由的标题
    hidden: true,
    icon: 'DataLine',
  },
}