import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/findList'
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
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 批量新增或者更新
 */
export async function saveOrUpdateList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/saveOrUpdateList'
        , METHOD.POST
        , data
    )
}

/**
 * 根据ids，删除
 */
export async function deleteByID(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/deleteByID'
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importExcel(data,mode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/importExcel/'+mode
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importBOM(data,id) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/importBOM/'+id
        , METHOD.POST
        , data
    )
}



/**
 * 通过BOM_TRANSFER获得Excel
 */
export async function exportExcelByBOMTRANSFER_v1(plant,material) {
    const params = {'plant':plant, 'material':material};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/exportExcelByBOMTRANSFER_v1'
        , METHOD.GET
        , params
        ,{responseType: 'blob'}
    )
}
/**
 * 通过CS12的BAPI获得Excel
 */
export async function exportExcelByCS12_v1(plant,material) {
    const params = {'plant':plant, 'material':material};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/exportExcelByCS12_v1'
        , METHOD.GET
        , params
        ,{responseType: 'blob'}
    )
}
/**
 * 通过CS12的BAPI获得Excel
 */
export async function exportExcelByCS12_v2(plant,material) {
    const params = {'plant':plant, 'material':material};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/pvbMaterial/exportExcelByCS12_v2'
        , METHOD.GET
        , params
        ,{responseType: 'blob'}
    )
}









