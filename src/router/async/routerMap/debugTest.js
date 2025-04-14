// 视图组件
const view = {
  tabs: () => import('@/layouts/tabs'),
  blank: () => import('@/layouts/BlankView'),
  page: () => import('@/layouts/PageView')
}


/* 路由注册 */
const routerMap_debugTest = {
  /*  父级路由1 */
  debugTest: {
    name: '开发测试',
    icon: 'dashboard',
    component: view.blank
  },



  code1: {
    path: 'code1',
    name: '代码生成器1',
    component: () => import('@/pages/TestOrLearning/code/code1/code.vue')
  },
  code2: {
    path: 'code2',
    name: '代码生成器2',
    component: () => import('@/pages/TestOrLearning/code/code2/code.vue')
  },




  viserjs: {
    name: '图表示例',
    path: 'viserjs',
    component: () => import('@/pages/TestOrLearning/viserjs/viserjs')
  },
 DataV_Demo1: {
    path: 'DataV_Demo1',
    name: '大屏案例1',
    component: () => import('@/pages/TestOrLearning/DataVDemo/demo1/index.vue')
  },
  DataV_Demo2: {
    path: 'DataV_Demo2',
    name: '大屏案例2',
    component: () => import('@/pages/TestOrLearning/DataVDemo/demo2/index.vue')
  },
  DataV_Demo3: {
    path: 'DataV_Demo3',
    name: '大屏案例3',
    component: () => import('@/pages/TestOrLearning/DataVDemo/demo3/index.vue')
  },


  route_blank: {
    icon: 'dashboard',
    name: '路由效果-blank',
    component: view.blank
  },
  route_page: {
    icon: 'form',
    name: '路由效果-page',
    component: view.page
  },

}




/* 路由配置 不需要后端返回也能加载的路由*/
const routerConfig_debugTest = [

  {
    router: 'debugTest',
    name: '开发测试',
    meta: {
      invisible: true,
    },
    children: [
      {
        router: 'viserjs',
        meta: {invisible: false},
      },
      {
        router: 'DataV_Demo1',
        meta: {invisible: false},
      },
      {
        router: 'DataV_Demo2',
        meta: {invisible: false},
      },
    ]
  }
]


export {
  routerMap_debugTest,
  routerConfig_debugTest
}


