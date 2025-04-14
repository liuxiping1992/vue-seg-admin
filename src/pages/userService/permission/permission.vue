<template>
  <div class="new-page2" :style="`min-height: ${pageMinHeight}px`">

    <pop-modal ref="PopModal" @handleChangeOK="handleChangeOK"/>

    <div class="table-head">
      <vxe-toolbar :refresh="{ query: reload }" export custom>
        <template #buttons>

          <!--新增用户 按钮 -->
          <a-button size="small" type="text"  @click="createMenu" v-auth="'add'" >
            <my-icon type="segicon-jia_sekuai"/>{{$ta('operation.create|rowFormat.type.menu')}}
          </a-button>

        </template>
      </vxe-toolbar>
    </div>

    <vxe-table
      stripe
      border
      resizable
      show-overflow
      keep-source
      ref="xTable"
      header-align="center"
      :print-config="{}"
      :export-config="{}"
      :loading="loading"
      :tree-config="{
        transform: true,
        expandAll: true,
        rowField: 'id',
        parentField: 'parentId',
      }"
      :menu-config="{
        header: { options: headerMenus },
        body: { options: bodyMenus },
        visibleMethod,
      }"
      :edit-config="{ trigger: 'click', mode: 'cell', showStatus: true }"
      :data="tableData"
      @menu-click="contextMenuClickEvent"
    >

      <!-- 树形结构-->
      <vxe-colgroup :title="$t('tableRow.treeStructure')" >
        <!-- id-->
        <vxe-column field="id" :title="$t('tableRow.id')" :visible="false" ></vxe-column>
        <!-- 父id-->
        <vxe-column field="parentId" :title="$t('tableRow.parentId')" :visible="false" ></vxe-column>
      </vxe-colgroup>

      <!-- 路由信息 -->
      <vxe-colgroup :title="$t('tableRow.routerInfo')" >
        <!-- 路由-->
        <vxe-column field="router" :title="$t('tableRow.router')" tree-node :min-width="100"></vxe-column>
        <!-- 菜单中文名称 -->
        <vxe-column field="name" :title="$t('tableRow.name')" :min-width="100"></vxe-column>
        <!-- 排序-->
        <vxe-column field="sort" :title="$t('tableRow.sort')" align="center" :min-width="80"></vxe-column>
        <!-- 类型-->
        <vxe-column field="type" :title="$t('tableRow.type')" align="center" :min-width="80">
          <template #default="{ row }">
            <!-- 菜单 -->
            <div v-if="row.type === 0 && row.parentId === '0' ">
              <vxe-button status="primary" size="mini" :content="$t('rowFormat.type.menu')" disabled ></vxe-button>
            </div>
            <!-- 页面 -->
            <div v-else-if="row.type === 0 && row.parentId !== '0' ">
              <vxe-button status="success" size="mini" :content="$t('rowFormat.type.page')" disabled ></vxe-button>
            </div>
            <!-- 按钮权限 -->
            <div v-else-if="row.type === 1 ">
              <vxe-button status="info" size="mini" :content="$t('rowFormat.type.buttonAuthority')" round disabled ></vxe-button>
            </div>
            <!-- 错误 -->
            <div v-else>
              <vxe-button status="danger" size="mini" :content="$t('rowFormat.type.Error')" disabled ></vxe-button>
            </div>
          </template>
        </vxe-column>
        <!-- URL链接地址 -->
        <vxe-column field="path" :title="$t('tableRow.path')" :min-width="100"></vxe-column>
        <!-- 菜单图标样式 -->
        <vxe-column field="icon" :title="$t('tableRow.icon')" :visible="false" :min-width="100"></vxe-column>
        <!-- 权限许可 -->
        <vxe-column field="permission" :title="$t('tableRow.permission')" :min-width="100">
        </vxe-column>
        <!-- 忽略此路由 -->
        <vxe-column field="invisible" :title="$t('tableRow.invisible')" align="center" :min-width="100">
          <template #default="{ row }">
            <vxe-switch v-model="row.invisible" open-label="是" close-label="否" disabled ></vxe-switch>
          </template>
        </vxe-column>
      </vxe-colgroup>
      <!-- 描述 -->
      <vxe-column field="remark" :title="$t('tableRow.remark')" :min-width="100"></vxe-column>

      <vxe-column field="createTime" :title="$t('tableRow.createTime')" :visible="false" :min-width="100"></vxe-column>
      <vxe-column field="updateTime" :title="$t('tableRow.updateTime')" :visible="false" :min-width="100"></vxe-column>

      <vxe-column title="操作" :min-width="400">
        <template #default="{ row }">

          <!-- 菜单 -->
          <a-space size="middle" v-if="row.type === 0 && row.parentId === '0' ">
            <!-- 编辑菜单 -->
            <a-button size="small" type="text"  @click="editMenu(row)" v-auth="'edit'" >
              <my-icon type="segicon-ceshishenqing"/>{{$ta('operation.edit|rowFormat.type.menu')}}
            </a-button>
            <!-- 创建页面 -->
            <a-button size="small" type="text"  @click="createPage(row)" v-auth="'add'" >
              <my-icon type="segicon-ceshishenqing"/>{{$ta('operation.create|rowFormat.type.page')}}
            </a-button>
          </a-space>

          <!-- 页面 -->
          <a-space size="middle" v-else-if="row.type === 0 && row.parentId !== '0' ">
            <!-- 编辑页面 -->
            <a-button size="small" type="text"  @click="editPage(row)" v-auth="'edit'">
              <my-icon type="segicon-ceshishenqing"/>{{$ta('operation.edit|rowFormat.type.page')}}
            </a-button>
          </a-space>
          <!-- 错误 -->
          <a-space size="middle" v-else>
            <vxe-button status="danger" size="mini" :content="$t('rowFormat.type.error')" disabled ></vxe-button>
          </a-space>

        </template>
      </vxe-column>

    </vxe-table>
  </div>
