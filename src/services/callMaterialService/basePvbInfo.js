import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/findList'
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
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 批量新增或者更新
 */
export async function saveOrUpdateList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/saveOrUpdateList'
        , METHOD.POST
        , data
    )
}

/**
 * 根据PVB代码删除
 */
export async function deleteByPvbCode(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/deleteByPvbCode'
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importExcel(data,mode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/importExcel/'+mode
        , METHOD.POST
        , data
    )
}


/**
 * 获得PVB信息的ValueLablel
 */
export async function getLineCodeLablelVO() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/getLineCodeLablelVO'
        , METHOD.GET
    )
}


/**
 * 获得PVB信息的ValueLablel
 */
export async function getLineCodeLablelVOByLoginUserId() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/getLineCodeLablelVOByLoginUserId'
        , METHOD.GET
    )
}


/**
 * 获得PvbCode的ValueLablel
 */
export async function getPvbCodeLablelVO() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/getPvbCodeLablelVO'
        , METHOD.GET
    )
}


/**
 * 获得产线和总成的ValueLablel
 */
export async function getLineCodeMaterialLableVO() {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/getLineCodeMaterialLableVO'
        , METHOD.GET
    )
}


/**
 * ByLineCode获得产线和总成的ValueLablel
 */
export async function getLineCodeMaterialLableVOByLineCode(lineCode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/basePvbInfo/getLineCodeMaterialLableVOByLineCode/'+lineCode
        , METHOD.GET
    )
}





