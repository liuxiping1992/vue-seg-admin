import { USER_SERVICE_URL,LDAP_WTS_SERVICE_URL } from '@/services/api'
import {request, METHOD, removeAuthorization} from '@/utils/request'




/**
 * 登录服务
 * @param name 账户名
 * @param password 账户密码
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function login(name, password) {
  return request(LDAP_WTS_SERVICE_URL + '/ntwtsService/integration/login', METHOD.POST, {
    userName: name,
    password: password
  })
}


/**
 * 退出登录
 */
export function logout() {
  return request(USER_SERVICE_URL + '/userService/systemUser/logout', METHOD.GET)
    .then((res) => {
      if (res.code === 200) {
        localStorage.removeItem(process.env.VUE_APP_USER_KEY)
        localStorage.removeItem(process.env.VUE_APP_SYSTEM_USER_KEY)
        localStorage.removeItem(process.env.VUE_APP_ROUTES_KEY)
        localStorage.removeItem(process.env.VUE_APP_PERMISSIONS_KEY)
        localStorage.removeItem(process.env.VUE_APP_ROLES_KEY)
        removeAuthorization();
      }
    })
    .catch((reason) => {
      localStorage.removeItem(process.env.VUE_APP_USER_KEY)
      localStorage.removeItem(process.env.VUE_APP_SYSTEM_USER_KEY)
      localStorage.removeItem(process.env.VUE_APP_ROUTES_KEY)
      localStorage.removeItem(process.env.VUE_APP_PERMISSIONS_KEY)
      localStorage.removeItem(process.env.VUE_APP_ROLES_KEY)
      removeAuthorization();
      console.log(reason);
    });
}

/**
 * 获得当前登入用户
 */
export function getCurrentUser(){
  return request(USER_SERVICE_URL + '/userService/systemUser/getCurrentUser'
      , METHOD.GET
  )
}

/**
 * 获得当前登入用户
 */
export function getPersonalCenter(){
  return request(USER_SERVICE_URL + '/userService/systemUser/getPersonalCenter'
      , METHOD.GET
  )
}

export function accountLinkNTandWTS(params){
  return request(USER_SERVICE_URL + '/userService/systemUser/accountLinkNTandWTS'
      , METHOD.POST
      ,params
  )
}

export function password(params){
  return request(USER_SERVICE_URL + '/userService/systemUser/password'
      , METHOD.POST
      ,params
  )
}

export function querySearch(params){
  return request(USER_SERVICE_URL + '/userService/systemUser/querySearch'
      , METHOD.GET
      ,params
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
  return request(USER_SERVICE_URL + '/userService/systemUser/findPage'
      , METHOD.GET
      , params
  )
}



/**
 * 新增或者更新多个SystemUser
 * @param systemUsers 修改的许可权限清单
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function saves(systemUsers) {
  return request(USER_SERVICE_URL + '/userService/systemUser/saves'
      , METHOD.POST
      , systemUsers
  )
}

/**
 * 新增或者更新多个SystemUser
 * @param systemUsers 修改的许可权限清单
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function forceChangePassword(id,newPassword) {
  return request(USER_SERVICE_URL + '/userService/systemUser/forceChangePassword'
      , METHOD.GET
      , {id:id, password:newPassword}
  )
}




















/**
 * 通过id 删除很多条SystemUser
 * @param ids List<String> ids
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function deleteByIds(ids) {
  return request(USER_SERVICE_URL + '/userService/systemUser/delete/batch'
      , METHOD.POST
      , ids
  )
}

/**
 * 通过id 删除一条SystemUser
 * @param id
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function deleteById(id) {
  return request(USER_SERVICE_URL + '/userService/systemUser/delete/' + id
      , METHOD.DELETE
  )
}










/**
* 加载所有的 SystemUser
* @returns {Promise<AxiosResponse<T>>}
*/
export async function findAll() {
  return request(USER_SERVICE_URL + '/userService/systemUser/findAll'
    , METHOD.GET
  )
}




