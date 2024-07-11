

/** from 表单的默认数据 **/
export const defaultDataForm = {
    id: undefined,
    roleName: undefined,
    descriptionZh: undefined,
    descriptionEn: undefined,
    status: 0,
}


/** from 表单的验证规则 **/
export const rulesValidate = {
    roleName: [{ validator: validatePass_roleName, trigger: 'change' }],
    descriptionZh: [{ validator: validatePass_descriptionZh, trigger: 'change' }],
    descriptionEn: [{ validator: validatePass_descriptionEn, trigger: 'change' }],
    status: [{ validator: validatePass_status, trigger: 'change' }],
}



/** from 的验证规则 **/
function validatePass_roleName(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the Role Name'));
    } else {
        callback();
    }
}
/** from 的验证规则 **/
function validatePass_descriptionZh(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the Chinese Description'));
    } else {
        callback();
    }

}
/** from 的验证规则 **/
function validatePass_descriptionEn(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the English Description'));
    } else {
        callback();
    }
}
/** from 的验证规则 **/
function validatePass_status(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the status'));
    } else {
        callback();
    }
}