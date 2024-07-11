<template>
  <div>

    <vxe-table
        border
        :max-height="tableHeight"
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
        :data="formData.sourceTableData"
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

    <a-form-model
        style="max-width: 500px; margin: 0px auto 0;"
        ref="step2form"
        :model="formData"
        :label-col="labelCol"
        :wrapper-col="wrapperCol"
    >
      <!-- 上一步 下一步 按钮 -->
      <a-form-item :wrapperCol="{span: 17, offset: 7}" >
        <a-button type="primary" @click="nextStep">{{$t('nextStep')}}</a-button>
        <a-button style="margin-left: 8px" @click="prevStep">{{$t('preStep')}}</a-button>
      </a-form-item>
    </a-form-model>

  </div>
</template>

<script>

import VXETable from "vxe-table";
import XEUtils from "xe-utils";
import {findAvailabilityStaticMaterialList} from "@/services/callMaterialService/generalManage";
import {mapState} from "vuex";
export default {
  name: 'Step2',
  i18n: require('./i18n'),
  components: {},
  props: ['formData'],

  data () {
    return {
      loading: false,
      tableData: [],
      activeOptions: [
        {'label': this.$t('call'),'value':0},
        {'label': this.$t('disCall'),'value':1}
      ],
      labelCol: { span: 7 },
      wrapperCol: { span: 17 },
    }
  },

  computed: {
    ...mapState('setting', ['pageMinHeight']),
    tableHeight() {
      return this.pageMinHeight ? this.pageMinHeight-200 + 'px' : '100vh'
    },
  },
  watch: {
    // 监控 接收到的 表格数据
    formData: {
      handler(newVal) {
        if(newVal.loadSource === true ){ debugger
          this.getPage();
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    // 下一步
    nextStep () {
      this.tableDataCollation();
      this.$refs.step2form.validate(valid => {
        if (valid) {
          this.$emit('nextStep')
        } else {
          return false;
        }
      });
    },
    prevStep () {
      this.$emit('prevStep')
    },


    /* 格式化显示 active 字段 */
    formatActive (value) {
      if (value === "0" || value === 0 ) { return this.$t("call") }
      if (value === "1" || value === 1 ) { return this.$t("disCall") }
      return this.$t("unknown")
    },

    /*格式化看板信息*/
    formatBaseKanbanInfoVOs (values) {
      let _values = [];
      XEUtils.lastEach(values, (item) => {
        let _item = XEUtils.destructuring({kanbanCode:null,component:null,pvbCode:null,quantity:null}, item) ;
        _values.push(_item);
      })
      return _values
    },

    /* 获得数据清单 */
    getPage() {
      this.loading = true;
      this.formData.loadSource = false;
      this.formData.targetTableData = [];
      this.formData.sourceTableData = [];
      const hasLineCode = XEUtils.has(this.formData, 'lineCode')
      const hasMaterial = XEUtils.get(this.formData, 'material')
      if( hasLineCode && hasMaterial){
        findAvailabilityStaticMaterialList({'lineCode':this.formData.lineCode, 'material':this.formData.material})
            .then((res) => {
              const res_data = res.data;
              this.formData.sourceTableData = res_data;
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
      }else{
        VXETable.modal.message({
          status: "error",
          content: this.$ta("load|data|err"),
        });
      }


    },

    /* 给行附加样式 */
    rowStyle ({ row}) {
      const _active = XEUtils.get(row, 'active');
      const _kanbanCount = XEUtils.get(row, 'kanbanCount');
      if(_active === 1 || _kanbanCount === 0 ){
        return {backgroundColor: '#7C8B9C',color: '#ffffff'}
      }else if(_active === 0 && _kanbanCount > 0 ){
        return {backgroundColor: '#009164',color: '#ffffff'}
      }
    },

    /* 表格数据整理 */
    tableDataCollation(){
      const $table = this.$refs.xTable;
      const tableData = $table.getTableData();
      let outData = [];
      XEUtils.arrayEach(tableData.fullData, (item) => {
        if(item.active === 0 && item.kanbanCount > 0){
          outData.push( XEUtils.omit(item, ['createTime','updateTime','_X_ROW_KEY']) )
        }
      });
      this.formData.targetTableData = outData;
    },


  }
}
</script>

<style lang="less" scoped>
</style>
