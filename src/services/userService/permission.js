import { USER_SERVICE_URL } from '@/services/api'
import { request, METHOD } from '@/utils/request'


/**
 * 获得所有带权限子集的菜单路由
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function findAllMenuRouting() {
  return request(USER_SERVICE_URL + '/userService/permission/findAllMenuRouting'
      , METHOD.GET
  )
}

/**
 * 新增或者更新一个 带权限子集的菜单路由
 * @param permission 一个带权限子集的菜单路由
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function saveMenuRouting(permission) {
  return request(USER_SERVICE_URL + '/userService/permission/saveMenuRouting'
      , METHOD.POST
      , permission
  )

}


/**
 * 根据roleID获得 permission
 * @returns {Promise<AxiosResponse<T>>}
 */
export async function getPermissionByRoleId(roleID) {
  return request(USER_SERVICE_URL + '/userService/permission/getPermissionByRoleId/' + roleID
      , METHOD.GET
  )
}
























