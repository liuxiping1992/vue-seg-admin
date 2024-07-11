<template>
  <div>
    <vxe-table
        border
        resizable
        show-overflow
        keep-source
        ref="xTable"
        size="small"
        align="center"
        :height="this.height"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="tableData"
        :sort-config="{remote: false, trigger:'cell'}"
    >
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - 零件号码 -->
      <vxe-column field="component" :title="$t('component')"></vxe-column>
      <!-- 数据表格列 - PVB代码 -->
      <vxe-column field="pvbCode" :title="$t('pvbCode')" ></vxe-column>
      <!-- 数据表格列 - 状态 -->
      <vxe-column field="state" :title="$t('state')" width="100px">
        <template #default="{ row }">
          <a-tag v-if="row.state===1" color="#CD9B1D">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else-if="row.state===2" color="#9ACD32">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else-if="row.state===3" color="#008000">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else-if="row.state===4" color="#B22222">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else-if="row.state===5" color="#696969">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatState(row.state) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 叫料方式 -->
      <vxe-column field="callType" :title="$t('callType')" width="100px">
        <template #default="{ row }">
          <a-tag v-if="row.callType===1" color="#9ACD32">{{ formatCallType(row.callType) }}</a-tag>
          <a-tag v-else-if="row.callType===2" color="#CD9B1D">{{ formatCallType(row.callType) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatCallType(row.callType) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 创建时间 -->
      <vxe-column field="createTime" :title="$t('createTime')" ></vxe-column>
      <!-- 数据表格列 - 操作 -->
      <vxe-column field="operation" :title="$t('operation')" width="250px">
        <template #default="{ row }">
          <vxe-button v-if="row.state===4" type="button" @click="changeStateEvent(row,1)" size="mini">
            <a-icon type="shopping-cart" />
            {{$ta('callAgain')}}
          </vxe-button>
          <vxe-button v-if="row.state===4" type="button" @click="changeStateEvent(row,5)" size="mini">
            <a-icon type="close-circle" />
            {{$ta('callCancel')}}
          </vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script>


import XEUtils from "xe-utils";
import {changeStateTOWait, changeStateTOCancel} from "@/services/callMaterialService/callKanban.js";
import {VXETable} from "vxe-table";
export default {
  name: "callKanBan",
  i18n: require("./i18n-callKanBan"),
  components:{},



  props: {
    height: { requires: true },
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( XEUtils.get(newVal, 'lineMaterialStatus', null) != null ){
          this.lineCode = XEUtils.get(newVal, 'lineMaterialStatus.lineCode',[]);
        }else{
          this.lineCode = '';
        }

        if( XEUtils.get(newVal, 'callKanBan', null) != null  ){
          this.tableData = XEUtils.get(newVal, 'callKanBan',[]);
        }else{
          this.tableData = [];
        }
      },
      deep: true,
      immediate: true,
    },
  },

  data: function () {
    return {
      tableData: [],
    }
  },


  computed:{
  },


  created() {
  },


  methods: {
    formatCallType(value){
      if(value === 1){
        return this.$t('auto')
      }else if(value === 2){
        return this.$t('hand')
      }else{
        return "Unknown"
      }
    },
    formatState(value){
      if(value === 1){
        return this.$t('wait')
      }else if(value === 2){
        return this.$t('running')
      }else if(value === 3){
        return this.$t('success')
      }else if(value === 4){
        return this.$t('fail')
      }else if(value === 5){
        return this.$t('cancel')
      }else{
        return "Unknown"
      }
    },



    async changeStateEvent(row, stateCode){
      if(stateCode === 1){
        const _msg = this.$ta("changeStateToWaitMsg");
        const type = await VXETable.modal.confirm(_msg);
        if (type === 'confirm') {
          this.changeStateTOWaitEvent(row);
        }
      }
      if(stateCode === 5){
        const _msg = this.$ta("changeStateToCancelMsg");
        const type = await VXETable.modal.confirm(_msg);
        if (type === 'confirm') {
          this.changeStateTOCancelEvent(row);
        }
      }
    },

    changeStateTOWaitEvent(row){
      let _sendData = [XEUtils.get(row, 'id',null)];
      const _lineCode = this.lineCode;
      changeStateTOWait(_sendData)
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
    changeStateTOCancelEvent(row){
      let _sendData = [XEUtils.get(row, 'id',null)];
      const _lineCode = this.lineCode;
      changeStateTOCancel(_sendData)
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