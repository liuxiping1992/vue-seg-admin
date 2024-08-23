<template>
  <div id="data-view">
    <dv-full-screen-container>

      <!-- 看板头 -->
      <div class="main-header">
        <div class="mh-left"></div>
        <div class="mh-middle">物料看板驾驶舱</div>
        <div class="mh-right" >
          <dv-border-box-2
              style="width: 120px; height: 50px; line-height: 50px; text-align:center;margin-left:200px;" >
            <div @click="onBackRouter()" style="cursor:pointer;">
              综合管理台
            </div>
          </dv-border-box-2>
        </div>
      </div>





      <dv-border-box-1 class="main-container">
        <dv-border-box-3 class="left-chart-container">
          <Left-Chart-1
              :successRate="successRate"
          />
          <Left-Chart-2 />
          <Left-Chart-3
              :kanBanTypeCount="kanBanTypeCount"
          />
        </dv-border-box-3>
        <div class="right-main-container">
          <div class="rmc-top-container">
            <dv-border-box-3 class="rmctc-left-container">
              <Center-Cmp
                  :kanBanTotal="kanBanTotal"
                  :kanBanStatusCount="kanBanStatusCount"
              />
            </dv-border-box-3>
            <div class="rmctc-right-container">
              <dv-border-box-8 class="rmctc-chart-1">
                <Right-Chart-1
                    :dayKanBanStatusCount="dayKanBanStatusCount"
                />
              </dv-border-box-8>
              <dv-border-box-8 class="rmctc-chart-2" :reverse="true">
                <Right-Chart-2
                    :lineUse="lineUse"
                    :lineTotal="lineTotal"
                />
              </dv-border-box-8>
            </div>
          </div>
          <dv-border-box-4 class="rmc-bottom-container" v-show="true">
            <Bottom-Charts
                :tableList="tableList"
            />
          </dv-border-box-4>
        </div>
      </dv-border-box-1>

    </dv-full-screen-container>

  </div>
</template>

<script>


import LeftChart1 from './LeftChart1'
import LeftChart2 from './LeftChart2'
import LeftChart3 from './LeftChart3'

import CenterCmp from './CenterCmp'

import RightChart1 from './RightChart1'
import RightChart2 from './RightChart2'

import BottomCharts from './BottomCharts'
import {getCallMaterAnalysis} from "@/services/callMaterialService/generalManage";

export default {
  name: 'analysis',
  components: {LeftChart1,LeftChart2,LeftChart3,CenterCmp,RightChart1,RightChart2,BottomCharts},
  data () {
    return {
      successRate:[1],
      kanBanTypeCount:[
        {name: '手动',value: 2},
        {name: '自动',value: 2}
      ],
      kanBanTotal:4,
      kanBanStatusCount:[
        {name: '等待',value: 1},
        {name: '成功',value: 1},
        {name: '失败',value: 1},
        {name: '取消',value: 1}
      ],
      dayKanBanStatusCount:[
        {name: '等待',value: 1},
        {name: '成功',value: 1},
        {name: '失败',value: 1},
        {name: '取消',value: 1}
      ],
      lineUse:0,
      lineTotal:30,
      tableList:[]
    }
  },

  created() {
    this.loadCallMaterAnalysis();
  },

  /* 方法集合 */
  methods: {
    /** 返回上一页 **/
    onBackRouter() {
      this.$router.back();
    },
    loadCallMaterAnalysis(){
      getCallMaterAnalysis()
          .then((res) => {
            const res_data = res.data;
            this.successRate = res_data.successRate;
            this.kanBanTypeCount = res_data.kanBanTypeCount;
            this.kanBanTotal = res_data.kanBanTotal;
            this.kanBanStatusCount = res_data.kanBanStatusCount;
            this.dayKanBanStatusCount = res_data.dayKanBanStatusCount;
            this.lineUse = res_data.lineUse;
            this.lineTotal = res_data.lineTotal;
            this.tableList = res_data.tableList;
          })
    },
  },

  mounted () {
    const { loadCallMaterAnalysis } = this
    loadCallMaterAnalysis()
    setInterval(loadCallMaterAnalysis, 30000)
  }

}
</script>

<style lang="less">
#data-view {
  width: 100%;
  height: 100%;
  background-color: #030409;
  color: #fff;

  #dv-full-screen-container {
    background-image: url('./img/bg.png');
    background-size: 100% 100%;
    box-shadow: 0 0 3px blue;
    display: flex;
    flex-direction: column;
  }

  .main-header {
    height: 80px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;

    .mh-left {
      font-size: 20px;
      color: rgb(1,134,187);

      a:visited {
        color: rgb(1,134,187);
      }
    }

    .mh-middle {
      font-size: 30px;
    }

    .mh-left, .mh-right {
      width: 450px;
    }
  }

  .main-container {
    height: calc(~"100% - 80px");

    .border-box-content {
      padding: 20px;
      box-sizing: border-box;
      display: flex;
    }
  }

  .left-chart-container {
    width: 22%;
    padding: 10px;
    box-sizing: border-box;

    .border-box-content {
      flex-direction: column;
    }
  }

  .right-main-container {
    width: 78%;
    padding-left: 5px;
    box-sizing: border-box;
  }

  .rmc-top-container {
    height: 65%;
    display: flex;
  }

  .rmctc-left-container {
    width: 65%;
  }

  .rmctc-right-container {
    width: 35%;
  }

  .rmc-bottom-container {
    height: 35%;
  }

  .rmctc-chart-1{
    height: 40%;
  }

  .rmctc-chart-2{
    height: 60%;
  }
}
</style>
