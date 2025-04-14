<template>
  <div class="new-page2" :style="`min-height: ${pageMinHeight}px`">


    <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
      <template #buttons>



          <a-button size="small" type="text"  @click="refresWTS"  v-auth="'edit'"  >
            <my-icon type="segicon-charulianjie"/>{{$t('tableMenu.refresWTS')}}
          </a-button>

          <a-button size="small" type="text"  @click="refresLDAPWTS"  v-auth="'edit'"  >
            <my-icon type="segicon-charulianjie"/>{{$t('tableMenu.refresLDAPWTS')}}
          </a-button>


          <!--过滤搜索 -->
          <vxe-input size="mini" v-model="tablePage.params.userCode"  :placeholder="$t('tableRow.userCode')" ></vxe-input>
          <vxe-input size="mini" v-model="tablePage.params.userName" :placeholder="$t('tableRow.userName')" ></vxe-input>

          <!-- 人员状态 -->
          <vxe-select size="mini" :placeholder="$t('tableRow.userStatus')" v-model="tablePage.params.userStatus"  >
            <vxe-option :value=1 :label="$t('rowFormat.userStatus.normal')"></vxe-option>
            <vxe-option :value=4 :label="$t('rowFormat.userStatus.leave')" ></vxe-option>
            <vxe-option :value=5 :label="$t('rowFormat.userStatus.Unemployed')" ></vxe-option>
          </vxe-select>
          <!-- 员工类别 -->
          <vxe-select size="mini" :placeholder="$t('tableRow.leibie')" v-model="tablePage.params.leibie"  >
            <vxe-option :value=1 :label="$t('rowFormat.leibie.LD')"></vxe-option>
            <vxe-option :value=2 :label="$t('rowFormat.leibie.SL3')"></vxe-option>
            <vxe-option :value=3 :label="$t('rowFormat.leibie.SL2')"></vxe-option>
            <vxe-option :value=4 :label="$t('rowFormat.leibie.SL1')"></vxe-option>
            <vxe-option :value=5 :label="$t('rowFormat.leibie.whiteCollar')"></vxe-option>
            <vxe-option :value=6 :label="$t('rowFormat.leibie.blueCollar')"></vxe-option>
            <vxe-option :value=7 :label="$t('rowFormat.leibie.driver')"></vxe-option>
            <vxe-option :value=8 :label="$t('rowFormat.leibie.expatriateStaff')"></vxe-option>
            <vxe-option :value=9 :label="$t('rowFormat.leibie.retire')"></vxe-option>
            <vxe-option :value=10 :label="$t('rowFormat.leibie.trainee')"></vxe-option>
            <vxe-option :value=11 :label="$t('rowFormat.leibie.foreignEmployees')"></vxe-option>
            <vxe-option :value=12 :label="$t('rowFormat.leibie.expatriates')"></vxe-option>
            <vxe-option :value=13 :label="$t('rowFormat.leibie.employees')"></vxe-option>
          </vxe-select>


          <a-button size="small" type="text"  @click="searchEvent" >
            <my-icon type="segicon-chaxun"/>{{$t('tableMenu.search')}}
          </a-button>

        <!--
        <a-button size="small" type="text"  @click="toggle" v-auth="'delete'" >
          <my-icon type="segicon-baocun"/>{{$t('operation.saveEdit')}}
        </a-button>
        -->
      </template>
    </vxe-toolbar>


    <vxe-table
        border
        resizable
        show-overflow
        keep-source
        ref="xTable"
        :print-config="{}"
        :export-config="{}"
        :loading="loading"
        :edit-config="{ trigger: 'click', mode: 'cell', showStatus: true }"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="tableData"
        :sort-config="{remote: true}"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>

      <!-- 数据表格列 - userUid -->
      <vxe-column field="userUid" :title="$t('tableRow.userUid')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 公司编码 -->
      <vxe-column field="compCode" :title="$t('tableRow.compCode')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 公司名称 -->
      <vxe-column field="compName" :title="$t('tableRow.compName')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 部门编码 -->
      <vxe-column field="deptCode" :title="$t('tableRow.deptCode')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 部门名称 -->
      <vxe-column field="deptName" :title="$t('tableRow.deptName')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 工号 -->
      <vxe-column field="userCode" :title="$t('tableRow.userCode')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 登录名 -->
      <vxe-column field="loginName" :title="$t('tableRow.loginName')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户姓名 -->
      <vxe-column field="userName" :title="$t('tableRow.userName')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 英文名 -->
      <vxe-column field="userNameEn" :title="$t('tableRow.userNameEn')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 人员状态 -->
      <vxe-column field="userStatus" :title="$t('tableRow.userStatus')" :min-width="100">
        <template #default="{ row }">
          <!-- 正常 -->
          <div v-if="row.userStatus === 1">
            <vxe-button status="success" size="mini" :content="$t('rowFormat.userStatus.normal')" disabled ></vxe-button>
          </div>
          <!-- 离职 -->
          <div v-else-if="row.userStatus === 4 ">
            <vxe-button status="primary" size="mini" :content="$t('rowFormat.userStatus.leave')" disabled ></vxe-button>
          </div>
          <!-- 未入职 -->
          <div v-else-if="row.userStatus === 5 ">
            <vxe-button status="info" size="mini" :content="$t('rowFormat.userStatus.Unemployed')" round disabled ></vxe-button>
          </div>
          <!-- 未知 -->
          <div v-else>
            <vxe-button status="danger" size="mini" :content="$t('rowFormat.userStatus.unknown')" disabled ></vxe-button>
          </div>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 性别 -->
      <vxe-column field="sex" :title="$t('tableRow.sex')" :min-width="100">
        <template #default="{ row }">
        <!-- 男 -->
        <div v-if="row.sex === 1">
          {{$t('rowFormat.sex.man')}}
        </div>
        <!-- 女 -->
        <div v-else-if="row.sex === 2 ">
          {{$t('rowFormat.sex.woman')}}
        </div>
        <!-- 未知 -->
        <div v-else>
          {{$t('rowFormat.sex.unknown') + '-' + row.sex}}
        </div>
      </template></vxe-column>

      <!-- 数据表格列 - 证件号 -->
      <vxe-column field="zjhm" :title="$t('tableRow.zjhm')" :min-width="100">
        <template #default="{ row }">
          {{formatzjhm(row.zjhm)}}
        </template>
      </vxe-column>

      <!-- 数据表格列 - 使用_类型 -->
      <vxe-column field="employType" :title="$t('tableRow.employType')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 员工职级 -->
      <vxe-column field="zhiji" :title="$t('tableRow.zhiji')" :min-width="100">
        <template #default="{ row }">
          <!-- 白领 -->
          <div v-if="row.zhiji === '10' ">
            {{$t('rowFormat.zhiji.whiteCollar')}}
          </div>
          <!-- 蓝领 -->
          <div v-else-if="row.zhiji === '20' ">
            {{$t('rowFormat.zhiji.blueCollar')}}
          </div>
          <!-- 未知 -->
          <div v-else>
            {{$t('rowFormat.zhiji.unknown') + '-' + row.zhiji}}
          </div>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 员工类别 -->
      <vxe-column field="leibie" :title="$t('tableRow.leibie')" :min-width="100">
        <template #default="{ row }">
          <!-- LD -->
          <div v-if="row.leibie === 1 ">
            {{$t('rowFormat.leibie.LD')}}
          </div>
          <!-- SL3 -->
          <div v-else-if="row.leibie === 2 ">
            {{$t('rowFormat.leibie.SL3')}}
          </div>
          <!-- SL2 -->
          <div v-else-if="row.leibie === 3 ">
            {{$t('rowFormat.leibie.SL2')}}
          </div>
          <!-- SL1 -->
          <div v-else-if="row.leibie === 4 ">
            {{$t('rowFormat.leibie.SL1')}}
          </div>
          <!-- 白领员工 -->
          <div v-else-if="row.leibie === 5 ">
            {{$t('rowFormat.leibie.whiteCollar')}}
          </div>
          <!-- 蓝领员工 -->
          <div v-else-if="row.leibie === 6 ">
            {{$t('rowFormat.leibie.blueCollar')}}
          </div>
          <!-- 司机 -->
          <div v-else-if="row.leibie === 7 ">
            {{$t('rowFormat.leibie.driver')}}
          </div>
          <!-- 驻外员工 -->
          <div v-else-if="row.leibie === 8 ">
            {{$t('rowFormat.leibie.expatriateStaff')}}
          </div>
          <!-- 退休返聘 -->
          <div v-else-if="row.leibie === 9 ">
            {{$t('rowFormat.leibie.retire')}}
          </div>
          <!-- 实习生 -->
          <div v-else-if="row.leibie === 10 ">
            {{$t('rowFormat.leibie.trainee')}}
          </div>
          <!-- 外籍员工 -->
          <div v-else-if="row.leibie === 11 ">
            {{$t('rowFormat.leibie.foreignEmployees')}}
          </div>
          <!-- 外派员工 -->
          <div v-else-if="row.leibie === 12 ">
            {{$t('rowFormat.leibie.expatriates')}}
          </div>
          <!-- 第三方员工 -->
          <div v-else-if="row.leibie === 13 ">
            {{$t('rowFormat.leibie.employees')}}
          </div>
          <!-- 未知 -->
          <div v-else>
            {{$t('rowFormat.leibie.unknown') + '-' + row.leibie}}
          </div>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 电子邮件 -->
      <vxe-column field="email" :title="$t('tableRow.email')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 是否允许申请 -->
      <vxe-column field="userDef15" :title="$t('tableRow.userDef15')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 入职日期 -->
      <vxe-column field="joinDate" :title="$t('tableRow.joinDate')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 离职日期 -->
      <vxe-column field="fireDate" :title="$t('tableRow.fireDate')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 参加工作日期 -->
      <vxe-column field="goWorkDate" :title="$t('tableRow.goWorkDate')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 开始服务日期 -->
      <vxe-column field="dateZzrq" :title="$t('tableRow.dateZzrq')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 成本中心 -->
      <vxe-column field="costCenter" :title="$t('tableRow.costCenter')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 劳务公司 -->
      <vxe-column field="userDef1" :title="$t('tableRow.userDef1')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 是否考勤 -->
      <vxe-column field="kqRpt" :title="$t('tableRow.kqRpt')" :min-width="100">
        <template #default="{ row }">
          <!-- 否 -->
          <div v-if="row.kqRpt === 0 ">
            {{$t('rowFormat.kqRpt.no')}}
          </div>
          <!-- 是 -->
          <div v-else-if="row.kqRpt === 1 ">
            {{$t('rowFormat.kqRpt.yes')}}
          </div>
          <!-- 未知 -->
          <div v-else>
            {{$t('rowFormat.kqRpt.unknown') + '-' + row.kqRpt}}
          </div>
        </template></vxe-column>

      <!-- 数据表格列 - 考勤代码 -->
      <vxe-column field="sruleCode" :title="$t('tableRow.sruleCode')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 考勤名字 -->
      <vxe-column field="sruleName" :title="$t('tableRow.sruleName')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 离职类型 -->
      <vxe-column field="leaveType" :title="$t('tableRow.leaveType')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 离职原因 -->
      <vxe-column field="reason" :title="$t('tableRow.reason')" :visible="false" :min-width="100"></vxe-column>

    </vxe-table>

    <vxe-pager
        :loading="loading"
        :current-page="tablePage.currentPage"
        :page-size="tablePage.pageSize"
        :total="tablePage.totalResult"
        :page-sizes="[ 10, 20, 100, 1000, { label: $t('tableMenu.allData'), value: -1 }, ]"
        :layouts="[ 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total', ]"
        @page-change="handlePageChange"
    >
    </vxe-pager>

  </div>
