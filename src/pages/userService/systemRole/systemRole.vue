<template>
  <div class="new-page2" :style="`min-height: ${pageMinHeight}px`">

    <pop-modal ref="PopModal" @handleChangeOK="handleChangeOK"/>

    <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
      <template #buttons>
        <!--新增角色 按钮 -->
        <a-button size="small" type="text"  @click="openNewRole" v-auth="'add'" >
          <my-icon type="segicon-jia_sekuai"/>{{$t('operation.newRole')}}
        </a-button>

        <!--过滤搜索 -->
        <vxe-input size="mini" type="search" @keyup="searchEvent" v-model="tablePage.params.roleName"  :placeholder="$t('tableRow.roleName')" ></vxe-input>
        <vxe-input size="mini" type="search" @keyup="searchEvent" v-model="tablePage.params.descriptionZh" :placeholder="$t('tableRow.descriptionZh')" ></vxe-input>
        <vxe-input size="mini" type="search" @keyup="searchEvent" v-model="tablePage.params.descriptionEn" :placeholder="$t('tableRow.descriptionEn')" ></vxe-input>
        <vxe-select size="mini" @change="searchEvent" :placeholder="$t('tableRow.status')" v-model="tablePage.params.status"  >
          <vxe-option v-for="item in formOperation.statusList" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>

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
      <vxe-column field="id" :title="$t('tableRow.id')" :visible="false" ></vxe-column>

      <!-- 数据表格列 - 角色名称 -->
      <vxe-column field="roleName" :title="$t('tableRow.roleName')" >
        <template #edit="{ row }">
          <vxe-input v-model="row.roleName" type="text"></vxe-input>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 状态：0 正常(默认) 1 已删除 其他数字 其他状态 -->
      <vxe-column field="status" :title="$t('status')" width="100" >
        <template #default="{ row }">
          <span>{{ formatType(row.status) }}</span>
        </template>
        <template #edit="{ row }">
          <vxe-select
            v-model="row.status" :placeholder="$t('tableRow.status')" transfer  >
            <vxe-option v-for="item in statusList" :key="item.value" :value="item.value" :label="item.label" ></vxe-option>
            <!-- <vxe-option value=0 :label="$t('menu')" class-name="red"></vxe-option>
            <vxe-option value=1 :label="$t('button')" class-name="red"></vxe-option> -->
          </vxe-select>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 角色中文描述 -->
      <vxe-column field="descriptionZh" :title="$t('tableRow.descriptionZh')" >
        <template #edit="{ row }">
          <vxe-input v-model="row.descriptionZh" type="text"></vxe-input>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 角色英文描述 -->
      <vxe-column field="descriptionEn" :title="$t('tableRow.descriptionEn')" >
        <template #edit="{ row }">
          <vxe-input v-model="row.descriptionEn" type="text"></vxe-input>
        </template>
      </vxe-column>

      <!-- 数据表格列 - 操作 -->
      <vxe-column :title="$t('operation.operation')" width="200" show-overflow align="center">
        <template #default="{ row }">

          <a-space size="middle">
            <!--编辑用户 按钮 -->
            <a-button size="small" type="text"  @click="openEditRole(row)" v-auth="'edit'" >
              <my-icon type="segicon-ceshishenqing"/>{{$t('operation.edit')}}
            </a-button>
            <!--编辑用户权限 按钮 -->
            <a-button size="small" type="text"  @click="openEditAuthority(row)" v-auth="'edit'" >
              <my-icon type="segicon-ceshishenqing"/>{{$t('operation.editPermission')}}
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

import {findPage} from "@/services/userService/systemRole";
import {popModalStatus} from "./components/popModal.js";
import PopModal from  "./components/PopModal.vue"


export default {
  name: "systemRole",
  i18n: require("./i18n"),
  components: {MyIcon,PopModal},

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
      // 表格操作的数据
      formOperation: {
        statusList: [
          { label: this.$t("rowFormat.status.all"), value: null },
          { label: this.$t("rowFormat.status.normal"), value: 0 },
          { label: this.$t("rowFormat.status.deleted"), value: 1 },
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
            code: "RightClick_openNewRole",
            name: this.$t("operation.newRole"),
            disabled: false,
          },
          {
            code: "RightClick_openEditRole",
            name: this.$t("operation.editRole"),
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
          'roleName':null,
          'descriptionZh':null,
          'descriptionEn':null,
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
        case "RightClick_openNewRole":
          this.openNewRole();
          break;

          //表格主体-右击 - 打开编辑用户
        case "RightClick_openEditRole":
          this.openEditRole(row);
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
        'roleName':null,
        'descriptionZh':null,
        'descriptionEn':null,
        'status': null,
      }
    },

    /* 打开创建新角色 */
    openNewRole() {
      //this.$refs.EditRole.init(true, null);
      this.$refs.PopModal.init(popModalStatus.ROLEINFO, null );
    },

    /* 打开编辑角色 */
    openEditRole(row) {
      this.$refs.PopModal.init(popModalStatus.ROLEINFO, row );
    },
    openEditAuthority(row){
      this.$refs.PopModal.init(popModalStatus.AUTHORITY, row );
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

