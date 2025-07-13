<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">
            {{$t('back')}}
        </a-button>
        <span class="box-card-title">{{ $t('relPvbUserManagement') }}</span>
      </div>

      <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
        <!-- 左侧按钮列表 -->
        <template #buttons>
          <a-space size="middle" style="margin-left: 12px;">

            <!--搜索区 -->
            <!-- PVB代码 -->
            <vxe-input size="mini" v-model="tablePage.params.pvbCode" :placeholder="$ta('please|input|pvbCode')" clearable></vxe-input>

            <!--过滤搜索按钮 -->
            <a-button size="small" type="primary" class="search-btn" @click="searchEvent" icon="search">
              {{ $t('search') }}
            </a-button>
          </a-space>
        </template>

        <!-- 右侧按钮列表 -->
        <template #tools>
          <a-space size="middle" style="margin-right: 12px;">
            <!--保存按钮 -->
            <a-button size="small" type="primary" class="save-btn" @click="saveEvent" icon="save">
              {{ $t('save') }}
            </a-button>
            <!--还原按钮 -->
            <a-button size="small" type="primary" class="revert-btn" @click="revertEvent" icon="undo">
              {{ $t('revert') }}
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
          :loading="loading"
          :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
          :row-config="{ isCurrent: true, isHover: true }"
          :data="tableData"
          :sort-config="{remote: false, trigger:'cell'}"
      >
        <!-- 数据表格列 - 排序 -->
        <vxe-column type="seq" title="No." width="60"></vxe-column>
        <!-- 数据表格列 - PVB代码 -->
        <vxe-column field="pvbCode" :title="$t('pvbCode')" :visible="true"></vxe-column>
        <!-- 数据表格列 - 产线代码 -->
        <vxe-column field="lineCode" :title="$t('lineCode')" :visible="true"></vxe-column>

        <!-- 数据表格列 - 用户服务ID -->
        <vxe-column field="systemUserIds" :title="$t('systemUserId')" :visible="true" :edit-render="{}">
          <template #default="{ row }">
            <span>{{ formatOperatorVos(row.systemUserIds) }}</span>
          </template>
          <template #edit="{ row }">
            <vxe-select
                v-model="row.systemUserIds"
                multiple
                filterable
                transfer
            >
              <vxe-option v-for="item in select.operator.options" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
            </vxe-select>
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
    </el-card>
  </div>
</template>

<script>
import VXETable from "vxe-table";
import {findPage, saveOrUpdateList} from "@/services/callMaterialService/relPvbUser.js";
import {getUserNameSelect} from "@/services/callMaterialService/materialUser";
import {mapState} from "vuex";
import XEUtils from "xe-utils";

export default {
  name: "relPvbUser",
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
      select:{
        operator:{
          options:null,
        }
      }
    }
  },

  created() {
    this.loadUserNameSelectData();
    this.getPage();
  },

  /* 方法集合 */
  methods: {
    /** 返回上一页 **/
    onBackRouter() {
      this.$router.back();
    },

      /* 格式化 设备所关联的操作者 */
      formatOperatorVos(value) {
        const opList = this.select.operator.options;
        let out = "";
        XEUtils.arrayEach(value, (v) => {
          XEUtils.arrayEach(opList, (item) => {
            if( v === item.value ){
              out =  out+item.label+ ", ";
            }
          })
        })
        return out
      },

      loadUserNameSelectData() {
        getUserNameSelect()
            .then((res) => {
              this.select.operator.options = res.data;
            })
            .catch((reason) => {
              console.log(reason);
            });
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
          outData.push( XEUtils.pick(item, ['pvbCode','systemUserIds']) )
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