</template>

<script>


import {MyIcon} from '@/utils/icon-ant';
import { mapState } from "vuex";
import VXETable from "vxe-table";

import {findPage,linkWTSRefreshAllInfo,pullAndIntegrationAndUpData} from "@/services/userService/wtsUser.js";

export default {
  name: "wtsUser.vue",
  i18n: require("./i18n"),
  components: {MyIcon},

  /* 权限校验注入设置 */
  authorize: {
    // ToDoPermi01: 'permi01',
    // ToDoPermi02: 'permi02',
    // ToDoPermi03: 'permi03',
    // ToDoPermi04: 'permi04',
  },

  /* Model : 数据 */
  data() {
    return {
      loading: false,
      // 表格数据
      tableData: [],
      // 表格分页
      tablePage: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
        params: {
          'userCode':null,
          'userName':null,
          'zjhm':null,
          'leibie':null,
        },
      },
    }
  },


  computed: {
    ...mapState("setting", ["pageMinHeight"]),
    desc() {
      return this.$t("description");
    },
  },

  created() {
    this.findList();
  },

  /* 方法集合 */
  methods: {

    /* 分页设置更改 */
    handlePageChange({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage; // 赋值 第几页
      this.tablePage.pageSize = pageSize; // 赋值 每页数量
      this.findList();
    },

    /* 获得数据清单 */
    findList() {
      this.loading = true;
      findPage(this.tablePage)
          .then((res) => {
            const res_data = res.data;
            this.tablePage.totalResult = res_data.total; // 回传 数据总量
            this.tableData = res_data.records;
            this.loading = false;
            VXETable.modal.message({
              status: "success",
              content: this.$t("msg.loadingDataSuccess"),
            });
          })
          .catch((reason) => {
            reason !== undefined
                ? (this.loading = false)
                : (this.loading = false);
          });
    },

    /* 重新加载 */
    reload() {
      const $table = this.$refs.xTable;
      this.cleanSearch(); // 清除搜索框
      $table.clearAll(); // 清除所有状态
      return this.findList();
    },

    /* 搜索事件 */
    searchEvent(){
      const $table = this.$refs.xTable;
      $table.clearAll(); // 清除所有状态
      return this.findList();
    },

    /* 清除搜索框 */
    cleanSearch(){
      this.tablePage.params = {
        'userCode':null,
        'userName':null,
        'zjhm':null,
        'status': null,
      }
    },


    refresWTS(){
      this.loading = true;
      linkWTSRefreshAllInfo()
          .then((res) => {
            console.log(res);
            this.loading = false;
            VXETable.modal.message({
              status: "success",
              content: this.$t("msg.loadingDataSuccess"),
            });
          })
          .catch((reason) => {
            reason !== undefined
                ? (this.loading = false)
                : (this.loading = false);
          });
    },

    refresLDAPWTS(){
      this.loading = true;
      pullAndIntegrationAndUpData()
          .then((res) => {
            console.log(res);
            this.loading = false;
            VXETable.modal.message({
              status: "success",
              content: this.$t("msg.loadingDataSuccess"),
            });
          })
          .catch((reason) => {
            reason !== undefined
                ? (this.loading = false)
                : (this.loading = false);
          });
    },





    formatzjhm(zjhm){
      //return zjhm.replace(/(.{6}).*(.{4})/, "$1********$2");
      return zjhm.replace(/(.{6}).*/, "$1************");
    }
  },


}
</script>


<style scoped lang="less">
/* 导入样式 */
@import "index";
</style>