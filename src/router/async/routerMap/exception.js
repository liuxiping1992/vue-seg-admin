/*   一个完整的路由实例
registerName: {                               //路由组件注册名称，唯一标识
  path: 'path',                               //路由path，可缺省，默认取路由注册名称 registerName 的值
  name: '演示页',                             //路由名称
  redirect: '/login',                         //路由重定向
  component: () => import('@/pages/demo'),    //路由视图
  icon: 'permission',                         //路由的菜单icon，会注入到路由元数据meta中
  authority: {                                //路由权限配置，会注入到路由元数据meta中。可缺省，默认为 ‘*’, 即无权限限制
    permission: 'form',                       //路由需要的权限  
    role: 'admin'                             //路由需要的角色。当permission未设置，通过 role 检查权限
  },                     
  page: {                                     //路由的页面数据，会注入到路由元数据meta中
    title: '演示页',                          //页面标题
    breadcrumb: ['首页', '演示页']            //页面面包屑
  }             
}
*/


// 视图组件
const view = {
    tabs: () => import('@/layouts/tabs'),
    blank: () => import('@/layouts/BlankView'),
    page: () => import('@/layouts/PageView')
}


/* 路由注册 */
const routerMap_exception = {
    login: {
        authority: '*',
        path: '/login',
        component: () => import('@/pages/login')
    },
    root: {
        path: '/',
        name: '首页',
        redirect: '/login',
        component: view.tabs
    },
    demo:{
        name: '工作台',
        component: () => import('@/pages/demo/demo')
    },
    dashboard: {
        name: 'Dashboard',
        component: view.blank
    },
    workplace: {
        name: '工作台',
        component: () => import('@/pages/dashboard/workplace')
    },
    analysis: {
        name: '分析页',
        component: () => import('@/pages/dashboard/analysis')
    },
    form: {
        name: '表单页',
        icon: 'form',
        component: view.page
    },
    basicForm: {
        path: 'basic',
        name: '基础表单',
        component: () => import('@/pages/form/basic')
    },
    stepForm: {
        path: 'step',
        name: '分步表单',
        component: () => import('@/pages/form/step')
    },
    advanceForm: {
        path: 'advance',
        name: '高级表单',
        component: () => import('@/pages/form/advance')
    },
    list: {
        name: '列表页',
        icon: 'table',
        component: view.page
    },
    queryList: {
        path: 'query',
        name: '查询表格',
        component: () => import('@/pages/list/QueryList')
    },
    primaryList: {
        path: 'primary',
        name: '标准列表',
        component: () => import('@/pages/list/StandardList')
    },
    cardList: {
        path: 'card',
        name: '卡片列表',
        component: () => import('@/pages/list/CardList')
    },
    searchList: {
        path: 'search',
        name: '搜索列表',
        component: () => import('@/pages/list/search/SearchLayout')
    },
    article: {
        name: '文章',
        component: () => import('@/pages/list/search/ArticleList')
    },
    application: {
        name: '应用',
        component: () => import('@/pages/list/search/ApplicationList')
    },
    project: {
        name: '项目',
        component: () => import('@/pages/list/search/ProjectList')
    },
    details: {
        name: '详情页',
        icon: 'profile',
        component: view.blank
    },
    basicDetails: {
        path: 'basic',
        name: '基础详情页',
        component: () => import('@/pages/detail/BasicDetail')
    },
    advanceDetails: {
        path: 'advance',
        name: '高级详情页',
        component: () => import('@/pages/detail/AdvancedDetail')
    },
    result: {
        name: '结果页',
        icon: 'check-circle-o',
        component: view.page
    },
    success: {
        name: '成功',
        component: () => import('@/pages/result/Success')
    },
    error: {
        name: '失败',
        component: () => import('@/pages/result/Error')
    },
    exception: {
        name: '异常页',
        icon: 'warning',
        component: view.blank
    },
    exp403: {
        authority: '*',
        name: 'exp403',
        path: '403',
        component: () => import('@/pages/exception/403')
    },
    exp404: {
        name: 'exp404',
        path: '404',
        component: () => import('@/pages/exception/404')
    },
    exp500: {
        name: 'exp500',
        path: '500',
        component: () => import('@/pages/exception/500')
    },
    components: {
        name: '小组件',
        icon: 'appstore-o',
        component: view.page
    },
    taskCard: {
        name: '任务卡片',
        component: () => import('@/pages/components/TaskCard')
    },
    palette: {
        name: '颜色复选框',
        component: () => import('@/pages/components/Palette')
    },


    personalCenter: {
        path: 'personalCenter',
        name: 'personalCenter',
        component: () => import('@/pages/exception/personalCenter/personalCenter')
    },

    linkPage: {
        name: '其它系统',
        component: view.blank,
        meta: {
            icon: 'google-plus'
        }
    },
    antdv: {
        name: 'Ant Design Vue',
        path: 'antdv',
        meta: {
            icon: 'ant-design',
            link: 'https://www.antdv.com/docs/vue/introduce-cn/'
        }
    },
    document: {
        name: '使用文档',
        path: 'document',
        meta: {
            icon: 'chrome',
            link: 'https://iczer.gitee.io/vue-antd-admin-docs/'
        }
    },
    insightFlow: {
        name: 'InsightFlow',
        path: 'insightFlow',
        meta: {
            icon: 'chrome',
            link: 'https://seg-automotive.lightning.force.com/'
        }
    },
    wts: {
        name: 'SEG考勤管理系统',
        path: 'wts',
        meta: {
            icon: 'chrome',
            link: 'https://a6.coho.net.cn:91/Login/LoginOn'
        }
    },
    segLearning: {
        name: 'SEG Learning Management',
        path: 'segLearning',
        meta: {
            icon: 'chrome',
            link: 'https://seg.csod.com/client/seg/default.aspx'
        }
    }
}


/* 路由配置 不需要后端返回也能加载的路由*/
const routerConfig_exception = [
    'login',
    {
        router: 'exp404',
        path: '*',
        name: '404'
    },
    {
        router: 'exp403',
        path: '/403',
        name: '403'
    },
    {
        router: 'root',
        children: [
            'demo',
            {
                router: 'personalCenter',
                path: '/personalCenter',
                name: 'personalCenter',
                meta: {invisible: true}
            },
            {
                router: 'linkPage',
                meta: {invisible: false},
                children: ['insightFlow', 'wts', 'segLearning'],
            }
        ]
    }
]


export {
    routerMap_exception,
    routerConfig_exception
}