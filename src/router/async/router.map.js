import { routerMap_exception, routerConfig_exception } from './routerMap/exception.js'
import { routerMap_userService, routerConfig_userService } from './routerMap/userService.js'
import { routerMap_callMaterialService, routerConfig_callMaterialService } from './routerMap/callMaterialService.js'


// 路由组件注册
const routerMap = {
  ...routerMap_exception,
  ...routerMap_userService,
  ...routerMap_callMaterialService,

}


/* 路由配置 */
function getroutesConfig() {
  const router_default = routerConfig_exception;
  const root_children = [
    ...routerConfig_userService,
    ...routerConfig_callMaterialService,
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

