import {METHOD, request} from "@/utils/request";
import {LDAP_WTS_SERVICE_URL} from "@/services/api";



/**
 * 链接劳勤 用户信息复制到本系统内
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function linkWTSRefreshAllInfo() {
    return request(LDAP_WTS_SERVICE_URL + '/ntwtsService/wts/linkWTSRefreshAllInfo'
        , METHOD.GET
    )
}

/**
 * 先拉取,再整合本地LDAP用户和劳勤用户,再更新到SysUser
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function pullAndIntegrationAndUpData() {
    return request(LDAP_WTS_SERVICE_URL + '/ntwtsService/integration/pullAndIntegrationAndUpData'
        , METHOD.GET
    )
}




/**
 * 分页加载 SystemUser
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function findPage(tablePage) {
    const pageNum = {'pageNum': tablePage.currentPage};
    const pageSize = {'pageSize': tablePage.pageSize};
    const params = {...pageNum, ...pageSize, ...tablePage.params};
    return request(LDAP_WTS_SERVICE_URL + '/ntwtsService/wts/findPage'
        , METHOD.GET
        , params
    )
}




export function querySearch(params){
    return request(LDAP_WTS_SERVICE_URL + '/ntwtsService/wts/querySearch'
        , METHOD.GET
        ,params
    )
}