import Cookie from 'js-cookie'
import XEUtils from 'xe-utils'

/**
 *  响应完成时的拦截
 *    1.code 的定义在后端 com.seg.constants
 */
const respFulfilled = {
  /**
   * @param response 响应对象
   * @param options 应用配置 包含: {router, i18n, store, message}
   */
  onFulfilled(response, options) {
    const { message } = options

    // 理论上 有响应 状态都应该时200 这里不应该被执行
    const url = XEUtils.get(response, 'config.url');
    const status = XEUtils.get(response, 'status');
    status !== 200 ? message.error('Fulfilled-' + status + '-URL=>' + url) : null;
    // blob 不拦截
    const responseType = XEUtils.get(response, 'config.responseType');
    if(responseType === 'blob' ){
      return response;
    }

    // 后端返回的res.code拦截
    let res = XEUtils.get(response, 'data');
    let code = XEUtils.get(res, 'code');
    typeof (code) === 'string' ? res.code = parseInt(code) : res.code  // code 的数据类型是 string 转成 int

    switch (res.code) {
      case 0:   // 成功
        return res
      case 200: // 成功
        return res
      case 401: // 无此权限 -lxp-ps:暂时没有用
        message.error('无此权限')
        return res
      case 403: // 请求被拒绝 -lxp-ps:暂时没有用
        message.error('请求被拒绝')
        return res

      default:  // 其它code
        message.error('code-' + res.code + '-msg=>' + res.msg);
        return res
    }
  }
}

/**
 *  响应被拒绝时的拦截
 */
const respRejected = {
  onRejected(error, options) {
    const { message } = options;
    const { response, config } = error;
    const url = XEUtils.get(config, 'url');
    const status = XEUtils.get(response, 'status');

    switch (status) {
      case 200: // 理论上不可能出现
        message.error('Err-200-Msg-理论上不可能出现的东西出现了-URL=>' + url)
        break;
      case 401: // 无此权限 -lxp-ps:暂时没有用
        message.error('Err-401-Msg-无此权限-URL=>' + url)
        break;
      case 403: // 请求被拒绝 -lxp-ps:暂时没有用
        message.error('Err-403-Msg-请求被拒绝-URL=>' + url)
        break;
      case undefined:
        message.error('Err-TimeOut-Msg-请求无响应-URL=>' + url)
        break;
      default:  // 其它code
        message.error('Err-' + status + '-URL=>' + url)
        break;
    }
    return Promise.reject(error)
  }
}

// 401拦截
const resp401 = {
  /**
   * 响应数据之前做点什么
   * @param response 响应对象
   * @param options 应用配置 包含: {router, i18n, store, message}
   * @returns {*}
   */
  onFulfilled(response, options) {
    const {message} = options
    if (response.code === 401) {
      message.error('无此权限')
    }
    return response
  },
  /**
   * 响应出错时执行
   * @param error 错误对象
   * @param options 应用配置 包含: {router, i18n, store, message}
   * @returns {Promise<never>}
   */
  onRejected(error, options) {
    const {message} = options
    const {response} = error
    if (response.status === 401) {
      message.error('无此权限')
    }
    return Promise.reject(error)
  }
}

const resp403 = {
  onFulfilled(response, options) {
    const {message} = options
    if (response.code === 403) {
      message.error('请求被拒绝')
    }
    return response
  },
  onRejected(error, options) {
    const {message} = options
    const {response} = error
    if (response.status === 403) {
      message.error('请求被拒绝')
    }
    return Promise.reject(error)
  }
}

// 请求拦截
const reqCommon = {
  /**
   * 发送请求之前做些什么
   * @param config axios config
   * @param options 应用配置 包含: {router, i18n, store, message}
   * @returns {*}
   */
  onFulfilled(config, options) {
    const {message} = options
    const {url, xsrfCookieName} = config
    if (url.indexOf('login') === -1 && xsrfCookieName && !Cookie.get(xsrfCookieName)) {
      message.warning('认证 token 已过期，请重新登录')
    }
    return config
  },
  /**
   * 请求出错时做点什么
   * @param error 错误对象
   * @param options 应用配置 包含: {router, i18n, store, message}
   * @returns {Promise<never>}
   */
  onRejected(error, options) {
    const {message} = options
    message.error(error.message)
    return Promise.reject(error)
  }
}

export default {
  request: [reqCommon], // 请求拦截
  response: [resp401, resp403, respFulfilled, respRejected] // 响应拦截
}
