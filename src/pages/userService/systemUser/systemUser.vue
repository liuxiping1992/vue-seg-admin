<template>
  <div class="new-page2" :style="`min-height: ${pageMinHeight}px`">

    <pop-modal ref="PopModal" @handleChangeOK="handleChangeOK"/>

    <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
      <template #buttons>
        <!--新增用户 按钮 -->
        <a-button size="small" type="text"  @click="openNewUser" v-auth="'add'" >
          <my-icon type="segicon-jia_sekuai"/>{{$t('operation.newUser')}}
        </a-button>

        <!--过滤搜索 -->
        <vxe-input size="mini" type="search" v-model="tablePage.params.userName"  :placeholder="$t('tableRow.userName')" clearable ></vxe-input>
        <vxe-input size="mini" type="search" v-model="tablePage.params.userId" :placeholder="$t('tableRow.userId')" clearable ></vxe-input>
        <vxe-input size="mini" type="search" v-model="tablePage.params.userFullName" :placeholder="$t('tableRow.userFullName')" clearable ></vxe-input>
        <vxe-select size="mini" :placeholder="$t('tableRow.type')" v-model="tablePage.params.type"  clearable >
          <vxe-option v-for="item in formOperation.typeList" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>

        <vxe-select size="mini" :placeholder="$t('tableRow.status')" v-model="tablePage.params.status"  >
          <vxe-option v-for="item in formOperation.statusList" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>

        <!--过滤搜索 -->
        <a-button size="small" type="text"  @click="searchEvent" >
          <my-icon type="segicon-chaxun"/>{{$t('operation.search')}}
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
      :menu-config="{
        header: { options: headerMenus },
        body: { options: bodyMenus },
        visibleMethod,
      }"
      :edit-config="{ trigger: 'click', mode: 'cell', showStatus: true }"
      :row-config="{ isCurrent: true, isHover: true }"
      :data="tableData"
      :sort-config="{remote: true}"
      @menu-click="contextMenuClickEvent"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>

      <!-- 数据表格列 - id -->
      <vxe-column field="id" :title="$t('tableRow.id')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户名 -->
      <vxe-column field="userName" :title="$t('tableRow.userName')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户工号 -->
      <vxe-column field="userId" :title="$t('tableRow.userId')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户姓名 -->
      <vxe-column field="userFullName" :title="$t('tableRow.userFullName')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户登陆密码
      <vxe-column field="password" :title="$t('tableRow.password')" :edit-render="{}" >
        <template #edit="{ row }">
          <vxe-input v-model="row.password" type="text"></vxe-input>
        </template>
      </vxe-column>
      -->

      <!-- 数据表格列 - 用户邮箱 -->
      <vxe-column field="email" :title="$t('tableRow.email')" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户联系电话 -->
      <vxe-column field="phoneNumber" :title="$t('tableRow.phoneNumber')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 用户地址 -->
      <vxe-column field="address" :title="$t('tableRow.address')" :visible="false" :min-width="100"></vxe-column>


      <vxe-column field="type" :title="$t('tableRow.type')" width="100" :min-width="100"></vxe-column>

      <vxe-column field="deptCode" :title="$t('tableRow.deptCode')" :visible="false" :min-width="100"></vxe-column>

      <vxe-column field="deptName" :title="$t('tableRow.deptName')" width="100" :min-width="100"></vxe-column>

      <vxe-column field="costCenter" :title="$t('tableRow.costCenter')" width="100" :min-width="100"></vxe-column>

      <vxe-column field="zjhm" :title="$t('tableRow.zjhm')" :visible="false" :min-width="100"></vxe-column>

      <vxe-column field="leibie" :title="$t('tableRow.leibie')" width="100" :min-width="100"></vxe-column>

      <vxe-column field="joinDate" :title="$t('tableRow.joinDate')" width="110" :min-width="100"></vxe-column>



      <!-- 数据表格列 - 状态：0 正常(默认) 1 已删除 其他数字 其他状态 -->
      <vxe-column field="status" :title="$t('tableRow.status')" width="100" :min-width="100" >
        <template #default="{ row }">
          <span>{{ formatType(row.status) }}</span>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 用户创建时间 -->
      <vxe-column field="createTime" :title="$t('tableRow.createTime')" :visible="false" :min-width="100"></vxe-column>
      <!-- 数据表格列 - 用户修改时间 -->
      <vxe-column field="updateTime" :title="$t('tableRow.updateTime')" :visible="false" :min-width="100"></vxe-column>

      <!-- 数据表格列 - 操作 -->
      <vxe-column :title="$t('operation.operation')" width="450" show-overflow align="center" :min-width="100">
        <template #default="{ row }">

          <a-space size="middle">
            <!--编辑用户 按钮 -->
            <a-button size="small" type="text"  @click="openEditUser(row)"  v-auth="'editUser'">
              <my-icon type="segicon-ceshishenqing"/>{{$t('operation.editUser')}}
            </a-button>

            <!--重置用户密码 按钮 -->
            <a-button size="small" type="text"  @click="openResetPassword(row)"  v-auth="'resetPassword'">
              <my-icon type="segicon-ceshishenqing"/>{{$t('operation.resetPassword')}}
            </a-button>

            <!--重置用户密码 按钮 -->
            <a-button size="small" type="text"  @click="openEditRole(row)"  v-auth="'editRole'">
              <my-icon type="segicon-ceshishenqing"/>{{$t('operation.editRole')}}
            </a-button>

          </a-space>

        </template>
      </vxe-column>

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

