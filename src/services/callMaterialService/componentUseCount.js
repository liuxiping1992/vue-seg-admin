import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/findList'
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
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 批量新增或者更新
 */
export async function saveOrUpdateList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/saveOrUpdateList'
        , METHOD.POST
        , data
    )
}

/**
 * 根据ids，删除
 */
export async function deleteByID(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/deleteByID'
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importExcel(data,mode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/importExcel/'+mode
        , METHOD.POST
        , data
    )
}

/**
 * 计算原材料消耗计数
 */
export async function calculateComponentUsage() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/calculateComponentUsage'
        , METHOD.GET
    )
}


export async function updateSapRemainCountList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/updateSapRemainCountList'
        , METHOD.GET
        , data
    )
}


/**
 * 批量更新看板剩余数量
 */
export async function updateRemainCountList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/componentUseCount/updateRemainCountList'
        , METHOD.POST
        , data
    )
}









