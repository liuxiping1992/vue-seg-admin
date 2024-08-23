<template>
  <!-- PageHeader 展示区-->
  <page-layout
      :desc="desc"
      :title="title"
      :avatar="avatar"
      :linkList="linkList"
  >

    <!-- 生产管理 -->
    <a-divider orientation="left"><b>{{ $t("productionManage")}}</b></a-divider>
    <a-row
        :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
    >
      <!-- 开始生产 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToStartProductionManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('startProductionManage')" placement="top">
                <p class="content-title" >{{ $t("startProductionManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('startProductionDesc')" placement="top">
                <p class="content-avatar" >{{ $t("startProductionDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 产线生产控制台 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToControlBoardManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('controlBoardManage')" placement="top">
                <p class="content-title" >{{ $t("controlBoardManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('controlBoardDesc')" placement="top">
                <p class="content-avatar" >{{ $t("controlBoardDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 驾驶舱 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToAnalysisManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('analysisManage')" placement="top">
                <p class="content-title" >{{ $t("analysisManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('analysisDesc')" placement="top">
                <p class="content-avatar" >{{ $t("analysisDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
    </a-row>


    <!-- 系统运行数据报表 -->
    <a-divider orientation="left"><b>{{ $ta("sysRunDataReportForms")}}</b></a-divider>
    <a-row
        :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
    >

      <!-- 产线总成生产状态 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToLineMaterialStatusReportForm" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('lineMaterialStatusReportForm')" placement="top">
                <p class="content-title" >{{ $t("lineMaterialStatusReportForm") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('lineMaterialStatusReportFormDesc')" placement="top">
                <p class="content-avatar" >{{ $t("lineMaterialStatusReportFormDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 产品总成需求报表 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToProductionMaterialNeedReportForm" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('productionMaterialNeedReportForm')" placement="top">
                <p class="content-title" >{{ $t("productionMaterialNeedReportForm") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('productionMaterialNeedReportFormDesc')" placement="top">
                <p class="content-avatar" >{{ $t("productionMaterialNeedReportFormDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!--  看板叫料报表 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToCallKanbanReportForm" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('callKanbanReportForm')" placement="top">
                <p class="content-title" >{{ $t("callKanbanReportForm") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('callKanbanReportFormDesc')" placement="top">
                <p class="content-avatar" >{{ $t("callKanbanReportFormDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>

    </a-row>


    <!-- SAP数据同步管理 -->
    <a-divider orientation="left"><b>{{ $t("sapDataManage")}}</b></a-divider>
    <a-row
        :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
    >
      <!-- 生产BOM -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToBomOutDataManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('bomOutDataManage')" placement="top">
                <p class="content-title" >{{ $t("bomOutDataManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('bomOutDataDesc')" placement="top">
                <p class="content-avatar" >{{ $t("bomOutDataDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!--  看板基础信息 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToBaseKanbanInfoManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('baseKanbanInfoManage')" placement="top">
                <p class="content-title" >{{ $t("baseKanbanInfoManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('baseKanbanInfoDesc')" placement="top">
                <p class="content-avatar" >{{ $t("baseKanbanInfoDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 原材料消耗计数 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToComponentUseCountManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('componentUseCountManage')" placement="top">
                <p class="content-title" >{{ $t("componentUseCountManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('componentUseCountDesc')" placement="top">
                <p class="content-avatar" >{{ $t("componentUseCountDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>

    </a-row>


    <!-- 静态物料叫料管理 -->
    <a-divider orientation="left"><b>{{ $t("staticMaterialManage")}}</b></a-divider>
    <a-row
        :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
    >
      <!-- PVB基础信息 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToBasePvbInfoManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('basePvbInfoManage')" placement="top">
                <p class="content-title" >{{ $t("basePvbInfoManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('basePvbInfoDesc')" placement="top">
                <p class="content-avatar" >{{ $t("basePvbInfoDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 用户数据管理 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToSystemUserManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('systemUserManage')" placement="top">
                <p class="content-title" >{{ $t("systemUserManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('systemUserDesc')" placement="top">
                <p class="content-avatar" >{{ $t("systemUserDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- PVB配置用户 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToRelPvbUserManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('relPvbUserManage')" placement="top">
                <p class="content-title" >{{ $t("relPvbUserManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('relPvbUserDesc')" placement="top">
                <p class="content-avatar" >{{ $t("relPvbUserDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- PVB中的总成号 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToPvbMaterialManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('pvbMaterialManage')" placement="top">
                <p class="content-title" >{{ $t("pvbMaterialManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('pvbMaterialDesc')" placement="top">
                <p class="content-avatar" >{{ $t("pvbMaterialDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 静态物料有效性管理(方式一) -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToProductionBOMCallMaterialManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('productionBOMCallMaterialManage')" placement="top">
                <p class="content-title" >{{ $t("productionBOMCallMaterialManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('productionBOMCallMaterialDesc')" placement="top">
                <p class="content-avatar" >{{ $t("productionBOMCallMaterialDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!-- 静态物料有效性管理(方式二) -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToAvailabilityStaticMaterialManage" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('availabilityStaticMaterialManage')" placement="top">
                <p class="content-title" >{{ $t("availabilityStaticMaterialManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('availabilityStaticMaterialDesc')" placement="top">
                <p class="content-avatar" >{{ $t("availabilityStaticMaterialDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>
      </a-col>
      <!--  过滤掉的物料 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToFilterBomData" class="cursor" style="min-height: 150px" >
          <a-card-meta>
            <div class="card-meta-title" slot="title">
              <el-tooltip :open-delay=openDelay :content="$t('filterBomDataManage')" placement="top">
                <p class="content-title" >{{ $t("filterBomDataManage") }}</p>
              </el-tooltip>
            </div>
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="meta-content" slot="description">
              <el-tooltip :open-delay=openDelay :content="$t('filterBomDataDesc')" placement="top">
                <p class="content-avatar" >{{ $t("filterBomDataDesc") }}</p>
              </el-tooltip>
            </div>
          </a-card-meta>
        </a-card>

      </a-col>

    </a-row>



    <!-- 操作日志 -->
    <a-divider orientation="left"><b>{{ $ta("operation|log")}}</b></a-divider>
    <a-row
        :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
    >
      <!-- 操作日志 -->
      <a-col :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24">
        <a-card :hoverable="true" @click="goToOperationLog" class="cursor">
          <a-card-meta class="card-meta-flex">
            <a-avatar class="card-avatar" slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
            <div class="card-meta-title over-hidden" slot="title">
              {{ $ta("operation|log") }}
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
  name: "baseTableMenu",
  components: { PageLayout },
  i18n: require("./i18n"),


  /* 权限校验注入设置 */
  authorize: {
    goToBomOutDataManage: 'goToManage',
    goToBaseKanbanInfoManage: 'goToManage',
    goToComponentUseCountManage: 'goToManage',

    goToBasePvbInfoManage: 'goToManage',
    goToSystemUserManage: 'goToManage',
    goToRelPvbUserManage: 'goToManage',
    goToPvbMaterialManage: 'goToManage',
    goToProductionBOMCallMaterialManage: 'goToManage',
    goToAvailabilityStaticMaterialManage: 'goToManage',
    goToFilterBomData: 'goToManage',
  },

  /* Model : 数据 */
  data() {
    return {
      openDelay: 1000,
    };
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
      return "illustration/EXPLODE.jpeg";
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
      const SEG_logo = require(`@/assets/img/general/SEG-logo.png`);
      return { SEG_logo };
    },
  },

  created() {},

  /* 方法集合 */
  methods: {


    /* 生产管理 */
    goToStartProductionManage() {
      this.$router.push('/callMaterialService/startProduction');
    },
    goToControlBoardManage() {
      this.$router.push('/callMaterialService/controlBoard');
    },
    goToAnalysisManage(){
      this.$router.push('/callMaterialService/analysis');
    },

    /* 系统运行数据报表 */
    goToLineMaterialStatusReportForm() {
      this.$router.push('/callMaterialService/lineMaterialStatus');
    },
    goToProductionMaterialNeedReportForm(){
      this.$router.push('/callMaterialService/productionMaterialNeed');
    },
    goToCallKanbanReportForm(){
      this.$router.push('/callMaterialService/callKanban');
    },

    /* SAP数据同步管理 */
    goToBomOutDataManage() {
      this.$router.push('/callMaterialService/bomOutData');
    },
    goToBaseKanbanInfoManage(){
      this.$router.push('/callMaterialService/baseKanbanInfo');
    },
    goToComponentUseCountManage(){
      this.$router.push('/callMaterialService/componentUseCount');
    },


    /* 静态物料叫料管理 */
    goToBasePvbInfoManage(){
      this.$router.push('/callMaterialService/basePvbInfo');
    },
    goToSystemUserManage(){
      this.$router.push('/callMaterialService/materialUser');
    },
    goToRelPvbUserManage(){
      this.$router.push('/callMaterialService/relPvbUser');
    },
    goToPvbMaterialManage(){
      this.$router.push('/callMaterialService/pvbMaterial');
    },
    goToProductionBOMCallMaterialManage() {
      this.$router.push('/callMaterialService/productionBOMCallMaterial');
    },
    goToAvailabilityStaticMaterialManage() {
      this.$router.push('/callMaterialService/availabilityStaticMaterial');
    },
    goToFilterBomData() {
      this.$router.push('/callMaterialService/filterBomData');
    },




    goToOperationLog() {
      this.$router.push('/callMaterialService/operationLog');
    },


  },
};
</script>


<style scoped lang="less">
/* 导入样式 */
@import "@/pages/callMaterialService/callMaterialServiceMenu/index";
</style>

