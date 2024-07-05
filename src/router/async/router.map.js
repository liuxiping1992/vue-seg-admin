import { routerMap_exception, routerConfig_exception } from './routerMap/exception.js'


// 路由组件注册
const routerMap = {
  ...routerMap_exception,

}


/* 路由配置 */
function getroutesConfig() {
  const router_default = routerConfig_exception;
  const root_children = [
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

