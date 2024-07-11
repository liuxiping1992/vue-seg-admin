import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/bomOutData/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/bomOutData/findList'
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
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/bomOutData/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 批量新增
 */
export async function saveList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/bomOutData/saveList'
        , METHOD.POST
        , data
    )
}

/**
 * 重新获取BOM数据
 */
export async function regainDB() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/bomOutData/regainDB'
        , METHOD.GET
    )
}










