<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">
            {{$t('back')}}
        </a-button>
        <span class="box-card-title">{{ $t('userManagement') }}</span>
      </div>

      <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
      <!-- 左侧按钮列表 -->
      <template #buttons>
        <a-space size="middle" style="margin-left: 12px">
          <!--搜索区 -->
          <!-- 用户姓名 -->
          <vxe-input
            size="mini"
            v-model="tablePage.params.userFullName"
            :placeholder="$ta('please|input|userFullName')"
            clearable
          ></vxe-input>

          <!--过滤搜索按钮 -->
          <a-button size="small" type="primary" class="search-btn" @click="searchEvent" icon="search">
            {{ $t("search") }}
          </a-button>
        </a-space>
      </template>

      <!-- 右侧按钮列表 -->
      <template #tools>
        <a-space size="middle" style="margin-right: 12px">
          <!--新增按钮-->
          <a-button size="small" type="primary" class="add-btn" @click="insertEvent(0)" icon="plus">
            {{ $t("new") }}
          </a-button>
          <!--保存按钮 -->
          <a-button size="small" type="primary" class="save-btn" @click="saveEvent" icon="save">
            {{ $t("save") }}
          </a-button>
          <!--还原按钮 -->
          <a-button size="small" type="primary" class="revert-btn" @click="revertEvent" icon="undo">
            {{ $t("revert") }}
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
      :export-config="{ types: ['csv'], modes: ['current'] }"
      :import-config="{
        types: ['xlsx'],
        remote: true,
        mode: 'insert',
        importMethod: this.importMethod,
      }"
      :loading="loading"
      :edit-config="{ trigger: 'click', mode: 'cell', showStatus: true }"
      :row-config="{ isCurrent: true, isHover: true }"
      :data="tableData"
      :sort-config="{ remote: false, trigger: 'cell' }"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - id -->
      <vxe-column field="id" :title="$t('id')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 用户登录名 -->
      <vxe-column
        field="userName"
        :title="$t('userName')"
        :visible="false"
      ></vxe-column>
      <!-- 数据表格列 - 用户姓名 -->
      <vxe-column
        field="userFullName"
        :title="$t('userFullName')"
        :visible="true"
        :edit-render="{}"
        sortable
      >
        <template #edit="{ row }">
          <select-page
            :userFullName="row.userFullName"
            :temp="row"
            :disabled="row.id !== null"
            @func="loadOperatorBySelect"
          >
          </select-page>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 用户工号 -->
      <vxe-column
        field="userId"
        :title="$t('userId')"
        :visible="true"
      ></vxe-column>
      <!-- 数据表格列 - 电子邮箱 -->
      <vxe-column
        field="email"
        :title="$t('email')"
        :visible="true"
      ></vxe-column>
      <!-- 数据表格列 - 用户类型 -->
      <vxe-column field="type" :title="$t('type')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 部门编码 -->
      <vxe-column
        field="deptCode"
        :title="$t('deptCode')"
        :visible="true"
      ></vxe-column>
      <!-- 数据表格列 - 部门名称 -->
      <vxe-column
        field="deptName"
        :title="$t('deptName')"
        :visible="true"
      ></vxe-column>
      <!-- 数据表格列 - 成本中心 -->
      <vxe-column
        field="costCenter"
        :title="$t('costCenter')"
        :visible="true"
      ></vxe-column>
      </vxe-table>

      <!-- 分页 -->
      <vxe-pager
      :loading="loading"
      :current-page="tablePage.currentPage"
      :page-size="tablePage.pageSize"
      :total="tablePage.totalResult"
      :page-sizes="[
        1,
        2,
        10,
        20,
        100,
        1000,
        { label: $ta('all|data'), value: -1 },
      ]"
      :layouts="[
        'PrevPage',
        'JumpNumber',
        'NextPage',
        'FullJump',
        'Sizes',
        'Total',
      ]"
      @page-change="handlePageChange"
      >
      </vxe-pager>
    </el-card>
  </div>
</template>

<script>
import selectPage from './components/selectPage'
import VXETable from "vxe-table";
import {
  findPage,
  saveOrUpdateList,
  importExcel,
} from "@/services/callMaterialService/materialUser.js";
import { mapState } from "vuex";
import XEUtils from "xe-utils";

export default {
  name: "materialUser",
  i18n: require("./i18n"),
  components: { selectPage },

  /* 权限校验注入设置 */
  authorize: {},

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
    };
  },

  created() {
    this.getPage();
  },

  /* 方法集合 */
  methods: {
    /** 返回上一页 **/
    onBackRouter() {
      this.$router.back();
    },
    /* selectPage的回调 填写操作者数据*/
    loadOperatorBySelect(obj) {
      const _row = obj.temp;
      const _sysUser = XEUtils.omit(obj.sysUser, "_X_ROW_KEY");
      XEUtils.destructuring(_row, _sysUser);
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
    searchEvent() {
      this.tablePage.currentPage = 1;
      const $table = this.$refs.xTable;
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    /* 清除搜索框 */
    cleanSearch() {
      this.tablePage.currentPage = 1;
      this.tablePage.params = {};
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
    async insertEvent(row) {
      const $table = this.$refs.xTable;
      const record = { active: 1 };
      const { row: newRow } = await $table.insertAt(record, row);
      await $table.setActiveCell(newRow, "userFullName");
    },
    /* 操作表头 还原按钮 */
    async revertEvent() {
      const type = await VXETable.modal.confirm(this.$t("revertMsg"));
      const $table = this.$refs.xTable;
      if (type === "confirm") {
        $table.revertData();
      }
    },
    /* 操作表头 保存按钮 */
    async saveEvent() {
      const $table = this.$refs.xTable;
      // 校验
      const errMap = await $table.validate().catch((errMap) => errMap);
      if (errMap) {
        this.$message.error(this.$ta("rule|check|err"), 2);
      } else {
        //const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
        const { insertRecords, updateRecords } = $table.getRecordset();
        const sendDataList = [...insertRecords, ...updateRecords];
        const sendData = this.senDataCollation(sendDataList);
        this.sendEdit(sendData);
      }
    },
    /** 发送数据整理 **/
    senDataCollation(inDatas) {
      let outData = [];
      XEUtils.arrayEach(inDatas, (item) => {
        outData.push(
          XEUtils.omit(item, ["createTime", "updateTime", "_X_ROW_KEY"])
        );
      });
      return outData;
    },
    /** 发送数据 **/
    sendEdit(upList) {
      saveOrUpdateList(upList)
        .then((res) => {
          if (res.code === 200) {
            this.$message.success(this.$ta("save|success"), 2);
            setTimeout(() => {
              this.reload();
            }, 1);
          }
        })
        .catch(() => {
          this.$message.error(this.$ta("save|err"), 2);
        });
    },

    /** 自定义服务端导入 **/
    importMethod({ file, options }) {
      // 处理表单
      const formBody = new FormData();
      formBody.append("file", file);
      // 上传文件
      return importExcel(formBody, options.mode)
        .then((rest) => {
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
        })
        .catch(() => {
          VXETable.modal.message({
            status: "error",
            content: this.$t("msg.importDataFailed"),
          });
        });
    },
  },
};
</script>


<style scoped lang="less">
@import "./index.less";
</style>