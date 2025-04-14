// vue-seg-admin/src/utils/device.js
export const deviceType = {
    isMobile() {
        // 1. 检查当前路径是否是移动端路径
        const isMobilePath = window.location.pathname.startsWith('/mobile');

        // 2. 检查设备类型
        const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
            window.innerWidth <= 768;

        // 3. 如果是移动端路径或者是移动设备，都返回 true
        return isMobilePath || isMobileDevice;
    },

    isPC() {
        return !this.isMobile();
    }
};