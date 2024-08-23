<template>
  <div class="right-chart-1">
    <div class="rc1-header">当天看板数</div>

    <div class="rc1-chart-container">

      <div
          class="digital-flop-item"
          v-for="item in digitalFlopData"
          :key="item.title"
      >
        <div class="digital-flop-title">{{ item.title }}</div>
        <div class="digital-flop">
          <dv-digital-flop
              :config="item.number"
              style="width:100px;height:50px;"
          />
        </div>
      </div>

    </div>


  </div>
</template>

<script>
import XEUtils from "xe-utils";
export default {
  name: 'RightChart1',


  props: {
    dayKanBanStatusCount: { requires: true },
  },


  watch: {
    dayKanBanStatusCount:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal != null ){
          let d = [];

          let cl = ['#40faee','#40faee','#4d99fc','#f46827'];
          XEUtils.arrayEach(newVal, (item, key) => {

            let fill = '#40faee';
            if( key < cl.length ){
              fill = cl[key];
            }else{
              let cc = XEUtils.sample(cl, 1);
              fill = cc[0];
            }

            let i = {
              'title': item.name,
              'number': {
                'number': [item.value],
                'content': '{nt}',
                'textAlign': 'right',
                'style': {
                  'fill': fill,
                  'fontWeight': 'bold'
                }
              }
            };
            d.push(i);
          })
          this.digitalFlopData = d;
        }
      },
      deep: true,
      immediate: true,
    },
  },


  data () {
    return {
      digitalFlopData: [
        {
          title: '等待',
          number: {
            number: [1],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#40faee',
              fontWeight: 'bold'
            }
          },
        },
        {
          title: '成功',
          number: {
            number: [1],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#40faee',
              fontWeight: 'bold'
            }
          },
        },
        {
          title: '失败',
          number: {
            number: [1],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#4d99fc',
              fontWeight: 'bold'
            }
          },
        },
        {
          title: '取消',
          number: {
            number: [1],
            content: '{nt}',
            textAlign: 'right',
            style: {
              fill: '#f46827',
              fontWeight: 'bold'
            }
          },
        },
      ]
    }
  },

  methods: {

  },

  mounted () {
  }
}
</script>

<style lang="less">
.right-chart-1 {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;

  .rc1-header {
    flex: 1;
    font-size: 24px;
    font-weight: bold;
    height: 30px;
    line-height: 30px;
    margin-top: 10px;
  }

  .rc1-chart-container {
    flex: 1;
    display: flex;
  }




  .digital-flop-item {
    width: 25%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-left: 3px solid rgb(6, 30, 93);
    border-right: 3px solid rgb(6, 30, 93);
  }
  .digital-flop-title {
    font-size: 20px;
  }
  .digital-flop {
    display: flex;
    margin-right: 10px;
  }


}
</style>
