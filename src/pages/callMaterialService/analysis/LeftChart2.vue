<template>
  <div class="left-chart-2">

    <dv-flyline-chart-enhanced
        :config="config"
        :dev="true"
        style="width:100%;
        height:100%;"
    />

    <dv-decoration-2 style="height:10px;" />
  </div>
</template>

<script>
export default {
  name: 'LeftChart2',


  data () {
    return {
      config: {
        points: [
          {
            name: '长沙SEG',
            coordinate: [0.77, 0.46],
            halo: {show: true,},
            text: {show: true,color: '#ffffff',}
          },
          {
            name: '德国',
            coordinate: [0.50, 0.32]
          },
          {
            name: '意大利',
            coordinate: [0.49, 0.34]
          },
          {
            name: '西班牙',
            coordinate: [0.47, 0.36]
          },
          {
            name: '法国',
            coordinate: [0.45, 0.39]
          },
          {
            name: '葡萄牙',
            coordinate: [0.45, 0.39]
          },
          {
            name: '匈牙利',
            coordinate: [0.50, 0.31]
          },
          {
            name: '长春',
            coordinate: [0.81, 0.37]
          },
          {
            name: '韩国',
            coordinate: [0.86, 0.36]
          },
          {
            name: '日本',
            coordinate: [0.85, 0.41]
          },
          {
            name: '印度',
            coordinate: [0.69, 0.52]
          },
          {
            name: '南非',
            coordinate: [0.53, 0.81]
          },
          {
            name: '巴西',
            coordinate: [0.32, 0.71]
          },
          {
            name: '墨西哥',
            coordinate: [0.17, 0.49]
          },
          {
            name: '美国',
            coordinate: [0.18, 0.41]
          },
          {
            name: '北美',
            coordinate: [0.04, 0.19]
          },
        ],
        lines: [
          {
            source: '德国',
            target: '长沙SEG'
          },
          {
            source: '意大利',
            target: '长沙SEG'
          },
          {
            source: '西班牙',
            target: '长沙SEG'
          },
          {
            source: '法国',
            target: '长沙SEG'
          },
          {
            source: '葡萄牙',
            target: '长沙SEG'
          },
          {
            source: '匈牙利',
            target: '长沙SEG'
          },
          {
            source: '长春',
            target: '长沙SEG'
          },
          {
            source: '韩国',
            target: '长沙SEG'
          },
          {
            source: '日本',
            target: '长沙SEG'
          },
          {
            source: '印度',
            target: '长沙SEG'
          },
          {
            source: '南非',
            target: '长沙SEG'
          },
          {
            source: '巴西',
            target: '长沙SEG'
          },
          {
            source: '墨西哥',
            target: '长沙SEG'
          },
          {
            source: '美国',
            target: '长沙SEG'
          },
          {
            source: '北美',
            target: '长沙SEG'
          },
        ],
        bgImgSrc: require(`@/assets/img/general/segMap_01.png`),
      }
    }
  }
}
</script>

<style lang="less">
.left-chart-2 {
  width: 100%;
  height: 30%;
  display: flex;
  flex-direction: column;
  margin-top: 10px;

  .lc2-header {
    text-align: center;
    height: 20px;
    line-height: 20px;
    font-size: 24px;
    text-indent: 20px;
  }

  .lc2-details {
    height: 40px;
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

  .lc2-chart {
    height: calc(~"100% - 80px");
  }
}
</style>
