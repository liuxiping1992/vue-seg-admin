import {CALL_MATERIAL_SERVICE_URL} from '@/services/api'
import { request, METHOD } from '@/utils/request'



/**
 * 查询清单
 */
export async function findList(searchDTO) {
    const params = {...searchDTO};
    return request(CALL_MATERIAL_SERVICE_URL + '/callMaterial/callKanbanLog/findList'
        , METHOD.GET
        , params
    )
}










