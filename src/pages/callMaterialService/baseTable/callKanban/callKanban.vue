<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">{{$t('back')}}</a-button>
        <span class="box-card-title">{{ $t('callKanban') }}</span>
      </div>

      <div class="table-container">
        <vxe-toolbar perfect :refresh="{ query: reload }" export custom >
        <!-- 左侧按钮列表 -->
        <template #buttons >
          <a-space size="middle" style="margin-left: 12px;">

            <!--搜索区 -->
            <!-- PVB代码 -->
            <vxe-input size="mini" v-model="tablePage.params.pvbCode" :placeholder="$ta('please|input|pvbCode')" clearable></vxe-input>
            <!-- 零件号码 -->
            <vxe-input size="mini" v-model="tablePage.params.component" :placeholder="$ta('please|input|component')" clearable></vxe-input>

            <!-- 状态-->
            <vxe-select v-model="tablePage.params.state" :placeholder="$ta('please|select|state')" size="medium" clearable>
              <vxe-option value="1" :label="$t('wait')"></vxe-option>
              <vxe-option value="2" :label="$t('running')"></vxe-option>
              <vxe-option value="3" :label="$t('success')"></vxe-option>
              <vxe-option value="4" :label="$t('fail')"></vxe-option>
              <vxe-option value="5" :label="$t('cancel')"></vxe-option>
            </vxe-select>

            <!-- 叫料方式-->
            <vxe-select v-model="tablePage.params.callType" :placeholder="$ta('please|select|callType')" size="medium" clearable>
              <vxe-option value="1" :label="$t('auto')"></vxe-option>
              <vxe-option value="2" :label="$t('hand')"></vxe-option>
            </vxe-select>


            <!-- 时间 -->
            <el-date-picker
                v-model="tablePage.params.rangeDate"
                align="right"
                unlink-panels
                range-separator="至"
                start-placeholder="创建开始日期"
                end-placeholder="创建结束日期"
                type="datetimerange"
                format="yyyy-MM-dd HH:mm:ss"
                value-format="yyyy-MM-dd HH:mm:ss"
            >
            </el-date-picker>

            <!--过滤搜索按钮 -->
            <a-button size="small" type="text" class="search-btn" @click="searchEvent" >
              <my-icon type="segicon-chaxun"/>{{$t('search')}}
            </a-button>
          </a-space>
        </template>

        <!-- 右侧按钮列表 -->
        <template #tools>
          <a-space size="middle" style="margin-right: 12px;" >
            <a-button size="small" type="text"  @click="runSAPCallKanBanEvent()" v-show="false">
              <a-icon type="read" />{{$t('runSAPCall')}}
            </a-button>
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
          :row-config="{ isCurrent: true, isHover: true }"
          :data="tableData"
          :sort-config="{remote: false, trigger:'cell'}"
      >
        <!-- 数据表格列 - 排序 -->
        <vxe-column type="seq" title="No." width="60"></vxe-column>
        <!-- 数据表格列 - id -->
        <vxe-column field="id" :title="$t('id')" :visible="false" ></vxe-column>
        <!-- 数据表格列 - 工厂代码 -->
        <vxe-column field="plant" :title="$t('plant')" :visible="false" ></vxe-column>
        <!-- 数据表格列 - PVB代码 -->
        <vxe-column field="pvbCode" :title="$t('pvbCode')" :visible="true" sortable></vxe-column>
        <!-- 数据表格列 - 零件号码 -->
        <vxe-column field="component" :title="$t('component')" :visible="true" sortable></vxe-column>
        <!-- 数据表格列 - 状态 1.等待叫料 2.叫料中 3.叫料成功 4.叫料失败 -->
        <vxe-column field="state" :title="$t('state')" :visible="true" sortable>
          <template #default="{ row }">
            <a-tag v-if="row.state===1" color="#CD9B1D">{{ formatState(row.state) }}</a-tag>
            <a-tag v-else-if="row.state===2" color="#9ACD32">{{ formatState(row.state) }}</a-tag>
            <a-tag v-else-if="row.state===3" color="#008000">{{ formatState(row.state) }}</a-tag>
            <a-tag v-else-if="row.state===4" color="#B22222">{{ formatState(row.state) }}</a-tag>
            <a-tag v-else-if="row.state===5" color="#696969">{{ formatState(row.state) }}</a-tag>
            <a-tag v-else color="#cb0000">{{ formatState(row.state) }}</a-tag>
          </template>
        </vxe-column>
        <!-- 数据表格列 - 叫料方式 1.程序 2.手动 -->
        <vxe-column field="callType" :title="$t('callType')" :visible="true" sortable>
          <template #default="{ row }">
            <a-tag v-if="row.callType===1" color="#aabb0f">{{ formatType(row.callType) }}</a-tag>
            <a-tag v-else-if="row.callType===2" color="#d58900">{{ formatType(row.callType) }}</a-tag>
            <a-tag v-else color="#cb0000">{{ formatType(row.callType) }}</a-tag>
          </template>
        </vxe-column>
        <!-- 数据表格列 - 创建时间 -->
        <vxe-column field="createTime" :title="$t('createTime')" :visible="true" sortable></vxe-column>
        <!-- 数据表格列 - 开始叫料时间 -->
        <vxe-column field="startTime" :title="$t('startTime')" :visible="true" sortable></vxe-column>
        <!-- 数据表格列 - 完成时间 -->
        <vxe-column field="doneTime" :title="$t('doneTime')" :visible="true" sortable></vxe-column>

        <!-- 数据表格列 - 操作 -->
        <vxe-column field="operation" :title="$t('operation')" align="center" width="300">
          <template #default="{ row }">
            <vxe-button type="button" size="mini" @click="runCallKanbanEvent(row)" :disabled="row.state == 3 ">{{$ta('call|kanban')}}</vxe-button>
            <vxe-button type="button" size="mini" @click="showCallKanbanLogEvent(row)">{{$ta('look|log')}}</vxe-button>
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
        </div>
    </el-card>

    <callKanbanLog
        ref="callKanbanLog"
    ></callKanbanLog>

  </div>
