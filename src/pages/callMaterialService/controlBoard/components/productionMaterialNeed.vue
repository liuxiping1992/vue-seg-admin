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
      <!-- 数据表格列 - 产线 -->
      <vxe-column field="lineCode" :title="$t('lineCode')" width="150" ></vxe-column>
      <!-- 数据表格列 - 产品总成号码 -->
      <vxe-column field="material" :title="$t('material')" width="150" ></vxe-column>
      <!-- 数据表格列 - 成品产量 -->
      <vxe-column field="quantity" :title="$t('quantity')" width="80" ></vxe-column>
      <!-- 数据表格列 - 类型 -->
      <vxe-column field="type" :title="$t('type')" width="100" >
        <template #default="{ row }">
          <a-tag v-if="row.type===1" color="#aabb0f">{{ formatType(row.type) }}</a-tag>
          <a-tag v-else-if="row.type===2" color="#d58900">{{ formatType(row.type) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatType(row.type) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 状态 -->
      <vxe-column field="state" :title="$t('state')" width="100" >
        <template #default="{ row }">
          <a-tag v-if="row.state===1" color="#aabb0f">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else-if="row.state===2" color="#d58900">{{ formatState(row.state) }}</a-tag>
          <a-tag v-else color="#cb0000">{{ formatState(row.type) }}</a-tag>
        </template>
      </vxe-column>
      <!-- 数据表格列 - 成品产量查询的开始时间 -->
      <vxe-column field="startTime" :title="$t('startTime')" :visible="true"></vxe-column>
      <!-- 数据表格列 - 成品产量查询的结束时间 -->
      <vxe-column field="endTime" :title="$t('endTime')" :visible="true"></vxe-column>
    </vxe-table>
  </div>
</template>

<script>


export default {
  name: "productionMaterialNeed",
  i18n: require("./i18n-productionMaterialNeed"),
  components:{},


  props: {
    height: { requires: true },
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( newVal == null ){
          this.tableData = [];
        }else{
          this.tableData = newVal;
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
    formatType(value){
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
        return this.$t('disUse')
      }else if(value === 2){
        return this.$t('use')
      }else{
        return "Unknown"
      }
    },

    callComponent(row){
      console.log(row)
    }

  },


}
</script>

<style scoped>
.c {
  color: #cb0000;
}
</style>