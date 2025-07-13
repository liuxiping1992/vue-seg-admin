<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <!-- SEG企业风格主容器卡片 -->
    <el-card class="box-card">
      <!-- 卡片头部：标题和返回按钮 -->
      <div slot="header" class="clearfix">
        <!-- 返回按钮 -->
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">{{$t('back')}}</a-button>
        <!-- 页面标题 -->
        <span class="box-card-title">{{$t('availabilityStaticMaterial')}}</span>
        <!-- 占位元素保持布局平衡 -->
        <div style="width: 80px;"></div>
      </div>

    <a-spin :spinning="spinning" :tip="$ta('load|search|lineCode|material|data|.  |please|wait|...')" >
      <vxe-toolbar perfect :refresh="{ query: reload }" export custom >
        <!-- 左侧按钮列表 -->
        <template #buttons >
          <a-space size="middle" style="margin-left: 12px;">

            <!--搜索区 -->

            <!--产线代码/产品总成号码 -->
            <el-cascader
                :placeholder="$ta('please|input|search|lineCode|material')"
                clearable
                filterable
                transfer
                @change="cascaderChangeEvent"
                :options="cascaderOptions"
                style="width: 300px"
              ></el-cascader>

            <!-- 产线代码 -->
            <vxe-input size="mini" v-model="tablePage.params.lineCode" :placeholder="$ta('please|input|lineCode')" clearable></vxe-input>
            <!-- 产品总成号码 -->
            <vxe-input size="mini" v-model="tablePage.params.material" :placeholder="$ta('please|input|material')" clearable></vxe-input>

            <!--过滤搜索按钮 -->
            <a-button size="small" type="text" class="search-btn" @click="searchEvent" >
              <my-icon type="segicon-chaxun"/>{{$t('search')}}
            </a-button>
          </a-space>
        </template>

        <!-- 右侧按钮列表 -->
        <template #tools>
          <a-space size="middle" style="margin-right: 12px;" >
            <!--保存按钮 -->
            <a-button size="small" type="text" class="save-btn" @click="saveEvent" >
              <my-icon type="segicon-icon_baocun"/>{{$t('save')}}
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
          :row-style="rowStyle"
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
        <!-- 数据表格列 - 工厂代码 -->
        <vxe-column field="plant" :title="$t('plant')" :visible="true" sortable ></vxe-column>
        <!-- 数据表格列 - 产品总成号码 -->
        <vxe-column field="material" :title="$t('material')" :visible="true" sortable ></vxe-column>
        <!-- 数据表格列 - 零件号码 -->
        <vxe-column field="component" :title="$t('component')" :visible="true" sortable ></vxe-column>
        <!-- 数据表格列 - 数量 -->
        <vxe-column field="quantity" :title="$t('quantity')" :visible="true" sortable ></vxe-column>
        <!-- 数据表格列 - 单位 -->
        <vxe-column field="units" :title="$t('units')" :visible="true" sortable ></vxe-column>
        <!-- 数据表格列 - 过滤掉的物料的Id -->
        <vxe-column field="filterId" :title="$t('filterId')" :visible="false" ></vxe-column>
        <!-- 数据表格列 - 是否叫料 -->
        <vxe-column field="active" :title="$t('active')" :visible="true" sortable show-overflow>
          <template #default="{ row }">
            <vxe-select v-model="row.active" transfer :placeholder="$ta('please|select|active')" :disabled="row.kanbanCount == 0">
              <vxe-option v-for="item in activeOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
            </vxe-select>
          </template>
        </vxe-column>


        <!-- 数据表格列 - 是否有看板信息 -->
        <vxe-column field="kanbanCount" :title="$t('kanbanCount')" :visible="true" sortable></vxe-column>
        <!-- 数据表格列 - 看板信息 -->
        <vxe-column field="baseKanbanInfoVOs" :title="$t('baseKanbanInfoVOs')" :visible="true" >
          <template #default="{ row }">
            <span>{{formatBaseKanbanInfoVOs(row.baseKanbanInfoVOs)}}</span>
          </template>
        </vxe-column>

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
    </a-spin>
    </el-card>
  </div>
</template>

<script>


import {MyIcon} from '@/utils/icon-ant';
import VXETable from "vxe-table";
import {findAvailabilityStaticMaterialPage} from "@/services/callMaterialService/generalManage.js";
import {getLineCodeMaterialLableVO} from "@/services/callMaterialService/basePvbInfo";
import {saveOrUpdateList} from "@/services/callMaterialService/filterBomData";
import {mapState} from "vuex";
import XEUtils from "xe-utils";

export default {
  name: "availabilityStaticMaterial",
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
      spinning:false,
      loading: false,
      tableData: [],
      tablePage: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
        params: {
          lineCode: '',
          material: ''
        },
      },
      cascaderOptions: [],
      activeOptions: [
        {'label': this.$t('call'),'value':0},
        {'label': this.$t('disCall'),'value':1}
      ]
    }
  },



  created() {
    this.getCascaderOptionsData();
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
    /*格式化看板信息*/
    formatBaseKanbanInfoVOs (values) { debugger
      let _values = [];
      XEUtils.lastEach(values, (item) => { debugger
        let _item = XEUtils.destructuring({kanbanCode:null,component:null,pvbCode:null,quantity:null}, item) ;
        _values.push(_item);
      })
      return _values
    },

    /** 访问后端获得 所有节点 */
    getCascaderOptionsData(){
      this.spinning = true;
      getLineCodeMaterialLableVO()
          .then((res) => {debugger
            this.spinning = false;
            const res_data = res.data;
            this.cascaderOptions = res_data;
          })
    },
    cascaderChangeEvent(val){
      this.tablePage.params.lineCode = val[0];
      this.tablePage.params.material = val[1];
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
      //this.cleanSearch(); // 清除搜索框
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
      findAvailabilityStaticMaterialPage(this.tablePage)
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

    /* 给行附加样式 */
    rowStyle ({ row}) {
      const _active = XEUtils.get(row, 'active');
      const _kanbanCount = XEUtils.get(row, 'kanbanCount');
      if(_active === 1) {
        return 'row-call-disabled'; // 不叫料状态
      } else if(_kanbanCount === 0) {
        return 'row-no-kanban'; // 无看板信息
      } else if(_active === 0 && _kanbanCount > 0) {
        return 'row-call-active'; // 叫料状态
      }
      return ''; // 默认样式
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
        outData.push({'id':item.filterId,'material':item.material,'component':item.component,'active':item.active})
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


  },


}
</script>


<style scoped lang="less">
@import "./index.less";
</style>