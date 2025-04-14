<template>


  <a-row
      :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
  >


    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="基础折线图" v-if='showChart' hoverable class="card-style" >
        <basic_line></basic_line>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="多条折线图" v-if='showChart' hoverable class="card-style" >
        <multi_line></multi_line>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="曲线折线图" v-if='showChart' hoverable class="card-style" >
        <multi_smooth_line></multi_smooth_line>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="阶梯折线图" v-if='showChart' hoverable class="card-style" >
        <ladders_smooth_line></ladders_smooth_line>
      </a-card>
    </a-col>



    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="简单柱状图" v-if='showChart' hoverable class="card-style" >
        <basic_column></basic_column>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="分组柱状图" v-if='showChart' hoverable class="card-style" >
        <grouped_column></grouped_column>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="堆叠柱状图" v-if='showChart' hoverable class="card-style" >
        <stacked_column></stacked_column>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="百分百堆叠柱状图" v-if='showChart' hoverable class="card-style" >
        <stacked_percentage_column></stacked_percentage_column>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="区间柱状图" v-if='showChart' hoverable class="card-style" >
        <ranged_column></ranged_column>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="直方图" v-if='showChart' hoverable class="card-style" >
        <histogram></histogram>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="基础条形图" v-if='showChart' hoverable class="card-style" >
        <basic_bar></basic_bar>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="分组条形图" v-if='showChart' hoverable class="card-style" >
        <grouped_bar></grouped_bar>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="堆叠条形图" v-if='showChart' hoverable class="card-style" >
        <stacked_bar></stacked_bar>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="区间条形图" v-if='showChart' hoverable class="card-style" >
        <ranged_bar></ranged_bar>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="基础饼图" v-if='showChart' hoverable class="card-style" >
        <basic_pie></basic_pie>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="饼图-内部文本" v-if='showChart' hoverable class="card-style" >
        <inner_label_pie></inner_label_pie>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="散点图" v-if='showChart' hoverable class="card-style" >
        <scatter></scatter>
      </a-card>
    </a-col>

    <a-col :xxl="12" :xl="12" :lg="24" :md="24" :sm="24" :xs="24" >
      <a-card title="多色散点图" v-if='showChart' hoverable class="card-style" >
        <scatter_series></scatter_series>
      </a-card>
    </a-col>




  </a-row>



</template>

<script>
/*

viserjs viser-vue 文档
https://viserjs.gitee.io/demoHome.html


viserjs 文档
https://www.yuque.com/rs385i/yzbt72/gkm3xc

G2文档
https://www.yuque.com/antv/g2-docs/lkt5p2

G2文档
https://www.bookstack.cn/read/g2-4.x/81eee5170f380ac4.md

G2文档
https://g2.antv.antgroup.com/manual/single-view/transform
*/

import basic_line from "./line/basic-line"
import multi_line from "./line/multi-line"
import multi_smooth_line from "./line/multi-smooth-line"
import ladders_smooth_line from "./line/ladders-smooth-line"

import basic_column from "./column/basic-column"
import grouped_column from "./column/grouped-column"
import stacked_column from "./column/stacked-column"
import stacked_percentage_column from "./column/stacked-percentage-column"
import ranged_column from "./column/ranged-column"
import histogram from "./column/histogram"

import basic_bar from "./bar/basic-bar"
import grouped_bar from "./bar/grouped-bar"
import stacked_bar from "./bar/stacked-bar"
import ranged_bar from "./bar/ranged-bar"

import basic_pie from "./pie/basic-pie"
import inner_label_pie from "./pie/inner-label-pie"


import scatter from "./scatter/scatter.vue"
import scatter_series from "./scatter/scatter-series.vue"

export default {
  name: "viserjs",

  components: {
    basic_line,
    multi_line,
    multi_smooth_line,
    ladders_smooth_line,

    basic_column,
    grouped_column,
    stacked_column,
    stacked_percentage_column,
    ranged_column,
    histogram,

    basic_bar,
    grouped_bar,
    stacked_bar,
    ranged_bar,

    basic_pie,
    inner_label_pie,

    scatter,
    scatter_series,

  },

  data(){
    return{
      showChart:false,
    }
  },
  mounted(){
    this.$nextTick(()=>{this.showChart=true})
  },


}
</script>


<style lang="less">
@import "index";
</style>
