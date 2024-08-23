<template>
  <div class="left-chart-3">
    <div class="lc3-header">看板类型分布情况</div>
    <dv-active-ring-chart
        class="lc3-chart"
        :config="config"
    />
    <dv-decoration-2 style="height:10px;" />
  </div>
</template>

<script>
import XEUtils from "xe-utils";

export default {
  name: 'LeftChart3',



  props: {
    kanBanTypeCount: { requires: true },
  },



  watch: {
    kanBanTypeCount:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal != null ){
          this.config = {
            data: newVal,
            colors: ['#00baff', '#e4ff02'],
            lineWidth: 15,
            radius: '55%',
            activeRadius: '70%',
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
        data: [
          {name: '手动',value: 2},
          {name: '自动',value: 2}
        ],
        colors: ['#00baff', '#e4ff02'],
        lineWidth: 15,
        radius: '55%',
        activeRadius: '70%',
      },
    }
  }
}
</script>

<style lang="less">
.left-chart-3 {
  width: 100%;
  height: 37%;
  display: flex;
  flex-grow: 0;
  flex-direction: column;
  margin-top: 10px;

  .lc3-header {
    text-align: center;
    height: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 24px;
  }

  .lc1-details {
    height: 50px;
    font-size: 16px;
    display: flex;
    align-items: center;
    text-indent: 20px;

    span {
      color: #096dd9;
      font-weight: bold;
      font-size: 35px;
      margin-left: 20px;
    }
  }

  .lc3-chart {
    flex: 1;
  }
}
</style>
