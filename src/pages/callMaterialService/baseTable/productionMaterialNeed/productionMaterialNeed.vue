<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">{{$t('back')}}</a-button>
        <span class="box-card-title">{{ $ta('productionMaterialNeed') }}</span>
      </div>
      
      <div class="table-container">
        <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
      <!-- 左侧按钮列表 -->
      <template #buttons>
        <a-space size="middle" style="margin-left: 12px;">

          <!--搜索区 -->
          <!-- 产线 -->
          <vxe-input size="mini" v-model="tablePage.params.lineCode" :placeholder="$ta('please|input|lineCode')"
                     clearable></vxe-input>
          <!-- 产品总成号码 -->
          <vxe-input size="mini" v-model="tablePage.params.material" :placeholder="$ta('please|input|material')"
                     clearable></vxe-input>

          <vxe-select v-model="tablePage.params.type" :placeholder="$ta('please|select|state')" size="medium" clearable>
            <vxe-option value="1" :label="$t('auto')"></vxe-option>
            <vxe-option value="2" :label="$t('hand')"></vxe-option>
          </vxe-select>

          <vxe-select v-model="tablePage.params.state" :placeholder="$ta('please|select|state')" size="medium" clearable>
            <vxe-option value="1" :label="$t('disUse')"></vxe-option>
            <vxe-option value="2" :label="$t('use')"></vxe-option>
          </vxe-select>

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
        align="center"
        ref="xTable"
        :print-config="{}"
        :export-config="{types: ['csv'], modes: ['current']}"
        :loading="loading"
        :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="tableData"
        :sort-config="{remote: false, trigger:'cell'}"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - id -->
      <vxe-column field="id" :title="$t('id')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 工厂代码 -->
      <vxe-column field="plant" :title="$t('plant')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 产线 -->
      <vxe-column field="lineCode" :title="$t('lineCode')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 产品总成号码 -->
      <vxe-column field="material" :title="$t('material')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 有效物料看板信息缓存表ID -->
      <vxe-column field="dataJsonID" :title="$t('dataJsonID')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 类型 1.程序 2.补偿 -->
      <vxe-column field="type" :title="$t('type')" :visible="true" width="200" >
        <template #default="{ row }">
          <a-tag v-if="row.type===1" color="#aabb0f">{{ formatType(row.type) }}</a-tag>
          <a-tag v-else-if="row.type===2" color="#d58900">{{ formatType(row.type) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatType(row.type) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 状态 1.未读 2.已读 -->
      <vxe-column field="state" :title="$t('state')" :visible="true" width="200" >
        <template #default="{ row }">
          <a-tag v-if="row.state===1" color="#aabb0f">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else-if="row.state===2" color="#d58900">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatState(row.type) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 成品产量 -->
      <vxe-column field="quantity" :title="$t('quantity')" :visible="true" width="200" ></vxe-column>
      <!-- 数据表格列 - 成品产量查询的开始时间 -->
      <vxe-column field="startTime" :title="$t('startTime')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 成品产量查询的结束时间 -->
      <vxe-column field="endTime" :title="$t('endTime')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 创建时间 -->
      <vxe-column field="createTime" :title="$t('createTime')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 更新时间 -->
      <vxe-column field="updateTime" :title="$t('updateTime')" :visible="false"></vxe-column>
    </vxe-table>

    <!-- 分页 -->
    <vxe-pager
        :loading="loading"
        :current-page="tablePage.currentPage"
        :page-size="tablePage.pageSize"
        :total="tablePage.totalResult"
        :page-sizes="[ 1, 2, 10, 20, 100, 1000]"
        :layouts="[ 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total', ]"
        @page-change="handlePageChange"
    >
    </vxe-pager>
      </div>
    </el-card>
  </div>
</template>

<script>


import {MyIcon} from '@/utils/icon-ant';
import VXETable from "vxe-table";
import {findPage} from "@/services/callMaterialService/productionMaterialNeed.js";
import {mapState} from "vuex";

export default {
  name: "productionMaterialNeed",
  i18n: require("./i18n"),
  components: {MyIcon},

  /* 权限校验注入设置 */
  authorize: {},


  computed: {
    ...mapState("setting", ["pageMinHeight"]),
  },

  /* Model : 数据 */
  data() {
    return {
      loading: false,
      tableData: [],
      tablePage: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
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
      this.$router.go(-1);
    },

    formatType(value){
      if(value === 1){
        return this.$t('auto')
      }else if(value === 2){
        return this.$t('hand')
      }else{
        return "Unknown"
      }
    },
    formatState(value){
      if(value === 1){
        return this.$t('disUse')
      }else if(value === 2){
        return this.$t('use')
      }else{
        return "Unknown"
      }
    },
    /* 分页设置更改 */
    handlePageChange({currentPage, pageSize}) {
      this.tablePage.currentPage = currentPage;
      this.tablePage.pageSize = pageSize;
      this.getPage();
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
      this.tablePage.currentPage = 1;
      const $table = this.$refs.xTable;
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    /* 清除搜索框 */
    cleanSearch() {
      this.tablePage.currentPage = 1;
      this.tablePage.params = {}
    },
    /* 获得数据清单 */
    getPage() {
      this.loading = true;
      findPage(this.tablePage)
          .then((res) => {
            const res_data = res.data;
            this.tablePage.totalResult = res_data.total; // 回传 数据总量
            this.tableData = res_data.records;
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