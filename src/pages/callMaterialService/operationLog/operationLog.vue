<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    
    <el-card class="box-card">
        <div slot="header" class="clearfix">
            <a-button shape="round" icon="double-left" @click="onBackRouter" >
                {{$ta('back')}}
            </a-button>
            <span class="box-card-title">{{ $ta('operationLog') }}</span>
        </div>

        <vxe-toolbar perfect :refresh="{ query: reload }" export custom >
      <!-- 左侧按钮列表 -->
      <template #buttons >
        <a-space size="middle" style="margin-left: 12px;">

          <!--搜索区 -->
          <!-- 请求地址 -->
          <vxe-input size="mini" v-model="tablePage.params.requestUrl" :placeholder="$ta('please|input|requestUrl')" clearable></vxe-input>
          <!-- 操作者 -->
          <vxe-input size="mini" v-model="tablePage.params.userName" :placeholder="$ta('please|input|userName')" clearable></vxe-input>

          <!--过滤 时间-->
          <el-date-picker
              v-model="dataPicker.createTime.rangeDate"
              align="right"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :picker-options="dataPicker.createTime.pickerOptions"

              type="daterange"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd HH:mm:ss"
          >
          </el-date-picker>
          <!--过滤搜索按钮 -->
          <a-button size="small" type="primary" class="search-btn" @click="searchEvent" icon="search">
            {{$t('search')}}
          </a-button>
        </a-space>
      </template>

      <!-- 右侧按钮列表 -->
      <template #tools>
        <a-space size="middle" style="margin-right: 12px;" >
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
        :loading="loading"
        :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="tableData"
        :sort-config="{remote: false, trigger:'cell'}"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - 主键ID -->
      <vxe-column field="id" :title="$t('id')" :visible="false" sortable ></vxe-column>
      <!-- 数据表格列 - ip地址
      <vxe-column field="ip" :title="$t('ip')" :visible="true" sortable ></vxe-column>
      -->
      <!-- 数据表格列 - 请求地址 -->
      <vxe-column field="requestUrl" :title="$t('requestUrl')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 执行的方法 -->
      <vxe-column field="method" :title="$t('method')" :visible="true" sortable width="80"></vxe-column>
      <!-- 数据表格列 - 操作结果 -->
      <vxe-column field="result" :title="$t('result')" :visible="true" sortable width="100"></vxe-column>
      <!-- 数据表格列 - 日志描述 -->
      <vxe-column field="content" :title="$t('content')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 请求参数 -->
      <vxe-column field="parameter" :title="$t('parameter')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 返回值 -->
      <vxe-column field="resultValue" :title="$t('resultValue')" :visible="false" sortable ></vxe-column>
      <!-- 数据表格列 - 错误信息 -->
      <vxe-column field="exString" :title="$t('exString')" :visible="false" sortable ></vxe-column>
      <!-- 数据表格列 - 备注 -->
      <vxe-column field="notes" :title="$t('notes')" :visible="false" sortable ></vxe-column>
      <!-- 数据表格列 - 操作者 -->
      <vxe-column field="userName" :title="$t('userName')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 创建时间 -->
      <vxe-column field="createTime" :title="$t('createTime')" :visible="true" sortable ></vxe-column>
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


import VXETable from "vxe-table";
import {findPage} from "@/services/callMaterialService/operationLog.js";
import {mapState} from "vuex";
import XEUtils from "xe-utils";

export default {
  name: "operationLog",
  i18n: require("./i18n"),
  components: {},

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


      dataPicker:{
        createTime:{
          //时间选择快捷操作数据
          pickerOptions: {
            shortcuts: [{
              text: '最近一周',
              onClick(picker) {
                const start = new Date();
                const end = new Date();
                start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                picker.$emit('pick', [start, end]);
              }
            }, {
              text: '最近两周',
              onClick(picker) {
                const start = new Date();
                const end = new Date();
                start.setTime(start.getTime() - 3600 * 1000 * 24 * 14);
                picker.$emit('pick', [start, end]);
              }
            }, {
              text: '最近三周',
              onClick(picker) {
                const start = new Date();
                const end = new Date();
                start.setTime(start.getTime() - 3600 * 1000 * 24 * 21);
                picker.$emit('pick', [start, end]);
              }
            }]
          },
          rangeDate: null,
        }
      },


    }
  },



  created() {
    this.intDatePicker();
    this.getPage();
  },

  /* 方法集合 */
  methods: {

    /** 返回上一页 **/
    onBackRouter() {
        this.$router.back();
    },

    /* 初始化 时间选择框 */
    intDatePicker(){
      this.dataPicker.createTime.rangeDate =[
        XEUtils.toDateString( XEUtils.getWhatDay( new Date(), -7)  ),
        XEUtils.toDateString(new Date),
      ]
    },
    setDatePicker(data,rangeDate,startStr,endStr){
      let _data = XEUtils.omit(data, startStr, endStr);
      if( XEUtils.isArray(rangeDate) ){
        let _startTime = rangeDate[0].substring(0,10) + ' 00:00:00';
        let _endTime = rangeDate[1].substring(0,10) + ' 23:59:59';
        XEUtils.set( _data, startStr, _startTime );
        XEUtils.set( _data, endStr, _endTime );
      }
      return _data;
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
      this.cleanSearch();   // 清除搜索框
      this.intDatePicker(); // 初始化 时间选择框
      $table.clearAll();    // 清除所有状态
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
      /*赋值搜索 创建时间*/
      this.tablePage.params = this.setDatePicker(this.tablePage.params, this.dataPicker.createTime.rangeDate,
          'startCreateTime','endCreateTime');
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