

/** from 表单的默认数据 **/
export const defaultDataForm = {
    id: undefined,
    parentId: '0',
    type: 0,
    router: undefined,
    name: undefined,
    path: undefined,
    icon: undefined,
    permission: undefined,
    invisible: false,
    sort: 10,
    remark: undefined,
    createTime: undefined,
    updateTime: undefined,
    children: [],
    authority: [],
}


/** 定义一个默认权限的结构 配合后端数据结构
 * 操作:
 *      id: undefined,
 *      parentId: undefined,        // 页面的id
 *      type: 1,                    // 类型 0页面 1权限
 *      router: undefined,          // 权限
 *      name: undefined,            // 权限中文解释
 *      sort: 0,                    // 排序
 * */
export const defaultAuthority = {
    id: undefined,
    parentId: undefined,
    type: 1,
    router: undefined,
    name: undefined,
    path: undefined,
    icon: undefined,
    permission: undefined,
    invisible: 0,
    sort: 0,
    remark: undefined,
    createTime: undefined,
    updateTime: undefined,

}


/** from 表单的验证规则 **/
export const rulesValidate = {
    roleName: [{ validator: validatePass_roleName, trigger: 'change' }],
}



/** from 的验证规则 **/
function validatePass_roleName(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the Role Name'));
    } else {
        callback();
    }
}