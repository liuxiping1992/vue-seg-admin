import {routerMap, routesConfig} from './router.map'
import {parseRoutes} from '@/utils/routerUtil'



const options = {
  routes: parseRoutes(routesConfig, routerMap)
}

export default options
