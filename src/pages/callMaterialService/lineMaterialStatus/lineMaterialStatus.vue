<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">
            {{$t('back')}}
        </a-button>
        <span class="box-card-title">{{ $t('lineMaterialStatus') }}</span>
      </div>
      <div class="table-container">
        <vxe-toolbar perfect :refresh="{ query: reload }" custom>
      <!-- 左侧按钮列表 -->
      <template #buttons>
        <a-space size="middle" style="margin-left: 12px;">

          <!--搜索区 -->
          <!-- 产线 -->
          <vxe-input size="mini" v-model="tablePage.params.lineCode" :placeholder="$ta('please|input|lineCode')"
                     clearable></vxe-input>

          <!--过滤搜索按钮 -->
          <a-button size="small" type="text" class="search-btn" @click="searchEvent">
            <my-icon type="segicon-chaxun"/>
            {{ $t('search') }}
          </a-button>
        </a-space>
      </template>

      <!-- 右侧按钮列表 -->
      <template #tools>
        <a-space size="middle" style="margin-right: 12px;">
        </a-space>
      </template>
    </vxe-toolbar>

    <vxe-table
        border
        resizable
        show-overflow
        keep-source
        ref="xTable"
        :print-config="{}"
        :loading="loading"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="tableData"
        :sort-config="{remote: false, trigger:'cell'}"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - 产线 -->
      <vxe-column field="lineCode" :title="$t('lineCode')" :visible="true" sortable></vxe-column>
      <!-- 数据表格列 - 状态 1.启用生产 2 停止生产 -->
      <vxe-column field="status" :title="$t('status')" :visible="true">
        <template #default="{ row }">
          <a-tag v-if="row.status===1" color="#9ACD32">{{ formatStatus(row.status) }}</a-tag>
          <a-tag v-else-if="row.status===2" color="#CD9B1D">{{ formatStatus(row.status) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatStatus(row.status) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 产品总成号码 -->
      <vxe-column field="material" :title="$t('material')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 生产总数 -->
      <vxe-column field="quantity" :title="$t('quantity')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 有效物料看板信息缓存表ID -->
      <vxe-column field="dataJsonID" :title="$t('dataJsonID')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 开始生产时间 -->
      <vxe-column field="startProduceTime" :title="$t('startProduceTime')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 上次计数结束时间 -->
      <vxe-column field="stopCalculateTime" :title="$t('stopCalculateTime')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 版本 -->
      <vxe-column field="version" :title="$t('version')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 创建时间 -->
      <vxe-column field="createTime" :title="$t('createTime')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 更新时间 -->
      <vxe-column field="updateTime" :title="$t('updateTime')" :visible="false"></vxe-column>

    </vxe-table>
      </div>
    </el-card>
  </div>
</template>

<script>


import {MyIcon} from '@/utils/icon-ant';
import VXETable from "vxe-table";
import {findList} from "@/services/callMaterialService/lineMaterialStatus.js";
import {mapState} from "vuex";

export default {
  name: "lineMaterialStatus",
  i18n: require("./i18n"),
  components: {MyIcon},

  /* 权限校验注入设置 */
  authorize: {},


  computed: {
    ...mapState("setting", ["pageMinHeight"])
  },

  /* Model : 数据 */
  data() {
    return {
      loading: false,
      tableData: [],
      tablePage: {
        params: {},
      },
    }
  },


  created() {
    this.getPage();
  },

  /* 方法集合 */
  methods: {

    /* 返回上一页 */
    onBackRouter() {
      this.$router.go(-1)
    },

    formatStatus(value){
      if(value === 1){
        return this.$t('active')
      }else if(value === 2){
        return this.$t('disActive')
      }else{
        return "Unknown"
      }
    },

    /* 重新加载 */
    reload() {
      const $table = this.$refs.xTable;
      this.cleanSearch(); // 清除搜索框
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    /* 搜索事件 */
    searchEvent() {
      const $table = this.$refs.xTable;
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    /* 清除搜索框 */
    cleanSearch() {
      this.tablePage.params = {}
    },
    /* 获得数据清单 */
    getPage() {
      this.loading = true;
      findList(this.tablePage)
          .then((res) => {
            const res_data = res.data;
            this.tableData = res_data;
            this.loading = false;
            VXETable.modal.message({
              status: "success",
              content: this.$ta("load|data|success"),
            });
          })
          .catch((reason) => {
            reason !== undefined
                ? (this.loading = false)
                : (this.loading = false);
          });
    },

  },


}
</script>


<style scoped lang="less">
@import "./index.less";
</style>