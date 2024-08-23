<template>
  <div class="left-chart-1">
    <div class="lc1-header">成功率</div>
    <dv-water-level-pond :config="config" class="lc1-body" />
    <dv-decoration-2 style="height:10px;" />
  </div>
</template>

<script>
import XEUtils from "xe-utils";
export default {
  name: 'LeftChart1',


  props: {
    successRate: { requires: true }
  },


  watch: {
    successRate:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal != null ){
          this.config = {
            data: newVal,
            shape: 'roundRect',
            colors: ['#0e4372', '#00BAFF', '#3DE7C9'],
            waveNum: 3,
            waveHeight: 16,
            waveOpacity: 0.4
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
        data: [0],
        shape: 'roundRect',
        colors: ['#0e4372', '#00BAFF', '#3DE7C9'],
        waveNum: 3,
        waveHeight: 16,
        waveOpacity: 0.4
      },
    }
  }
}
</script>

<style lang="less">
.left-chart-1 {
  width: 100%;
  height: 37%;
  display: flex;
  flex-grow: 0;
  flex-direction: column;
  margin-top: 10px;

  .lc1-header {
    text-align: center;
    height: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 24px;
  }

  .lc1-body {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .lc1-chart {
    flex: 1;
  }
}

</style>