</template>

<script>
import { mapState } from "vuex";
import {VXETable} from "vxe-table";
import {MyIcon} from '@/utils/icon-ant';

import { findAllMenuRouting} from "@/services/userService/permission.js";
import {permissionInfoStatus, popModalStatus} from "./components/popModal.js";
import PopModal from  "./components/PopModal.vue"

export default {
  name: "permission",
  i18n: require("./i18n"),
  components: {MyIcon,PopModal},

  /* 权限校验注入设置 */
  authorize: {
    createMenu: 'add',    // 创建菜单
    editMenu: 'edit',     // 编辑菜单
    createPage: 'add',    // 创建页面
    editPage: 'edit',     // 编辑页面
  },

  /* Model : 数据 */
  data() {
    return {

      // 右击菜单-表格头部
      headerMenus: [
        [
          //展开所有
          {
            code: "RightClick_setAllTreeExpand",
            name: this.$t("operation.setAllTreeExpand"),
            disabled: false,
          },
          //关闭所有
          {
            code: "RightClick_clearTreeExpand",
            name: this.$t("operation.clearTreeExpand"),
            disabled: false,
          },
          //刷新表格
          {
            code: "RightClick_reloadTable",
            name: this.$t("operation.reloadTable"),
            disabled: false,
          },
          //隐藏列
          {
            code: "RightClick_hideColumn",
            name: this.$t("operation.hideColumn"),
            disabled: false,
          },
          //显示默认列
          {
            code: "RightClick_showDefaultColumn",
            name: this.$t("operation.showDefaultColumn"),
            disabled: false,
          },
        ],
      ],
      // 右击菜单-表格主体
      bodyMenus: [
        [
          //刷新表格
          {
            code: "RightClick_reloadTable",
            name: this.$t("operation.reloadTable"),
            disabled: false,
          },
          //创建菜单
          {
            code: "RightClick_createMenu",
            name: this.$ta('operation.create|rowFormat.type.menu'),
            disabled: false,
          },
          //编辑菜单
          {
            code: "RightClick_editMenu",
            name: this.$ta('operation.edit|rowFormat.type.menu'),
            disabled: false,
          },
          //创建页面
          {
            code: "RightClick_createPage",
            name: this.$ta('operation.create|rowFormat.type.page'),
            disabled: false,
          },
          //编辑页面
          {
            code: "RightClick_editPage",
            name: this.$ta('operation.edit|rowFormat.type.page'),
            disabled: false,
          },
        ],
      ],

      loading: false,
      // 表格数据
      tableData: [],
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


    /* 右键菜单前的显示过滤 */
    visibleMethod({ row, type }) {
      console.log(row)
      if (type === "body") {
        this.bodyMenus.forEach((list) => {
          list.forEach((item) => {
            item.disabled = true;  //  先关闭一下所有的显示
            //菜单
            if( row.parentId === '0' ){
              if ( item.code === 'RightClick_reloadTable'       // 刷新表格
                  || item.code === 'RightClick_createMenu'      // 创建菜单
                  || item.code === 'RightClick_editMenu'        // 编辑菜单
                  || item.code === 'RightClick_createPage'      // 创建页面
              ){
                item.disabled = false;
              }
            }
            // 页面
            if( row.parentId !== '0' ){
              if ( item.code === 'RightClick_reloadTable'       // 刷新表格
                  || item.code === 'RightClick_editPage'         // 编辑页面
              ){
                item.disabled = false;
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
      console.log(row)
      switch (menu.code) {

        //表格头部-右击 - 展开所有
        case "RightClick_setAllTreeExpand":
          this.setAllTreeExpand();
          break;

        //表格头部-右击 - 关闭所有
        case "RightClick_clearTreeExpand":
          this.clearTreeExpand();
          break;

        //表格头部-右击 - 隐藏列
        case "RightClick_hideColumn":
          xTable.hideColumn(column);
          break;

        //表格头部-右击 - 取消所有隐藏列
        case "RightClick_showAllColumn":
          xTable.resetColumn();
          break;

        //表格头部-表格主体-右击 - 刷新表格
        case "RightClick_reloadTable":
          this.reload();
          break;


        //表格头部-表格主体-右击 - 创建菜单
        case "RightClick_createMenu":
          this.createMenu();
          break;

        //表格头部-表格主体-右击 - 编辑菜单
        case "RightClick_editMenu":
          this.editMenu(row);
          break;

        //表格头部-表格主体-右击 - 创建页面
        case "RightClick_createPage":
          this.createPage(row);
          break;

        //表格头部-表格主体-右击 - 编辑页面
        case "RightClick_editPage":
          this.editPage(row);
          break;
      }
    },



    /* 获得数据清单 */
    findList() {
      this.loading = true;
      findAllMenuRouting()
        .then((res) => {
          this.tableData = res.data;
          this.loading = false;
          this.setAllTreeExpand();      // 展开所有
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
      $table.clearAll(); // 清除所有状态
      return this.findList();
    },

    /* 展开所有 */
    setAllTreeExpand() {
      const $table = this.$refs.xTable;
      $table.setAllTreeExpand(true);
    },

    /* 关闭所有 */
    clearTreeExpand() {
      const $table = this.$refs.xTable;
      $table.clearTreeExpand();
    },


    /* 创建菜单 */
    createMenu(){
      this.$refs.PopModal.init(popModalStatus.PERMISSIONINFO, null, permissionInfoStatus.CREATEMENU );
    },
    /* 编辑菜单 */
    editMenu(row){
      this.$refs.PopModal.init(popModalStatus.PERMISSIONINFO, row, permissionInfoStatus.EDITMENU );
    },

    /* 创建页面 */
    createPage(row){
      this.$refs.PopModal.init(popModalStatus.PERMISSIONINFO, row, permissionInfoStatus.CREATEPAGE );
    },
    /* 编辑页面 */
    editPage(row){
      this.$refs.PopModal.init(popModalStatus.PERMISSIONINFO, row, permissionInfoStatus.EDITPAGE );
    },
    /* 关闭弹窗的回调 */
    handleChangeOK(isSaveOk){
      if(isSaveOk) {
        this.reload(); //重新加载
      }
    },







  },
};
</script>


<style scoped lang="less">
/* 导入样式 */
@import "index";
</style>

