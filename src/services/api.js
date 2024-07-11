//跨域代理前缀
// const API_PROXY_PREFIX='/api'
// const BASE_URL = process.env.NODE_ENV === 'production' ? process.env.VUE_APP_API_BASE_URL : API_PROXY_PREFIX
const DEBUG_XXX_SERVICE_URL = process.env.VUE_APP_XXX_SERVICE_URL;
const GATEWAY_URL = process.env.VUE_APP_GATEWAY_URL;
//const DEBUG_LDAP_WTS_SERVICE_URL = process.env.VUE_APP_LDAP_WTS_SERVICE_URL;
//const DEBUG_USER_SERVICE_URL = process.env.VUE_APP_USER_SERVICE_URL;


module.exports = {
  XXXService_URL: `${DEBUG_XXX_SERVICE_URL}`,
  LDAP_WTS_SERVICE_URL: `${GATEWAY_URL}`,
  USER_SERVICE_URL: `${GATEWAY_URL}`
}
