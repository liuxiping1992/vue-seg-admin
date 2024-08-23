// 视图组件
const view = {
    tabs: () => import('@/layouts/tabs'),
    blank: () => import('@/layouts/BlankView'),
    page: () => import('@/layouts/PageView')
}



/* 路由注册 */
const routerMap_callMaterialService = {
    callMaterialService: {
        name: '自动叫料服务',
        icon: 'qrcode',
        component: view.blank
    },
    callMaterial_callMaterialServiceMenu: {
        path: 'callMaterialServiceMenu',
        name: '自动叫料服务菜单',
        component: () => import('@/pages/callMaterialService/callMaterialServiceMenu/callMaterialServiceMenu.vue')
    },

    callMaterial_materialUser: {
        path: 'materialUser',
        name: '用户数据管理',
        component: () => import('@/pages/callMaterialService/materialUser/materialUser.vue')
    },

    callMaterial_relPvbUser: {
        path: 'relPvbUser',
        name: 'PVB分组表',
        component: () => import('@/pages/callMaterialService/relPvbUser/relPvbUser.vue')
    },

    callMaterial_startProduction: {
        path: 'startProduction',
        name: '开始生产',
        component: () => import('@/pages/callMaterialService/startProduction/startProduction.vue')
    },
    callMaterial_lineMaterialStatus: {
        path: 'lineMaterialStatus',
        name: '产线总成生产状态',
        component: () => import('@/pages/callMaterialService/lineMaterialStatus/lineMaterialStatus.vue')
    },
    callMaterial_controlBoard: {
        path: 'controlBoard',
        name: '控制台',
        component: () => import('@/pages/callMaterialService/controlBoard/controlBoard.vue')
    },

    callMaterial_pvbMaterial: {
        path: 'pvbMaterial',
        name: ' PVB中的总成号',
        component: () => import('@/pages/callMaterialService/pvbMaterial/pvbMaterial.vue')
    },
    callMaterial_availabilityStaticMaterial: {
        path: 'availabilityStaticMaterial',
        name: '静态物料有效性管理',
        component: () => import('@/pages/callMaterialService/availabilityStaticMaterial/availabilityStaticMaterial.vue')
    },
    callMaterial_productionBOMCallMaterial: {
        path: 'productionBOMCallMaterial',
        name: '生产BOM叫料管理',
        component: () => import('@/pages/callMaterialService/productionBOMCallMaterial/productionBOMCallMaterial.vue')
    },
    callMaterial_componentUseCount: {
        path: 'componentUseCount',
        name: ' 原材料消耗计数',
        component: () => import('@/pages/callMaterialService/componentUseCount/componentUseCount')
    },


    callMaterial_analysis: {
        path: 'analysis',
        name: '驾驶舱',
        component: () => import('@/pages/callMaterialService/analysis/analysis')
    },
    callMaterial_operationLog: {
        path: 'operationLog',
        name: '操作日志',
        component: () => import('@/pages/callMaterialService/operationLog/operationLog.vue')
    },

    callMaterial_bomOutData: {
        path: 'bomOutData',
        name: '生产BOM',
        component: () => import('@/pages/callMaterialService/baseTable/bomOutData/bomOutData.vue')
    },
    callMaterial_filterBomData: {
        path: 'filterBomData',
        name: '过滤掉的物料',
        component: () => import('@/pages/callMaterialService/baseTable/filterBomData/filterBomData.vue')
    },
    callMaterial_basePvbInfo: {
        path: 'basePvbInfo',
        name: ' PVB基础信息',
        component: () => import('@/pages/callMaterialService/baseTable/basePvbInfo/basePvbInfo.vue')
    },
    callMaterial_pvbStocks: {
        path: 'pvbStocks',
        name: ' PVB库存信息',
        component: () => import('@/pages/callMaterialService/baseTable/pvbStocks/pvbStocks.vue')
    },
    callMaterial_baseKanbanInfo: {
        path: 'baseKanbanInfo',
        name: ' 看板基础信息',
        component: () => import('@/pages/callMaterialService/baseTable/baseKanbanInfo/baseKanbanInfo')
    },
    callMaterial_productionMaterialNeed: {
        path: 'productionMaterialNeed',
        name: ' 产品总成需求表',
        component: () => import('@/pages/callMaterialService/baseTable/productionMaterialNeed/productionMaterialNeed')
    },
    callMaterial_callKanban: {
        path: 'callKanban',
        name: ' 看板叫料',
        component: () => import('@/pages/callMaterialService/baseTable/callKanban/callKanban')
    },




}

/* 路由配置 不需要后端返回也能加载的路由*/
const routerConfig_callMaterialService = [
    {
        router: 'callMaterialService',
        name: '自动叫料服务',
        path: 'callMaterialService',
        authority: null,
        meta: {
            invisible: false
        },
        children: [
            {
                router: 'callMaterial_callMaterialServiceMenu',
                name: '自动叫料服务菜单',
                meta: {invisible: true},
            },

            /****** 用户管理 ******/
            {
                router: 'callMaterial_materialUser',
                name: '用户数据管理',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_relPvbUser',
                name: 'PVB分组管理',
                meta: {invisible: true},
            },
            /****** 生产管理 ******/
            {
                router: 'callMaterial_lineMaterialStatus',
                name: '产线总成生产状态',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_startProduction',
                name: '开始生产',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_controlBoard',
                name: '控制台',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_analysis',
                name: '驾驶舱',
                meta: {invisible: true},
            },

            /****** 静态物料管理 ******/
            {
                router: 'callMaterial_pvbMaterial',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_availabilityStaticMaterial',
                name: '静态物料有效性管理',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_productionBOMCallMaterial',
                name: '静态物料有效性管理',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_componentUseCount',
                meta: {invisible: true},
            },

            /****** 操作日志 ******/
            {
                router: 'callMaterial_operationLog',
                name: '操作日志',
                meta: {invisible: true},
            },

            /****** 基础表格 ******/
            {
                router: 'callMaterial_bomOutData',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_filterBomData',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_basePvbInfo',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_pvbStocks',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_baseKanbanInfo',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_productionMaterialNeed',
                meta: {invisible: true},
            },
            {
                router: 'callMaterial_callKanban',
                meta: {invisible: true},
            },
        ]
    }
]



export {
    routerMap_callMaterialService,
    routerConfig_callMaterialService
}