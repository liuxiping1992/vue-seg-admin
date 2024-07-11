import { routerMap_exception, routerConfig_exception } from './routerMap/exception.js'
import { routerMap_userService, routerConfig_userService } from './routerMap/userService.js'


// 路由组件注册
const routerMap = {
  ...routerMap_exception,
  ...routerMap_userService,

}


/* 路由配置 */
function getroutesConfig() {
  const router_default = routerConfig_exception;
  const root_children = [
    ...routerConfig_userService,
  ]
  router_default.forEach(item => {
    if (item.router === "root") {
      item.children = [...item.children, ...root_children]
    }
  });
  return router_default
}
const routesConfig = getroutesConfig()

export {routerMap, routesConfig}