</template>

<script>


  import callKanbanLog from "./components/callKanbanLog.vue";
  import {MyIcon} from '@/utils/icon-ant';
  import VXETable from "vxe-table";
  import {findPage,runSAPCallKanBanTop1, runSAPCallKanBan} from "@/services/callMaterialService/callKanban.js";
  import {mapState} from "vuex";
  import XEUtils from "xe-utils";

  export default {
    name: "callKanban",
    i18n: require("./i18n"),
    components: {MyIcon,callKanbanLog},

    /* 权限校验注入设置 */
    authorize: {
      runCallKanbanEvent: 'callKanBan'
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
          params: {
            rangeDate: []
          },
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
          return this.$t('wait')
        }else if(value === 2){
          return this.$t('running')
        }else if(value === 3){
          return this.$t('success')
        }else if(value === 4){
          return this.$t('fail')
        }else if(value === 5){
          return this.$t('cancel')
        }else{
          return "Unknown"
        }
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
        const queryTime = XEUtils.isArray(this.tablePage.params.rangeDate) ?
            {'startCreateTime': this.tablePage.params.rangeDate[0], 'endCreateTime': this.tablePage.params.rangeDate[1] }
            : null;
        const _temp = XEUtils.omit(this.tablePage.params,"rangeDate")
        const params = {'pageNum': this.tablePage.currentPage, 'pageSize': this.tablePage.pageSize,
                          ..._temp,...queryTime};
        debugger
        findPage(params)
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

      showCallKanbanLogEvent(row){
        this.$refs.callKanbanLog.init(row);
      },

      runCallKanbanEvent(row){
        this.loading = true;
        const ids = [row.id]
        runSAPCallKanBanTop1(ids)
            .then((res) => {
              this.loading = false;
              if (res.code === 200) {
                this.reload();
              }
            })
            .catch(() => {
              this.loading = false;
            });
      },

      /* 操作表头 运行SAP看板叫料 */
      async runSAPCallKanBanEvent () {
        const type = await VXETable.modal.confirm(this.$t("runSAPCallMsg"))
        if (type === 'confirm') {
          this.doRunSAPCallKanBan();
        }
      },
      /* 运行SAP看板叫料 */
      doRunSAPCallKanBan(){
        this.loading = true;
        runSAPCallKanBan({'max':10})
            .then((res) => {
              this.loading = false;
              const res_data = res.data;
              if (res_data===true){
                this.getPage();
                VXETable.modal.message({
                  status: "success",
                  content: this.$ta("runSAPCall|success"),
                });
              }else{
                VXETable.modal.message({
                  status: "error",
                  content: this.$ta("runSAPCallErrMsg"),
                });
              }

            })
            .catch((reason) => {
              reason !== undefined
                  ? (this.loading = false)
                  : (this.loading = false);
            });
      }


    },


  }
</script>


<style scoped lang="less">
@import "./index.less";
</style>