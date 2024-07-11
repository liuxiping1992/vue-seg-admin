import { USER_SERVICE_URL } from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 加载所有的 SystemRole
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function findAll() {
  return request(USER_SERVICE_URL + '/userService/systemRole/findAll'
    , METHOD.GET
  )
}


/**
 * 分页加载 SystemRole
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function findPage(tablePage) {
  const pageNum = {'pageNum': tablePage.currentPage};
  const pageSize = {'pageSize': tablePage.pageSize};
  const params = {...pageNum, ...pageSize, ...tablePage.params};
  return request(USER_SERVICE_URL + '/userService/systemRole/findPage'
    , METHOD.GET
    , params
  )
}


/**
 * 状态是正常的分页加载 SystemRole
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function findPageStatusIsNormal(tablePage, params) {
  return request(USER_SERVICE_URL + '/userService/systemRole/findPageStatusIsNormal'
      , METHOD.GET
      , {
        ...{
          'pageNum': tablePage.currentPage,
          'pageSize': tablePage.pageSize,
        },
        ...params
      }
  )
}


/**
 * 新增或者更新多个SystemRole
 * @param systemRoles 修改的许可权限清单
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function saves(systemRoles) {
  return request(USER_SERVICE_URL + '/userService/systemRole/saves'
      , METHOD.POST
      , systemRoles
  )
}


/**
 * 根据用户id 获得角色清单
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function getUserRoleByUserId(userId) {
  return request(USER_SERVICE_URL + '/userService/systemRole/getUserRoleByUserId/' + userId
      , METHOD.GET
  )
}

/**
 * 绑定权限和许可的关系
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function setRolePermission(roleID, permissionIds) {
  return request(USER_SERVICE_URL + '/userService/systemRole/setRolePermission/' + roleID
      , METHOD.POST
      , permissionIds
  )
}

/**
 * 绑定用户和角色的关系
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function setUserRole(userId, roleIds) {
  return request(USER_SERVICE_URL + '/userService/systemRole/setUserRole/' + userId
      , METHOD.POST
      , roleIds
  )
}

























