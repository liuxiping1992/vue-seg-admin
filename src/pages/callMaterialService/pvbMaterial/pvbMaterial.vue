<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">
          {{$t('back')}}
        </a-button>
        <span class="box-card-title">{{ $t('pvbMaterialManagement') }}</span>
      </div>

      <vxe-toolbar perfect :refresh="{ query: reload }" import export custom>
        <!-- 左侧按钮列表 -->
        <template #buttons>
          <a-space size="middle" style="margin-left: 12px;">

            <!--搜索区 -->
            <!-- PVB代码 -->
            <vxe-select v-model="tablePage.params.pvbCode" :placeholder="$ta('please|select|pvbCode')" clearable filterable transfer >
              <vxe-option v-for="item in pvbCodeOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
            </vxe-select>
            <!-- 产品总成号码 -->
            <vxe-input size="mini" v-model="tablePage.params.material" :placeholder="$ta('please|input|material')" clearable></vxe-input>

            <!--过滤搜索按钮 -->
            <a-button size="small" type="primary" class="search-btn" @click="searchEvent" icon="search">
              {{$t('search')}}
            </a-button>
          </a-space>
        </template>

        <!-- 右侧按钮列表 -->
        <template #tools>
          <a-space size="middle" style="margin-right: 12px;">
            <!--新增按钮-->
            <a-button size="small" type="primary" class="add-btn" @click="insertEvent(0)" icon="plus">
              {{$t('new')}}
            </a-button>
            <!--保存按钮 -->
            <a-button size="small" type="primary" class="save-btn" @click="saveEvent" icon="save">
              {{$t('save')}}
            </a-button>
            <!--还原按钮 -->
            <a-button size="small" type="primary" class="revert-btn" @click="revertEvent" icon="undo">
              {{$t('revert')}}
            </a-button>
          </a-space>
        </template>
      </vxe-toolbar>

      <vxe-table
          border
          resizable
          show-overflow
          show-header-overflow
          keep-source
          ref="xTable"
          :print-config="{}"
          :export-config="{types: ['csv'], modes: ['current']}"
          :import-config="{types:['xlsx'], remote: true, mode:'insert', importMethod: this.importMethod }"
          :loading="loading"
          :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
          :row-config="{ isCurrent: true, isHover: true }"
          :data="tableData"
          :sort-config="{remote: false, trigger:'cell'}"
      >
        <!-- 数据表格列 - 排序 -->
        <vxe-column type="seq" title="No." width="60"></vxe-column>
        <!-- 数据表格列 - id -->
        <vxe-column field="id" :title="$t('id')" :visible="false" ></vxe-column>
        <!-- 数据表格列 - PVB代码 -->
        <vxe-column field="pvbCode" :title="$t('pvbCode')" :visible="true" :edit-render="{}" sortable  width="150">
          <template #edit="{ row }">
            <vxe-select v-model="row.pvbCode" :placeholder="$ta('please|select|pvbCode')" filterable transfer style="max-width: 150px">
              <vxe-option v-for="item in pvbCodeOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
            </vxe-select>
          </template>
        </vxe-column>
        <!-- 数据表格列 - 产品总成号码 -->
        <vxe-column field="material" :title="$t('material')" :visible="true" :edit-render="{}" sortable  width="150">
          <template #edit="{ row }">
            <vxe-input v-model="row.material" type="text" :placeholder="$ta('please|input|material')"
                       :disabled="row.upBomTime != undefined || row.upBomTime != null"
            ></vxe-input>
          </template>
        </vxe-column>
        <!-- 数据表格列 - 同步BOM时间 -->
        <vxe-column field="upBomTime" :title="$t('upBomTime')" :visible="true" ></vxe-column>
        <!-- 数据表格列 - 同步BOM说明 -->
        <vxe-column field="upBomDes" :title="$t('upBomDes')" :visible="true" ></vxe-column>

        <!-- 数据表格列 - 操作 -->
        <vxe-column field="bom_operation" :title="$t('operation')" align="center" >
          <template #default="{ row }">
            <vxe-button size="mini" @click="openUpBOMDataWindowEvent(row)">{{$t('upBOMData')}}</vxe-button>
          </template>
        </vxe-column>

        <!-- 数据表格列 - 操作 -->
        <vxe-column field="sap_operation" :title="$t('operation')" align="center" width="600">
          <template #default="{ row }">
            <vxe-button size="mini" @click="exportExcelByBOMTRANSFER_V1Event(row)">{{$ta('download|SAP BOM|data|(bom)')}}</vxe-button>
            <vxe-button size="mini" @click="exportExcelByCS12_V1Event(row)">{{$ta('download|SAP BOM|data|(cs12_v1)')}}</vxe-button>
            <vxe-button size="mini" @click="exportExcelByCS12_V2Event(row)">{{$ta('download|SAP BOM|data|(cs12_v2)')}}</vxe-button>
          </template>
        </vxe-column>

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

      <upBOMData
          ref="upBOMData"
          @onUpBOMData="reload"
      ></upBOMData>

    </el-card>
  </div>
