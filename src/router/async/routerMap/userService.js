// 视图组件
const view = {
  tabs: () => import('@/layouts/tabs'),
  blank: () => import('@/layouts/BlankView'),
  page: () => import('@/layouts/PageView')
}


/* 路由注册 */
const routerMap_userService = {
  userService: {
    name: '用户服务',
    icon: 'team',
    component: view.blank
  },
  userServiceMenu: {
    path: 'userServiceMenu',
    name: '用户服务菜单',
    component: () => import('@/pages/userService/userServiceMenu/userServiceMenu')
  },
  systemUser: {
    path: 'systemUser',
    name: '系统用户',
    component: () => import('@/pages/userService/systemUser/systemUser')
  },
  systemRole: {
    path: 'systemRole',
    name: '系统角色',
    component: () => import('@/pages/userService/systemRole/systemRole')
  },
  permission: {
    path: 'permission',
    name: '页面许可',
    component: () => import('@/pages/userService/permission/permission')
  },
  wtsUser: {
    path: 'wtsUser',
    name: '劳勤系统用户信息',
    component: () => import('@/pages/userService/wtsUser/wtsUser')
  },
}


/* 路由配置 不需要后端返回也能加载的路由*/
const routerConfig_userService = [
  {
    router: 'userService',
    name: '用户服务',
    path: 'userService',
    authority: null,
    meta: {
      invisible: false
    },
    children: [
      {
        router: 'userServiceMenu',
        name: '用户服务菜单',
        meta: {invisible: false},
      },
/*
      {
        router: 'systemUser',
        name: '系统用户',
        meta: {invisible: true},
      },
      {
        router: 'systemRole',
        name: '系统角色',
        meta: {invisible: true},
      },
      {
        router: 'permission',
        name: '页面许可',
        meta: {invisible: true},
      },
      {
        router: 'wtsUser',
        name: '劳勤系统用户信息',
        meta: {invisible: true},
      },
*/
    ]
  },
]



export {
  routerMap_userService,
  routerConfig_userService
}