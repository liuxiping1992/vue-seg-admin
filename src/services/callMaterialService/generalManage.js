import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'



/**
 * 获得所有产线和总成的ValueLable
 */
export async function getLineCodeMaterialLableVO() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/getLineCodeMaterialLableVO'
        , METHOD.GET
    )
}

/**
 * 从Redis获得所有产线和总成的ValueLable
 */
export async function getLineCodeMaterialLableVOByRedis() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/getLineCodeMaterialLableVOByRedis'
        , METHOD.GET
    )
}

/**
 * 查询生产BOM叫料清单
 */
export async function findProductionBOMCallMaterialList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/findProductionBOMCallMaterialList'
        , METHOD.GET
        , params
    )
}

/**
 * 查询生产BOM叫料分页
 */
export async function findProductionBOMCallMaterialPage(tablePage) {
    const pageNum = {'pageNum': tablePage.currentPage};
    const pageSize = {'pageSize': tablePage.pageSize};
    const params = {...pageNum, ...pageSize, ...tablePage.params};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/findProductionBOMCallMaterialPage'
        , METHOD.GET
        , params
    )
}

/**
 * 查询静态物料有效性清单
 */
export async function findAvailabilityStaticMaterialList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/findAvailabilityStaticMaterialList'
        , METHOD.GET
        , params
    )
}

/**
 * 查询静态物料有效性分页
 */
export async function findAvailabilityStaticMaterialPage(tablePage) {
    const pageNum = {'pageNum': tablePage.currentPage};
    const pageSize = {'pageSize': tablePage.pageSize};
    const params = {...pageNum, ...pageSize, ...tablePage.params};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/findAvailabilityStaticMaterialPage'
        , METHOD.GET
        , params
    )
}

/**
 * 获得控制台数据
 */
export async function getControlBoardData(lineCode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/getControlBoardData/'+lineCode
        , METHOD.GET
    )
}


/**
 * 大屏展示 驾驶舱
 */
export async function getCallMaterAnalysis() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/getCallMaterAnalysis/'
        , METHOD.GET
    )
}

/**
 * 停止生产流程
 */
export async function stopProduction(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/stopProduction'
        , METHOD.POST
        , data
    )
}

/**
 * 开始换型生产
 */
export async function changeProduction(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/changeProduction'
        , METHOD.POST
        , data
    )
}

/**
 * 计算在指定产线的产量
 */
export async function calculateLineCodeQuantity(lineCode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/generalManage/calculateLineCodeQuantity/'+lineCode
        , METHOD.GET
    )
}










