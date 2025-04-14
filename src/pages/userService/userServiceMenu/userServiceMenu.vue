<template>
  <!-- PageHeader 展示区-->
  <page-layout
      :desc="desc"
      :title="title"
      :avatar="avatar"
      :linkList="linkList"
  >
    <a-row :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]" >
      <!-- 用户基础数据 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="userBaseEdit" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              {{ $t("userBaseEdit") }}
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              {{ $t("userBaseDesc") }}
            </div>
          </a-card-meta>
        </a-card>
      </a-col>

      <!-- 角色基础数据 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="roleBaseEdit" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              {{ $t("roleBaseEdit") }}
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              {{ $t("roleBaseDesc") }}
            </div>
          </a-card-meta>
        </a-card>
      </a-col>

      <!-- 权限基础数据 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="permissionBaseEdit" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              {{ $t("permissionBaseEdit") }}
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              {{ $t("permissionBaseDesc") }}
            </div>
          </a-card-meta>
        </a-card>
      </a-col>

      <!-- 劳勤系统用户信息 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="wtsUserBaseInfo" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              {{ $t("wtsUserBaseInfo") }}
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              {{ $t("wtsUserBaseInfoDesc") }}
            </div>
          </a-card-meta>
        </a-card>
      </a-col>

    </a-row>
  </page-layout>
</template>

<script>

import PageLayout from "@/layouts/PageLayout";
import { mapState } from "vuex";

export default {
  name: "userServiceMenu",
  components: { PageLayout },
  i18n: require("./i18n"),

  /* 权限校验注入设置 */
  authorize: {
    userBaseEdit: 'userBaseEdit',
    roleBaseEdit: 'roleBaseEdit',
    permissionBaseEdit: 'permissionBaseEdit',
    wtsUserBaseInfo: 'wtsUserBaseInfo',
  },

  /* Model : 数据 */
  data() {
    return {};
  },

  computed: {
    ...mapState("setting", ["pageMinHeight"]),
    desc() {
      return this.$t("descriptionMsg");
    },
    title() {
      return this.$t("titleMsg");
    },
    avatar() {
      return "illustration/user04.png";
    },
    linkList(){
      return [
        // {icon: 'rocket', href: '/#/userService/permission', title: '快速开始'},
        // {icon: 'segicon-fabusekuai', href: '/#/', title: '产品简介'},
        // {icon: 'file-text', href: '/#/', title: '产品文档'}
      ]
    },

    // 卡片插图的配置
    cardAvatar() {
      const SEG_logo = require(`@/assets/img/logo.png`);
      return { SEG_logo };
    },
  },

  created() {},

  /* 方法集合 */
  methods: {
    userBaseEdit() {
      //this.$router.push({ name: "系统用户" });
      this.$router.push('/userService/systemUser');
    },

    roleBaseEdit() {
      //this.$router.push({ name: "系统角色" });
      this.$router.push('/userService/systemRole');
    },

    permissionBaseEdit() {
      //this.$router.push({ name: "页面许可" });
      this.$router.push('/userService/permission');
    },

    wtsUserBaseInfo(){
      //this.$router.push({ name: "劳勤系统用户信息" });
      this.$router.push('/userService/wtsUser');
    },

  },
};
</script>


<style scoped lang="less">
/* 导入样式 */
@import "index";
</style>

