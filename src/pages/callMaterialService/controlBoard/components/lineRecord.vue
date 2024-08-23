<template>

  <div style="padding: 0px 10px 10px 10px">

    <vxe-table
          border
          resizable
          show-overflow
          keep-source
          ref="xTable"
          size="small"
          :loading="loading"
          :height="this.height"
          :row-config="{ isCurrent: true, isHover: true }"
          :data="tableData"
          :sort-config="{remote: false, trigger:'cell'}"
    >
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <vxe-column field="material" :title="$t('material')"></vxe-column>
      <vxe-column field="quantity" :title="$t('quantity')"></vxe-column>
      <vxe-column field="startTime" :title="$t('startTime')"></vxe-column>
      <vxe-column field="stopTime" :title="$t('stopTime')"></vxe-column>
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





</template>

<script>

/*
const config_data = [
  { id: 1, material: '0001.107.073', quantity: '123', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 2, material: '0001.107.073', quantity: '234', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 3, material: '0001.107.073', quantity: '456', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 4, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 5, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 6, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 7, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 8, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 9, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 10, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 11, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 12, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"},
  { id: 13, material: '0001.107.073', quantity: '567', startTime: '2018-04-24 18:00:00', stopTime: "2018-04-24 18:00:00"}
];*/

import VXETable from "vxe-table";
import {findPage} from "@/services/callMaterialService/lineMaterialRecord.js";
import StrUtil from "@/utils/StrUtil";
export default {
  name: "lineRecord",
  i18n: require("./i18n-lineRecord"),
  components:{},

  props: {
    height: { requires: true },
    lineCode: { requires: true },
  },

  watch: {
    lineCode:{
      handler(newVal) {
        if(StrUtil.isBlank(newVal)){
          this.tableData = [];
        }else{
          /*赋值搜索 创建时间*/
          this.tablePage.params = {'lineCode':newVal};
          this.getPage();
        }
      },
      deep: true,
      immediate: true,
    },
  },

  data: function () {
    return {
      loading: false,
      tableData: [],
      tablePage: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
      }
    }
  },

  created() {
  },


  methods: {

    /* 分页设置更改 */
    handlePageChange({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage;
      this.tablePage.pageSize = pageSize;
      this.getPage();
    },

    reload(){
      this.getPage();
    },

    /* 获得数据清单 */
    getPage() {
      this.loading = true;
      /*赋值搜索 创建时间*/
      //this.tablePage.params = {'lineCode':lineCode};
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

<style scoped>

</style>