<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">{{$t('back')}}</a-button>
        <span class="box-card-title">{{$t('filterBomData')}}</span>
      </div>

    <vxe-toolbar perfect :refresh="{ query: reload }" import export custom >
      <!-- 左侧按钮列表 -->
      <template #buttons >
        <a-space size="middle" style="margin-left: 12px;">

          <!--搜索区 -->
          <!-- 产品总成号码 -->
          <vxe-input size="mini" v-model="tablePage.params.material" :placeholder="$ta('please|input|material')" clearable></vxe-input>
          <!-- 零件号码 -->
          <vxe-input size="mini" v-model="tablePage.params.component" :placeholder="$ta('please|input|component')" clearable></vxe-input>
          <!--过滤搜索按钮 -->
          <a-button size="small" type="text" class="search-btn" @click="searchEvent" >
            <my-icon type="segicon-chaxun"/>{{$t('search')}}
          </a-button>
        </a-space>
      </template>

      <!-- 右侧按钮列表 -->
      <template #tools>
        <a-space size="middle" style="margin-right: 12px;" >
          <!--新增按钮-->
          <a-button size="small" type="text" class="new-btn" @click="insertEvent(0)" >
            <my-icon type="segicon-jia_sekuai"/>{{$t('new')}}
          </a-button>
          <!--保存按钮 -->
          <a-button size="small" type="text" class="save-btn" @click="saveEvent" >
            <my-icon type="segicon-icon_baocun"/>{{$t('save')}}
          </a-button>
          <!--还原按钮 -->
          <a-button size="small" type="text" class="revert-btn" @click="revertEvent" >
            <my-icon type="segicon-chehuisekuai"/>{{$t('revert')}}
          </a-button>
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
      <!-- 数据表格列 - ID -->
      <vxe-column field="id" :title="$t('id')" :visible="true" ></vxe-column>
      <!-- 数据表格列 - 产品总成号码 -->
      <vxe-column field="material" :title="$t('material')" :visible="true" :edit-render="{}" sortable >
        <template #edit="{ row }">
          <vxe-input v-model="row.material" type="text" :placeholder="$ta('please|input|material')"
          ></vxe-input>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 零件号码 -->
      <vxe-column field="component" :title="$t('component')" :visible="true" :edit-render="{}" sortable >
        <template #edit="{ row }">
          <vxe-input v-model="row.component" type="text" :placeholder="$ta('please|input|component')"
          ></vxe-input>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 是否叫料 -->
      <vxe-column field="active" :title="$t('active')" :visible="true" :edit-render="{}" sortable >
        <template #default="{ row }">
          <span>{{ formatActive(row.active) }}</span>
        </template>
        <template #edit="{ row }">
          <vxe-select
              v-model="row.active"
              :placeholder="$ta('please|select|active')"
              transfer
          >
            <vxe-option value="0" :label="$t('call')"></vxe-option>
            <vxe-option value="1" :label="$t('disCall')"></vxe-option>
          </vxe-select>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 创建时间 -->
      <vxe-column field="createTime" :title="$t('createTime')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 更新时间 -->
      <vxe-column field="updateTime" :title="$t('updateTime')" :visible="true" sortable ></vxe-column>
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

    </el-card>
  </div>
</template>

<script>


import {MyIcon} from '@/utils/icon-ant';
import VXETable from "vxe-table";
import {findPage, saveOrUpdateList,importExcel} from "@/services/callMaterialService/filterBomData.js";
import {mapState} from "vuex";
import XEUtils from "xe-utils";

export default {
  name: "filterBomData",
  i18n: require("./i18n"),
  components: {MyIcon},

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

    /* 格式化显示 active 字段 */
    formatActive (value) {
      if (value === "0" || value === 0 ) { return this.$t("call") }
      if (value === "1" || value === 1 ) { return this.$t("disCall") }
      return this.$t("unknown")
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
      this.cleanSearch(); // 清除搜索框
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
    async saveEvent () {
      const $table = this.$refs.xTable
      // 校验
      const errMap = await $table.validate()
          .catch(errMap => errMap)
      if(errMap){
        this.$message.error( this.$ta('rule|check|err'), 2 );
      }else{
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




  },


}
</script>


<style scoped lang="less">
@import "./index.less";
</style>