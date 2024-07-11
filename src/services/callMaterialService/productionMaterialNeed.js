import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/findList'
        , METHOD.GET
        , params
    )
}

/**
 * 查询分页
 */
export async function findPage(tablePage) {
    const pageNum = {'pageNum': tablePage.currentPage};
    const pageSize = {'pageSize': tablePage.pageSize};
    const params = {...pageNum, ...pageSize, ...tablePage.params};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 添加补偿总成需求
 */
export async function addProductionMaterialNeed(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/addTypeIsManual'
        , METHOD.POST
        , data
    )
}

/**
 * 批量新增或者更新
 */
export async function saveOrUpdateList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/saveOrUpdateList'
        , METHOD.POST
        , data
    )
}

/**
 * 根据ids，删除
 */
export async function deleteByID(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/deleteByID'
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importExcel(data,mode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/productionMaterialNeed/importExcel/'+mode
        , METHOD.POST
        , data
    )
}









