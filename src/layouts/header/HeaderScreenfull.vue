<template>
  <div>
    <!-- 全屏 -->
    <i v-if="!isFullscreen"
       @click="fullScreen()">
      <my-icon type="segicon-quanping"/>
    </i>
    <!-- 退出全屏 -->
    <i v-else
       @click="exitFullScreen()">
      <my-icon type="segicon-huanyuanhuabu"/>
    </i>

  </div>
</template>

<script>

import {MyIcon} from '@/utils/icon-ant'
import screenfull from "screenfull"
export default {
  name: "HeaderScreenfull",
  // 注册组件
  components:{MyIcon},

  data () {
    return {
      // 默认不全屏——属性
      isFullscreen: false,
    }
  },


  mounted () {
    // 监听窗口大小改变，screenfull.isFullscreen的值为是否全屏，若是则true，反之false
    window.onresize = () => {
      this.isFullscreen = screenfull.isFullscreen
    }
  },


  methods: {
    /*
    方法:
        screenfull.request(); // 全屏
        screenfull.exit(); // 退出全屏
        screenfull.toggle(); // 全屏切换
    */


    // 控制全屏
    fullScreen () {
      if (screenfull.isEnabled && !screenfull.isFullscreen) {
        screenfull.request()
      }
    },

    //控制退出全屏
    exitFullScreen () {
      if (screenfull.isEnabled && screenfull.isFullscreen) {
        screenfull.exit()
      }
    },

    // 切换全屏方法
    toggleFullscreen () {
      if(!screenfull.isEnabled){     //判断一下浏览器是否支持全屏显示
        this.$message({
          message:'浏览器不能全屏',
          type:'warning'
        })
        return false
      }
      screenfull.toggle()
    },

  },



}
</script>

<style lang="less">

</style>