import {findPage} from "@/services/userService/systemUser.js";
import {popModalStatus} from "./components/popModal.js";
import PopModal from  "./components/PopModal.vue"

export default {
  name: "systemUser",
  i18n: require("./i18n"),
  components: {MyIcon,PopModal},

  /* 权限校验注入设置 */
  authorize: {
    openEditUser: 'editUser',
    openResetPassword: 'resetPassword',
    openEditRole: 'editRole',
  },

  /* Model : 数据 */
  data() {
    return {
      // 表格操作的数据
      formOperation: {
        statusList: [
          { label: this.$t("rowFormat.status.all"), value: null },
          { label: this.$t("rowFormat.status.normal"), value: 0 },
          { label: this.$t("rowFormat.status.deleted"), value: 1 },
        ],
        typeList: [
          { label: "默认", value: "default" },
          { label: "仅AD域账号", value: "NT" },
          { label: "仅劳勤账号", value: "WTS" },
          { label: "AD域合并劳勤账号", value: "NTWTS" },
        ],

      },
      // 右击菜单-表格头部
      headerMenus: [
        [
          {
            code: "RightClick_reloadTable",
            name: this.$t("tableMenu.reloadTable"),
            disabled: false,
          },
          {
            code: "RightClick_hideColumn",
            name: this.$t("tableMenu.hideColumn"),
            disabled: false,
          },
          {
            code: "RightClick_showDefaultColumn",
            name: this.$t("tableMenu.showDefaultColumn"),
            disabled: false,
          },
        ],
      ],
      // 右击菜单-表格主体
      bodyMenus: [
        [
          {
            code: "RightClick_reloadTable",
            name: this.$t("tableMenu.reloadTable"),
            disabled: false,
          },
          {
            code: "RightClick_openNewUser",
            name: this.$t("operation.newUser"),
            disabled: false,
          },
          {
            code: "RightClick_openEditUser",
            name: this.$t("operation.editUser"),
            disabled: false,
          },
          {
            code: "RightClick_openResetPassword",
            name: this.$t("operation.resetPassword"),
            disabled: false,
          },
        ],
      ],

      loading: false,
      // 表格数据
      tableData: [],
      // 表格分页
      tablePage: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
        params: {
          'userName':null,
          'userId':null,
          'userFullName':null,
          'type': null,
          'status': null,
        },
      },

    };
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

    /* 格式化 状态列 */
    formatType(value) {
      if (value === 0) {
        return this.$t("rowFormat.status.normal");
      }
      if (value === 1) {
        return this.$t("rowFormat.status.deleted");
      }
      return "";
    },


    /* 右键菜单前的显示过滤 */
    visibleMethod({ row, type }) {
      let xTable = this.$refs.xTable;
      if (type === "body") {
        this.bodyMenus.forEach((list) => {
          list.forEach((item) => {
            if (["expand", "contract"].includes(item.code)) {
              if (row.hasChild) {
                let isExpand = xTable.isTreeExpandByRow(row);
                item.disabled = ["expand"].includes(item.code)
                    ? isExpand
                    : !isExpand;
              } else {
                item.disabled = true;
              }
            }
          });
        });
      }
      return true;
    },

    /* 点击快捷菜单时会触发该事件 */
    contextMenuClickEvent({ menu, row, column }) {
      let xTable = this.$refs.xTable;
      switch (menu.code) {
        //表格头部-右击 - 隐藏列
        case "RightClick_hideColumn":
          xTable.hideColumn(column);
          break;

        //表格头部-右击 - 显示默认列
        case "RightClick_showDefaultColumn":
          xTable.resetColumn();
          break;

        //表格主体-右击 - 刷新表格
        case "RightClick_reloadTable":
          this.reload();
          break;

        //表格主体-右击 - 打开创建新用户
        case "RightClick_openNewUser":
          this.openNewUser();
          break;

        //表格主体-右击 - 打开编辑用户
        case "RightClick_openEditUser":
          this.openEditUser(row);
          break;

        //表格主体-右击 - 打开重置用户密码
        case "RightClick_openResetPassword":
          this.openResetPassword(row);
          break;
      }
    },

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
        'userName':null,
        'userId':null,
        'userFullName':null,
        'status': null,
      }
    },

    /* 打开创建新用户 弹窗 */
    openNewUser() {
      this.$refs.PopModal.init(popModalStatus.USERINFO, null );
    },
    /* 打开编辑用户 弹窗 */
    openEditUser(row) {
      this.$refs.PopModal.init(popModalStatus.USERINFO, row );
    },
    /* 打开重置用户密码 弹窗 */
    openResetPassword(row){
      this.$refs.PopModal.init(popModalStatus.RESETPASSWORD, row );
    },
    /* 打开角色编辑 弹窗 */
    openEditRole(row){
      this.$refs.PopModal.init(popModalStatus.ROLEINFO, row );
    },
    /* 关闭弹窗的回调 */
    handleChangeOK(isSaveOk){
      if(isSaveOk) {
        this.searchEvent(); //搜索事件
      }
    },
























  },
};
</script>


  <style scoped lang="less">
/* 导入样式 */
@import "index";
</style>
