<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <div>
      <a-spin :spinning="spinning" tip="Loading..." >
        <a-row :gutter="16" >
          <a-col :span="16">
            <a-row :gutter="16" >
              <!-- 当前生产 -->
              <a-col :span="12">

                <a-tabs defaultActiveKey="2" style="background-color: #FFFFFF; height: 250px">
                  <a-tab-pane key="1">
                    <span slot="tab">
                      <a-icon type="compass"/>{{$t('productionStatus')}}
                    </span>
                    <lineStatus :inputData="this.controlBoardVO.lineMaterialStatus"></lineStatus>
                  </a-tab-pane>

                  <a-tab-pane key="2">
                    <span slot="tab">
                      <a-icon type="tool" />{{$t('pageOperation')}}
                    </span>
                    <operation
                        :inputData="this.controlBoardVO.lineMaterialStatus"
                        @okHandleLineChangeEvent="okHandleLineChangeEvent"
                        @onStopProductionEvent="reloadLineRecordEvent"
                    ></operation>
                  </a-tab-pane>
                </a-tabs>
              </a-col>
              <!-- 看板状态 -->
              <a-col :span="12">
                <kanBanStatus :inputData="this.controlBoardVO.kanBanStatus"></kanBanStatus>
              </a-col>
            </a-row>
            <a-row :gutter="16" >
              <a-col :span="24">
                <a-tabs default-active-key="2" class="card-bottom card-background-color" :style="{'height': this.cardBottomHeight}" >
                  <!-- 看板叫料 -->
                  <a-tab-pane key="1" :tab="$t('callKanBan')">
                    <callKanBan style="padding: 0px 10px 10px 10px"
                              :height="this.tableHeight1"
                              :inputData="{'lineMaterialStatus': this.controlBoardVO.lineMaterialStatus, 'callKanBan': this.controlBoardVO.callKanBan}"
                              @okHandleLineChangeEvent="okHandleLineChangeEvent"
                    ></callKanBan>
                  </a-tab-pane>
                  <!-- 原材料消耗 -->
                  <a-tab-pane key="2" :tab="$t('componentUseCount')">
                    <useCount style="padding: 0px 10px 10px 10px"
                      :height="this.tableHeight1"
                      :inputData="this.controlBoardVO.componentUseCount"
                    ></useCount>
                  </a-tab-pane>
                  <!-- 总成物料需求 -->
                  <a-tab-pane key="3" :tab="$t('productionMaterialNeed')" disabled >
                    <productionMaterialNeed style="padding: 0px 10px 10px 10px"
                      :height="this.tableHeight1"
                      :inputData="this.controlBoardVO.productionMaterialNeed"
                    ></productionMaterialNeed>
                  </a-tab-pane>
                  <!-- 产线总成生产记录 -->
                  <a-tab-pane key="4" :tab="$t('lineMaterialRecord')" >
                    <line-record
                        ref="lineRecord"
                        :height="this.tableHeight"
                        :lineCode="this.lineRecordLineCode"
                    ></line-record>
                  </a-tab-pane>
                </a-tabs>
              </a-col>
            </a-row>
          </a-col>
          <a-col :span="8">
            <!-- 柱状图 -->
            <a-card class="card-top">
              <productionQuantity
                :chartHeight='250'
                :inputData="this.controlBoardVO.productionQuantity"
              ></productionQuantity>
            </a-card>
            <!-- 零件清单 -->
            <div class="card-bottom card-background-color" :style="{'height': this.cardBottomHeight}">
              <productionBOM style="padding: 10px"
                :height="this.tableHeight2"
                :inputData="{'lineMaterialStatus': this.controlBoardVO.lineMaterialStatus, 'productionBOM': this.controlBoardVO.productionBOM}"
                @okHandleLineChangeEvent="okHandleLineChangeEvent"
              ></productionBOM>
            </div>
          </a-col>
        </a-row>
      </a-spin>
    </div>


  </div>
</template>

<script>


import {emptyData} from './controlBoard.js'
import operation from './components/operation.vue'
import lineStatus from './components/lineStatus.vue'
import kanBanStatus from './components/kanBanStatus.vue'
import lineRecord from './components/lineRecord.vue'
import callKanBan from './components/callKanBan.vue'
import productionQuantity from './components/productionQuantity.vue'
import productionBOM from './components/productionBOM.vue'
import useCount from './components/useCount.vue'
import productionMaterialNeed from './components/productionMaterialNeed.vue'
import {getControlBoardData} from "@/services/callMaterialService/generalManage.js";
import {mapState} from "vuex";
import XEUtils from "xe-utils";

export default {
  name: "controlBoard",
  i18n: require("./i18n"),
  components: {lineStatus,kanBanStatus,operation,useCount,callKanBan,productionMaterialNeed,lineRecord,productionBOM,productionQuantity},

  /* 权限校验注入设置 */
  authorize: {},


  computed: {
    ...mapState("setting", ["pageMinHeight"]),
    cardBottomHeight(){
      return this.pageMinHeight -250 +"px";
    },
    tableHeight(){
      return this.pageMinHeight -250 - 110 +"px";
    },
    tableHeight1(){
      return this.pageMinHeight -250 - 80 +"px";
    },
    tableHeight2(){
      return this.pageMinHeight -250 - 110 +"px";
    }
  },

  /* Model : 数据 */
  data() {
    return {
      spinning: false,
      lineRecordLineCode: '',
      controlBoardVO: emptyData,
    }
  },


  created() {
  },

  /* 方法集合 */
  methods: {


    /** 访问后端获得 所有节点 */
    loadControlBoardData(lineCode){
      this.spinning = true;
      getControlBoardData(lineCode)
          .then((res) => {
            this.spinning = false;
            const res_data = res.data;
            this.lineRecordLineCode = XEUtils.get(res_data, 'lineMaterialStatus.lineCode', '');
            this.controlBoardVO = res_data;
          })
    },


    /** 产线下拉菜单值改变 **/
    okHandleLineChangeEvent(value){
      this.loadControlBoardData(value)
    },

    reloadLineRecordEvent(){
      this.$refs.lineRecord.reload();
    },



  },


}
</script>


<style scoped lang="less">
.card-top {
  height: 250px;
}
.card-bottom {
  margin-top: 16px;
}
.card-background-color {
  background-color: #FFFFFF;
}


</style>