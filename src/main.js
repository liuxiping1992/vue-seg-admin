import Vue from 'vue'
import App from './App.vue'
import {initRouter} from './router'
import './theme/index.less'
import Antd from 'ant-design-vue'
import Viser from 'viser-vue'
// import '@/mock'  //mock 会污染blob方式的文件下载
import store from './store'
import 'animate.css/source/animate.css'
import Plugins from '@/plugins'
import {initI18n} from '@/utils/i18n'
import bootstrap from '@/bootstrap'
import 'moment/locale/zh-cn'

const router = initRouter(store.state.setting.asyncRoutes)
const i18n = initI18n('CN', 'US')

Vue.use(Antd)
Vue.config.productionTip = false
Vue.use(Viser)
Vue.use(Plugins)

/* 注册 element-ui 包 并国际化*/
import ElementUI from 'element-ui';				      // 引入	Element包
import 'element-ui/lib/theme-chalk/index.css';	      // 引入	Element组件的样式
Vue.use(ElementUI, {
  size: "mini" ,
  i18n: (key, value) => i18n.t(key, value)
})


/* 注册 vxe-table 包 并国际化*/
import VXETable from 'vxe-table'                // 引入	VXETable包
import 'vxe-table/lib/style.css'                // 引入	VXETable组件的样式
import VXETablePluginElement from 'vxe-table-plugin-element'
import 'vxe-table-plugin-element/dist/style.css'
VXETable.setup({
  i18n: (key, args) => i18n.t(key, args)
})
VXETable.use(VXETablePluginElement)
Vue.use(VXETable)


/* 注册 大屏展示  并国际化 http://datav.jiaminghi.com/guide/#%E5%AE%89%E8%A3%85*/
import dataV from '@jiaminghi/data-view'
Vue.use(dataV)


/* 注册 3D轮播插件 Carousel3d */
import Carousel3d from 'vue-carousel-3d';
Vue.use(Carousel3d);


bootstrap({router, store, i18n, message: Vue.prototype.$message})

new Vue({
  router,
  store,
  i18n,
  render: h => h(App),
}).$mount('#app')
