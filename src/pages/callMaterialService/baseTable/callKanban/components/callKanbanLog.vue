<template>
  <div>
    <a-drawer
        :title="title"
        width="800"
        placement="right"
        :closable="false"
        :visible="showDrawer"
        :after-visible-change="afterVisibleChange"
        @close="onClose"
    >

      <vxe-toolbar perfect custom >
        <!-- 左侧按钮列表 -->
        <template #buttons >
          <a-space size="middle" style="margin-left: 12px;">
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
          keep-source
          ref="statIdxTable"
          :loading="loading"
          :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
          :row-config="{ isCurrent: true, isHover: true }"
          :data="callKanbanLogTableData"
          :sort-config="{remote: false, trigger:'cell'}"
      >
        <!-- 数据表格列 - 排序 -->
        <vxe-column type="seq" title="No." width="60"></vxe-column>
        <!-- 数据表格列 - id -->
        <vxe-column field="id" :title="$t('id')" :visible="false" ></vxe-column>
        <!-- 数据表格列 - 看板叫料的id -->
        <vxe-column field="callId" :title="$t('callId')" :visible="false" ></vxe-column>

        <!-- 数据表格列 - Kanban号 -->
        <vxe-column field="kanbanCode" :title="$t('kanbanCode')" :visible="true" ></vxe-column>
        <!-- 数据表格列 - 自定义代码 -->
        <vxe-column field="code" :title="$t('code')" :visible="true" ></vxe-column>
        <!-- 数据表格列 - SAP反馈信息 -->
        <vxe-column field="msg" :title="$t('msg')" :visible="true" ></vxe-column>
        <!-- 数据表格列 - 创建时间 -->
        <vxe-column field="createTime" :title="$t('createTime')" :visible="true" ></vxe-column>
        <!-- 数据表格列 - 更新时间 -->
        <vxe-column field="updateTime" :title="$t('updateTime')" :visible="false" ></vxe-column>

      </vxe-table>


    </a-drawer>
  </div>
</template>

<script>



import {findList} from "@/services/callMaterialService/callKanbanLog.js";
import VXETable from "vxe-table";

export default {
  name: "callKanbanLog",
  i18n: require("./i18n-callKanbanLog"),
  components:{},

  /* 权限校验注入设置 */
  authorize: {
  },


  data: function () {
    return {
      loading: false,
      callKanbanLogTableData: [],
      showDrawer: false,
      title: '',
      tempCallKanbanId: ''
    }
  },

  computed:{
  },


  methods: {

    init(row){
      this.tempCallKanbanId = row.id;
      this.callKanbanLogTableData = [];
      this.showTitle(row);
      let isGet = this.getPage()
      if( isGet ){
        this.openDrawer();
      }
    },

    /* 标题显示*/
    showTitle(row){
      this.title = row.component;
    },


    /* 重新加载 */
    reload() {
      const $table = this.$refs.statIdxTable;
      $table.clearAll(); // 清除所有状态
      return this.getPage();
    },
    getPage(){
      const callId = this.tempCallKanbanId;
      if( callId ){
        findList({'callId':callId})
            .then((res) => {debugger
              if (res.code === 200) {debugger
                const res_data = res.data;

                this.callKanbanLogTableData = res_data;
                this.loading = false;
                VXETable.modal.message({
                  status: "success",
                  content: this.$ta("load|data|success"),
                });
              }
            })
      }
      return true;
    },













    afterVisibleChange(val) {
      console.log('visible', val);
    },
    openDrawer() {
      this.showDrawer = true;
    },
    onClose() {
      this.showDrawer = false;
    },


  },


}
</script>

<style scoped>
.timeline-p-start {
  margin-block-end:8px;
  color: #4b4949;
}
.timeline-p {
  margin-block-end:4px
}
.timeline-p-end {
  margin-block-end:1px
}

.icon {
  font-size: 20px;
  color: #32699a;
}
</style>