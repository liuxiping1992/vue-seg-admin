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
      <vxe-column field="lineCode" :title="$t('lineCode')"></vxe-column>
      <!-- 数据表格列 - 零件号码 -->
      <vxe-column field="component" :title="$t('component')"></vxe-column>
      <!-- 数据表格列 - PVB代码 -->
      <vxe-column field="pvbCode" :title="$t('pvbCode')" ></vxe-column>
      <!-- 数据表格列 - 已消耗数量 -->
      <vxe-column field="useCount" :title="$t('useCount')" ></vxe-column>
      <!-- 数据表格列 - 剩余 -->
      <vxe-column field="remainCount" :title="$t('remainCount')" ></vxe-column>
    </vxe-table>
  </div>
</template>

<script>


export default {
  name: "useCount",
  i18n: require("./i18n-useCount"),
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
    callComponent(row){
      console.log(row)
    }

  },


}
</script>

<style scoped>

</style>