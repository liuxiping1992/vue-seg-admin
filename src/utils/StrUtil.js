import XEUtils from "xe-utils";


const StrUtil = {
    isBlank(obj, property) {
        if(property===null || property===undefined){
            if (XEUtils.isString(obj)) {
                if (obj.length > 0) {
                    return false;
                }
            }
        }else{
            if (XEUtils.has(obj, property)) {
                const p = XEUtils.get(obj, property)
                if (XEUtils.isString(p)) {
                    if (p.length > 0) {
                        return false;
                    }
                }
            }
        }
        return true;
    },

};


export default StrUtil