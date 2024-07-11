<template>
  <div>

    <vxe-table
        border
        resizable
        show-overflow
        keep-source
        align="center"
        ref="MaterialTable"
        size="small"
        height="80"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="MaterialTableData"
        :sort-config="{remote: false, trigger:'cell'}"
    >
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - 工厂代码 -->
      <vxe-column field="plant" :title="$t('plant')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 产线 -->
      <vxe-column field="lineCode" :title="$t('lineCode')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 有效物料看板信息缓存表ID -->
      <vxe-column field="dataJsonID" :title="$t('dataJsonID')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 总成号 -->
      <vxe-column field="material" :title="$t('material')"></vxe-column>
      <!-- 数据表格列 - 数量 -->
      <vxe-column field="quantity" :title="$t('quantity')" :edit-render="{}" width="80" >
        <template #default="{ row }">
          <vxe-input v-model="row.quantity" type="number" min="1" max="100"></vxe-input>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 操作 -->
      <vxe-column field="operation" :title="$t('operation')">
        <template #default="{ row }">
          <vxe-button type="button" @click="callMaterial(row)">
            <a-icon type="shopping" />
            {{$ta('add')}}
          </vxe-button>
        </template>
      </vxe-column>
    </vxe-table>

    <vxe-table
        border
        resizable
        show-overflow
        keep-source
        align="center"
        ref="BomTable"
        size="small"
        :height="this.height"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="BomTableData"
        :sort-config="{remote: false, trigger:'cell'}"
        style="padding-top: 10px"
    >
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - 总成号 -->
      <vxe-column field="material" :title="$t('material')"></vxe-column>
      <!-- 数据表格列 - 组件 -->
      <vxe-column field="component" :title="$t('component')"></vxe-column>
      <!-- 数据表格列 - 数量 -->
      <vxe-column field="quantity" :title="$t('quantity')" width="80"></vxe-column>
      <!-- 数据表格列 - 操作 -->
      <vxe-column field="operation" :title="$t('operation')">
        <template #default="{ row }">
          <vxe-button type="button" @click="callComponent(row)">
            <a-icon type="shopping-cart" />
            {{$ta('call')}}
          </vxe-button>
        </template>
      </vxe-column>
    </vxe-table>

  </div>
</template>

<script>
import {addProductionMaterialNeed} from "@/services/callMaterialService/productionMaterialNeed.js";
import {addCallKanban} from "@/services/callMaterialService/callKanban.js";
import { VXETable } from 'vxe-table'
import XEUtils from "xe-utils";
export default {
  name: "productionBOM",
  i18n: require("./i18n-productionBOM"),
  components:{},


  props: {
    height: { requires: true },
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( XEUtils.get(newVal, 'productionBOM', null) != null ){
          this.lineCode = XEUtils.get(newVal, 'lineMaterialStatus.lineCode',[]);
          this.MaterialTableData = [{
            'plant': XEUtils.get(newVal, 'productionBOM.0.plant',[]),
            'lineCode': XEUtils.get(newVal, 'lineMaterialStatus.lineCode',[]),
            'dataJsonID': XEUtils.get(newVal, 'lineMaterialStatus.dataJsonID',[]),
            'material': XEUtils.get(newVal, 'productionBOM.0.material',[]),
            'quantity': 1
          }];
        }else{
          this.lineCode = '';
          this.MaterialTableData = [];
        }

        if( XEUtils.get(newVal, 'productionBOM', null) != null  ){
          this.BomTableData = XEUtils.get(newVal, 'productionBOM',[]);
        }else{
          this.BomTableData = [];
        }
      },
      deep: true,
      immediate: true,
    },
  },


  data: function () {
    return {
      lineCode: '',
      MaterialTableData: [],
      BomTableData: [],
    }
  },


  computed:{
  },


  created() {
  },


  methods: {

    async callMaterial(row) {
      let _msg = this.$ta("add|  ") + row.material + '\n  '+row.quantity + ' PCS'+ this.$ta("  |to|productionMaterialNeed");
      const type = await VXETable.modal.confirm(_msg);
      if (type === 'confirm') {
        // VXETable.modal.message({ content: `点击了 ${type}` })
        this.sendEditByProductionMaterialNeed(row);
      }
    },
    /** 发送数据 **/
    sendEditByProductionMaterialNeed(row){
      let _sendData = {
        'plant': row.plant,
        'lineCode': row.lineCode,
        'material': row.material,
        'dataJsonID': row.dataJsonID,
        'quantity': row.quantity,
      };
      const _lineCode = this.lineCode;
      addProductionMaterialNeed(_sendData)
          .then((res) => {
            if (res.code === 200) {
              this.$message.success(this.$ta('save|success'),2);
              setTimeout(() => {
                this.$emit('okHandleLineChangeEvent', _lineCode);
              }, 1);
            }
          })
          .catch(() => {
            this.$message.error(this.$ta('save|err'),2);
          });
    },





    async callComponent(row){
      let _msg = this.$ta("add|  ") + row.component + '\n  '+'1'+this.$ta("sheet|kanBan|  |to|callKanBan");
      const type = await VXETable.modal.confirm(_msg);
      if (type === 'confirm') {
        // VXETable.modal.message({ content: `点击了 ${type}` })
        this.sendEditByCallKanban(row);
      }
    },
    /** 发送数据 **/
    sendEditByCallKanban(row){ debugger
      let _sendData = {
        'plant': row.plant,
        'component': row.component,
        'pvbCode': XEUtils.get(row, 'baseKanbanInfoVOs.0.pvbCode',null),
      };
      const _lineCode = this.lineCode;
      addCallKanban(_sendData)
          .then((res) => {
            if (res.code === 200) {
              this.$message.success(this.$ta('save|success'),2);
              setTimeout(() => {
                this.$emit('okHandleLineChangeEvent', _lineCode);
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

<style scoped>

</style>