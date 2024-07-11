import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 查询一个
 */
export async function findOne(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/findOne'
        , METHOD.GET
        , params
    )
}

/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/findList'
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
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/findPage'
        , METHOD.GET
        , params
    )
}

/**
 * 状态切换至等待叫料
 */
export async function changeStateTOWait(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/changeStateTOWait'
        , METHOD.POST
        , data
    )
}

/**
 * 状态切换至取消叫料
 */
export async function changeStateTOCancel(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/changeStateTOCancel'
        , METHOD.POST
        , data
    )
}

/**
 * 添加补偿看板需求
 */
export async function addCallKanban(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/addTypeIsManual'
        , METHOD.POST
        , data
    )
}

/**
 * 批量新增或者更新
 */
export async function saveOrUpdateList(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/saveOrUpdateList'
        , METHOD.POST
        , data
    )
}

/**
 * 根据ids，删除
 */
export async function deleteByID(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/deleteByID'
        , METHOD.POST
        , data
    )
}


/**
 * 运行SAP看板叫料ByIds
 */
export async function runSAPCallKanBanTop1(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/runSAPCallKanBanByIds'
        , METHOD.POST
        , data
    )
}

/**
 * Excel导入,mode:insert(新增),covering(覆盖)
 */
export async function importExcel(data,mode) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/importExcel/'+mode
        , METHOD.POST
        , data
    )
}

/**
 * 运行SAP看板叫料
 */
export async function runSAPCallKanBan(data) {
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanban/runSAPCallKanBan'
        , METHOD.GET
        , data
    )
}