</template>

<script>

import VXETable from "vxe-table";
import {
  findPage,
  saveOrUpdateList,
  importExcel,
  exportExcelByCS12_v1,
  exportExcelByCS12_v2, exportExcelByBOMTRANSFER_v1
} from "@/services/callMaterialService/pvbMaterial.js";
import {mapState} from "vuex";
import XEUtils from "xe-utils";
import {getPvbCodeLablelVO} from "@/services/callMaterialService/basePvbInfo";
import upBOMData from "./components/upBOMData.vue";

export default {
  name: "pvbMaterial",
  i18n: require("./i18n"),
  components: {upBOMData},

  /* 权限校验注入设置 */
  authorize: {
  },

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

      pvbCodeOptions: [],
    }
  },

  created() {
    this.getPvbCodeOptionsData();
    this.getPage();
  },

  /* 方法集合 */
  methods: {

    /* 返回路由 */
    onBackRouter() {
      this.$router.go(-1);
    },

    editEnabled(row){
      console.log(row)
      debugger
      // row.upBomTime == undefined || row.upBomTime == null
      return true;
    },

    /** 获得PVB下拉菜单的数据 */
    getPvbCodeOptionsData(){
      getPvbCodeLablelVO()
          .then((res) => {
            this.pvbCodeOptions = res.data;
          })
    },

    /* 分页设置更改 */
    handlePageChange({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage;
      this.tablePage.pageSize = pageSize;
      this.getPage();
    },
    /* 重新加载 */
    reload() {
      const $table = this.$refs.xTable;
      // this.cleanSearch(); // 清除搜索框
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    /* 搜索事件 */
    searchEvent(){
      this.tablePage.currentPage = 1;
      const $table = this.$refs.xTable;
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    /* 清除搜索框 */
    cleanSearch(){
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

    /* 操作表头 新增按钮 */
    async insertEvent (row) {
      const $table = this.$refs.xTable
      const record = {  active: 1 }
      const { row: newRow } = await $table.insertAt(record, row)
      await $table.setActiveCell(newRow, 'name')
    },
    /* 操作表头 还原按钮 */
    async revertEvent () {
      const type = await VXETable.modal.confirm(this.$t("revertMsg"))
      const $table = this.$refs.xTable
      if (type === 'confirm') {
        $table.revertData()
      }
    },
    /* 操作表头 保存按钮 */
    async saveEvent () { debugger
      const $table = this.$refs.xTable
      // 校验
      const errMap = await $table.validate()
          .catch(errMap => errMap)
      if(errMap){ debugger
        this.$message.error( this.$ta('rule|check|err'), 2 );
      }else{ debugger
        //const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
        const { insertRecords, updateRecords } = $table.getRecordset()
        const sendDataList = [...insertRecords, ...updateRecords ];
        const sendData = this.senDataCollation(sendDataList);
        this.sendEdit(sendData);
      }
    },
    /** 发送数据整理 **/
    senDataCollation(inDatas){
      let outData = [];
      XEUtils.arrayEach(inDatas, (item) => {
        outData.push( XEUtils.omit(item, ['createTime','updateTime','_X_ROW_KEY']) )
      })
      return outData;
    },
    /** 发送数据 **/
    sendEdit(upList){
      saveOrUpdateList(upList)
          .then((res) => {
            if (res.code === 200) {
              this.$message.success(this.$ta('save|success'),2);
              setTimeout(() => {
                this.reload();
              }, 1);
            }
          })
          .catch(() => {
            this.$message.error(this.$ta('save|err'),2);
          });
    },

    /** 自定义服务端导入 **/
    importMethod({ file, options }) {
      // 处理表单
      const formBody = new FormData()
      formBody.append('file', file)
      // 上传文件
      return importExcel(formBody, options.mode).then(rest => {
        if (rest.code === 200) {
          VXETable.modal.message({
            status: "success",
            content: this.$t("msg.importDataSuccess"),
          });

          this.searchEvent(); //搜索事件
        } else {
          VXETable.modal.message({
            status: "error",
            content: this.$t("msg.importDataFailed"),
          });
        }
      }).catch(() => {
        VXETable.modal.message({
          status: "error",
          content: this.$t("msg.importDataFailed"),
        });
      })
    },

    /* 打开更新BON数据窗口 */
    openUpBOMDataWindowEvent(value){
      this.$refs.upBOMData.init(value);
    },

    /* 导出 CS12 BOM */
    async exportExcelByBOMTRANSFER_V1Event(value) {
      const type = await VXETable.modal.confirm(this.$t("exportBomMsg"))
      if (type === 'confirm') {
        this.doExportExcelByBOMTRANSFER_v1(value)
      }
    },
    async exportExcelByCS12_V1Event(value) {
      const type = await VXETable.modal.confirm(this.$t("exportBomMsg"))
      if (type === 'confirm') {
        this.doExportExcelByCS12_v1(value)
      }
    },
    async exportExcelByCS12_V2Event(value) {
      const type = await VXETable.modal.confirm(this.$t("exportBomMsg"))
      if (type === 'confirm') {
        this.doExportExcelByCS12_v2(value)
      }
    },

    /* 下载 BOM */
    doExportExcelByBOMTRANSFER_v1(value){
      this.loading = true;
      const _material = XEUtils.get(value, 'material');
      exportExcelByBOMTRANSFER_v1('2571', _material)
          .then(response => {
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', _material+'.xlsx');
            document.body.appendChild(link);
            link.click();
            this.loading = false;
          })
          .catch(() => {
            this.loading = false;
            VXETable.modal.message({
              status: "error",
              content: this.$ta("download|err"),
            });
          })
    },
    /* 下载 BOM */
    doExportExcelByCS12_v1(value){
      this.loading = true;
      const _material = XEUtils.get(value, 'material');
      exportExcelByCS12_v1('2571', _material)
          .then(response => {
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', _material+'.xlsx');
            document.body.appendChild(link);
            link.click();
            this.loading = false;
          })
          .catch(() => {
            this.loading = false;
            VXETable.modal.message({
              status: "error",
              content: this.$ta("download|err"),
            });
          })
    },
    /* 下载 BOM */
    doExportExcelByCS12_v2(value){
      this.loading = true;
      const _material = XEUtils.get(value, 'material');
      exportExcelByCS12_v2('2571', _material)
          .then(response => {
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', _material+'.xlsx');
            document.body.appendChild(link);
            link.click();
            this.loading = false;
          })
          .catch(() => {
            this.loading = false;
            VXETable.modal.message({
              status: "error",
              content: this.$ta("download|err"),
            });
          })
    },

  },

}
</script>


<style scoped lang="less">
@import "./index.less";
</style>