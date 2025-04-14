import { login } from '@/services/user'
import { removeAuthorization, setAuthorization, xsrfHeaderName } from '@/utils/request'

export default {
    namespaced: true,
    state: {
        user: undefined,
        systemUser: undefined,
        permissions: null,
        roles: null,
        routesConfig: null
    },
    getters: {
        user: state => {
            if (!state.user) {
                try {
                    const user = localStorage.getItem(process.env.VUE_APP_USER_KEY)
                    state.user = JSON.parse(user)
                } catch (e) {
                    console.error(e)
                }
            }
            return state.user
        },
        systemUser: state => {
            if (!state.systemUser) {
                try {
                    const systemUser = localStorage.getItem(process.env.VUE_APP_SYSTEM_USER_KEY)
                    state.systemUser = JSON.parse(systemUser)
                } catch (e) {
                    console.error(e)
                }
            }
            return state.systemUser
        },
        permissions: state => {
            if (!state.permissions) {
                try {
                    const permissions = localStorage.getItem(process.env.VUE_APP_PERMISSIONS_KEY)
                    state.permissions = JSON.parse(permissions)
                    state.permissions = state.permissions ? state.permissions : []
                } catch (e) {
                    console.error(e.message)
                }
            }
            return state.permissions
        },
        roles: state => {
            if (!state.roles) {
                try {
                    const roles = localStorage.getItem(process.env.VUE_APP_ROLES_KEY)
                    state.roles = JSON.parse(roles)
                    state.roles = state.roles ? state.roles : []
                } catch (e) {
                    console.error(e.message)
                }
            }
            return state.roles
        },
        routesConfig: state => {
            if (!state.routesConfig) {
                try {
                    const routesConfig = localStorage.getItem(process.env.VUE_APP_ROUTES_KEY)
                    state.routesConfig = JSON.parse(routesConfig)
                    state.routesConfig = state.routesConfig ? state.routesConfig : []
                } catch (e) {
                    console.error(e.message)
                }
            }
            return state.routesConfig
        }
    },
    mutations: {
        setUser(state, user) {
            state.user = user
            localStorage.setItem(process.env.VUE_APP_USER_KEY, JSON.stringify(user))
        },
        setSystemUser(state, systemUser) {
            state.systemUser = systemUser
            localStorage.setItem(process.env.VUE_APP_SYSTEM_USER_KEY, JSON.stringify(systemUser))
        },
        setPermissions(state, permissions) {
            state.permissions = permissions
            localStorage.setItem(process.env.VUE_APP_PERMISSIONS_KEY, JSON.stringify(permissions))
        },
        setRoles(state, roles) {
            state.roles = roles
            localStorage.setItem(process.env.VUE_APP_ROLES_KEY, JSON.stringify(roles))
        },
        setRoutesConfig(state, routesConfig) {
            state.routesConfig = routesConfig
            localStorage.setItem(process.env.VUE_APP_ROUTES_KEY, JSON.stringify(routesConfig))
        }
    },
    actions: {
        async login({ commit }, loginData) {
            try {
                const { username, password } = loginData
                // 这里应该调用你的登录 API
                const response = await login(username, password)
                if (response.code == '200') {

                    const { user, systemUser, permissions, roles } = response.data

                    let authData = { token: response.data.token, expireAt: new Date(response.data.expireAt) }
                    setAuthorization(authData)

                    commit('setUser', user)
                    commit('setSystemUser', systemUser)
                    commit('setPermissions', permissions)
                    commit('setRoles', roles)


                    const token = response.data.token
                    localStorage.setItem(xsrfHeaderName, token)

                    // 设置用户信息
                    commit('setUser', response.data)

                    return response.data
                } else {
                    throw new Error(response.msg || '登录失败')
                }
            } catch (error) {
                console.error('登录失败:', error)
                throw error
            }
        },

        logout({ commit, dispatch }) {
            // 清除用户信息
            commit('setUser', null)
            commit('setSystemUser', null)
            commit('setPermissions', null)
            commit('setRoles', null)
            commit('setRoutesConfig', null)
            localStorage.removeItem(xsrfHeaderName)
            removeAuthorization()

            // 清除proposal/user模块中的用户信息
            dispatch('proposal/user/clearCurrentUser', null, { root: true })
        }
    }
}