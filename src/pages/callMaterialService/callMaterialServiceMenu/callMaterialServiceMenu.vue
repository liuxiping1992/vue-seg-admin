<template>
  <div>
    <!-- 页面标题区域 -->
    <div class="page-title-section">
      <div class="page-title-container">
        <!-- 返回按钮 -->
        <a-button 
          type="primary" 
          icon="double-left" 
          @click="goBackToProductionMenu"
          class="back-button"
        >
          {{ $t("common.backToProductionMenu") }}
        </a-button>
        
        <!-- 页面标题 -->
        <div class="page-title-content">
          <h1 class="page-main-title">{{ $t('pageTitle') }}</h1>
          <p class="page-subtitle">{{ $t('pageSubtitle') }}</p>
        </div>
      </div>
    </div>

    <!-- 静态物料自动叫料服务模块主页面 -->
    <a-row :gutter="[30, 30]" type="flex">
      <a-col 
        v-for="systemModule in systemModules" 
        :key="systemModule.moduleKey"
        :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24"
      >
        <div class="system-card" :class="getSystemClassName(systemModule.moduleKey)">
          <div class="system-header">
            <div class="system-icon">
              <a-icon :type="systemModule.icon" />
            </div>
            <div class="system-info">
              <h3 class="system-title">{{ $t(systemModule.i18nTitle) }}</h3>
              <p class="system-subtitle">{{ $t(systemModule.i18nSubtitle) }}</p>
            </div>
          </div>
          
          <div class="system-items">
            <div 
              class="system-item" 
              v-for="(item, index) in getDisplayItems(systemModule.items)" 
              :key="item.key"
              @click.stop="navigateToSystemItem(systemModule, item, index)"
            >
              <span class="item-number">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <span class="item-name">{{ getItemName(systemModule, item, index) }}</span>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script>
import CONFIG from "./config.json";

export default {
  name: "callMaterialServiceMenu",
  i18n: require("./i18n"),

  /* 权限校验注入设置 - 动态生成，基于配置文件 */
  authorize: (() => {
    const authorizeConfig = {};
    Object.keys(CONFIG).forEach(moduleKey => {
      const moduleConfig = CONFIG[moduleKey];
      if (moduleConfig.items) {
        moduleConfig.items.forEach(item => {
          if (item.permission && item.route) {
            // 根据路由和模块生成权限方法名
            const methodName = `navigate${moduleKey.charAt(0).toUpperCase() + moduleKey.slice(1)}${item.i18nKey.split('.').pop().charAt(0).toUpperCase() + item.i18nKey.split('.').pop().slice(1)}`;
            authorizeConfig[methodName] = item.permission;
          }
        });
      }
    });
    return authorizeConfig;
  })(),

  data() {
    return {
      systemModules: this.getSystemModules()
    };
  },

  computed: {
    // 卡片插图的配置
    cardAvatar() {
      const SEG_logo = require(`@/assets/img/general/SEG-logo.png`);
      return { SEG_logo };
    }
  },

  methods: {
    /**
     * 从配置文件获取系统模块
     */
    getSystemModules() {
      const modules = [];
      Object.keys(CONFIG).forEach(moduleKey => {
        const moduleConfig = CONFIG[moduleKey];
        modules.push({
          moduleKey: moduleKey,
          key: moduleConfig.key,
          icon: moduleConfig.icon,
          i18nTitle: moduleConfig.i18nTitle,
          i18nSubtitle: moduleConfig.i18nSubtitle,
          items: moduleConfig.items.sort((a, b) => a.key - b.key)
        });
      });
      return modules.sort((a, b) => a.key - b.key);
    },

    getSystemClassName(moduleKey) {
      return `${moduleKey}-system`;
    },

    /**
     * 获取要显示的项目列表 - 显示全部项目
     * @param {Array} items - 原始项目列表
     * @returns {Array} 返回所有项目
     */
    getDisplayItems(items) {
      return items;
    },

    /**
     * 获取项目名称
     * @param {Object} systemModule - 系统模块
     * @param {Object} item - 项目对象
     * @param {Number} currentIndex - 当前索引
     * @returns {String} 项目名称
     */
    getItemName(systemModule, item, currentIndex) {
      return this.$t(item.i18nKey);
    },

    hasPermission(permission) {
      if (!permission) {
        return true;
      }
      return this.$auth ? this.$auth(permission) : true;
    },

    /**
     * 返回到生产管理菜单页面
     */
    goBackToProductionMenu() {
      this.$router.push('/productionManapgement/productionManapgementMenu');
    },

    /**
     * 统一的路由导航方法 - 基于配置驱动
     */
    navigateToRoute(route, permission = null, systemName = '') {
      // 检查权限
      if (permission && !this.hasPermission(permission)) {
        this.$message.warning(this.$t('common.noPermission', { systemName }));
        return;
      }

      // 执行路由跳转
      if (route) {
        try {
          this.$router.push({ path: route });
        } catch (error) {
          // 导航失败
          this.$message.warning(this.$t('common.underDevelopment', { systemName }));
        }
      } else {
        this.$message.info(this.$t('common.underDevelopment', { systemName }));
      }
    },

    /**
     * 导航到系统项目
     */
    navigateToSystemItem(systemModule, item, index) {
      this.navigateToRoute(
        item.route,
        item.permission,
        this.$t(item.i18nKey)
      );
    }
  },
};
</script>

<style scoped lang="less">
/* 导入样式 */
@import "index";
</style>

