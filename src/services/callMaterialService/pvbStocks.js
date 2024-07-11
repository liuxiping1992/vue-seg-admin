import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/findList'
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
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 批量新增或者更新
 */
export async function saveOrUpdateList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/saveOrUpdateList'
        , METHOD.POST
        , data
    )
}

/**
 * 根据PVB代码和零件号码删除
 */
export async function deleteByPvbCodeAndComponent(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/deleteByPvbCodeAndComponent'
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importExcel(data,mode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/importExcel/'+mode
        , METHOD.POST
        , data
    )
}

/**
 * 重新获取PVB库存数据，并更新到DB中
 */
export async function regainDB() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbStocks/regainDB'
        , METHOD.GET
    )
}









