import { USER_SERVICE_URL } from '@/services/api'
import { request, METHOD, removeAuthorization } from '@/utils/request'



// 这里请求获取后端的路由配置
export async function getRoutesConfig() {
  return request(USER_SERVICE_URL + '/routes', METHOD.GET)
}

/**
 * 退出登录
 */
export function logout() {
  localStorage.removeItem(process.env.VUE_APP_USER_KEY)
  localStorage.removeItem(process.env.VUE_APP_SYSTEM_USER_KEY)
  localStorage.removeItem(process.env.VUE_APP_ROUTES_KEY)
  localStorage.removeItem(process.env.VUE_APP_PERMISSIONS_KEY)
  localStorage.removeItem(process.env.VUE_APP_ROLES_KEY)
  removeAuthorization()
}
export default {
  logout,
  getRoutesConfig
}
