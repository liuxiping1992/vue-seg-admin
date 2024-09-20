<template>
  <div class="center-cmp">
    <div class="cc-header">
      <dv-decoration-1 style="width:200px;height:50px;" />
      <div>运行看板总数</div>
      <dv-decoration-1 style="width:200px;height:50px;" />
    </div>

    <div class="cc-details">
      <div class="card">{{parseInt((total/100000000)%10)}}</div>
      <div class="card">{{parseInt((total/10000000)%10)}}</div>
      <div class="card">{{parseInt((total/1000000)%10)}}</div>
      <div class="card">{{parseInt((total/100000)%10)}}</div>
      <div class="card">{{parseInt((total/10000)%10)}}</div>
      <div class="card">{{parseInt((total/1000)%10)}}</div>
      <div class="card">{{parseInt((total/100)%10)}}</div>
      <div class="card">{{parseInt((total/10)%10)}}</div>
      <div class="card">{{total % 10}}</div>
    </div>

    <div class="cc-main-container">
      <div class="ccmc-left">
        <div class="station-info">
          {{config.data[0].name}}<span>{{config.data[0].value}}</span>
        </div>
        <div class="station-info">
          {{config.data[1].name}}<span>{{config.data[1].value}}</span>
        </div>
      </div>

      <dv-active-ring-chart
          class="ccmc-middle"
          :config="config"
      />

      <div class="ccmc-right">
        <div class="station-info">
          <span>{{config.data[2].value}}</span>{{config.data[2].name}}
        </div>
        <div class="station-info">
          <span>{{config.data[3].value}}</span>{{config.data[3].name}}
        </div>
      </div>

      <LabelTag :config="labelConfig" />
    </div>
  </div>
</template>

<script>
import LabelTag from './LabelTag'
import XEUtils from "xe-utils";

export default {
  name: 'CenterCmp',
  components: {
    LabelTag
  },

  props: {
    kanBanTotal: { requires: true },
    kanBanStatusCount: { requires: true },
  },


  watch: {
    kanBanTotal:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal != null ){
          this.total = newVal;
        }
      },
      deep: true,
      immediate: true,
    },
    kanBanStatusCount:{
      handler(newVal, oldVal) { debugger
        console.log(newVal, oldVal);
        if( newVal != null ){ debugger
          this.config = {
            'data':newVal,
            'color':['#00baff', '#3de7c9', '#fff', '#ffc530', '#469f4b'],
            'radius': '50%',
            'activeRadius': '60%',
            'lineWidth': 30,
            'digitalFlopToFixed': 2
        };
        }
      },
      deep: true,
      immediate: true,
    },
  },




  data () {
    return {
      total: 4,
      config: {
        data: [
          {name: '等待',value: 1},
          {name: '成功',value: 1},
          {name: '失败',value: 1},
          {name: '取消',value: 1}
        ],
        lineWidth: 30,
        radius: '55%',
        activeRadius: '60%'
      },

      labelConfig: {
        data: ['等待', '成功', '失败', '取消']
      }
    }
  }
}
</script>

<style lang="less">
.center-cmp {
  width: 100%;
  height: 100%;
  margin: 0px;
  padding: 0px;
  display: flex;
  flex-direction: column;

  .cc-header {
    height: 70px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 30px;
  }

  .cc-details {
    height: 120px;
    display: flex;
    justify-content: center;
    font-size: 32px;
    align-items: center;

    .card {
      background-color: rgba(4,49,128,.6);
      color: #08e5ff;
      height: 70px;
      width: 70px;
      font-size: 45px;
      font-weight: bold;
      line-height: 70px;
      text-align: center;
      margin: 10px;
    }
  }

  .cc-main-container {
    position: relative;
    flex: 1;
    display: flex;

    .ccmc-middle {
      width: 50%;
      height: 90%;

      .active-ring-name {
        font-size: 20px !important;
      }
    }

    .ccmc-left, .ccmc-right {
      width: 25%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      font-size: 24px;

      span {
        font-size: 40px;
        font-weight: bold;
      }

      .station-info {
        height: 80px;
        display: flex;
        align-items: center;
      }
    }

    .ccmc-left {
      align-items: flex-end;

      span {
        margin-left: 20px;
      }
    }

    .ccmc-right {
      align-items: flex-start;

      span {
        margin-right: 20px;
      }
    }
  }

  .label-tag {
    position: absolute;
    width: 500px;
    height: 30px;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
