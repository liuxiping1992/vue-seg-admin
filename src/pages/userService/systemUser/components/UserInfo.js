
import XEUtils from "xe-utils";

/** from 表单的默认数据 **/
export const defaultDataForm = {
    id: undefined,
    userName: undefined,
    userId: undefined,
    userFullName: undefined,
    password: undefined,
    email: undefined,
    phoneNumber: undefined,
    address: undefined,
    type: "default",
    status: 0,
    createTime: undefined,
    updateTime: undefined,
}


/** from 表单的验证规则 **/
export const rulesValidate = {
    userName: [{ validator: validatePass_userName, trigger: 'change' }],
    userId: [{ validator: validatePass_userId, trigger: 'change' }],
    userFullName: [{ validator: validatePass_userFullName, trigger: 'change' }],
    password: [{ validator: validatePass_password, trigger: 'change' }],
    email: [{ validator: validatePass_email, trigger: 'change' }],
    status: [{ validator: validatePass_status, trigger: 'change' }],
    type: [{ validator: validatePass_type, trigger: 'change' }],
}



/** from 的验证规则 **/
function validatePass_userName(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the userName'));
    } else {
        callback();
    }
}
/** from 的验证规则 **/
function validatePass_userId(rule, value, callback) {

    const numValue = XEUtils.toNumber(value);
    if( numValue > 10000000 && numValue < 99999999 ){
        callback();
    }else{
        callback(new Error('Please input Number Is 10000000 To 99999999'));
    }

}
/** from 的验证规则 **/
function validatePass_userFullName(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the userFullName'));
    } else {
        callback();
    }
}
/** from 的验证规则 **/
function validatePass_password(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the password'));
    } else {
        callback();
    }
}
/** from 的验证规则 **/
function validatePass_email(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the seg email address'));
    } else {
        if(value.match(/^[a-zA-Z0-9.-]+@seg-automotive\.com$/i)){
            callback();
        }else{
            callback(new Error('Please input the seg email address'));
        }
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
/** from 的验证规则 **/
function validatePass_type(rule, value, callback) {
    if (value === '' || value === undefined) {
        callback(new Error('Please input the type'));
    } else {
        callback();
    }
}


