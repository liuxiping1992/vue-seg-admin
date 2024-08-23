<template>
  <div id="scroll-board">
    <dv-scroll-board :config="config" />
  </div>
</template>

<script>
import XEUtils from "xe-utils";

export default {
  name: 'BottomCharts',


  props: {
    tableList: { requires: true },
  },


  watch: {
    tableList:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal != null ){
          this.config = {
            header: ['产线', '当前呼叫状态', '当前生产', '当天生产总数', '当天物料看板数量', '成功率'],
            data: newVal,
            index: true,
            columnWidth: [50, 170, 300],
            align: ['center'],
            rowNum: 7,
            headerBGC: '#0e4372',
            headerHeight: 45,
            oddRowBGC: 'rgba(0, 44, 81, 0.8)',
            evenRowBGC: 'rgba(10, 29, 50, 0.8)'
          }
        }
      },
      deep: true,
      immediate: true,
    },
  },




  data () {
    return {
      config: {
        header: ['产线', '当前呼叫状态', '当前生产', '当天生产总数', '当天物料看板数量', '成功率'],
        data: [
          ["PVS2","PVB-ST11","0","0","0","0%"],
        ],
        index: true,
        columnWidth: [50, 170, 300],
        align: ['center'],
        rowNum: 7,
        headerBGC: '#0e4372',
        headerHeight: 45,
        oddRowBGC: 'rgba(0, 44, 81, 0.8)',
        evenRowBGC: 'rgba(10, 29, 50, 0.8)'
      }
    }
  }
}
</script>

<style lang="less">
#scroll-board {
  width: 100%;
  box-sizing: border-box;
  margin-left: 20px;
  height: 100%;
  overflow: hidden;
}
</style>
