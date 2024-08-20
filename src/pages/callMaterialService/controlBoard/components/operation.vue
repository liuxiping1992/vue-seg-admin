<template>
  <div>
    <a-descriptions bordered size="small" :column="2" style="margin: 10px 10px 10px 10px">
      <a-descriptions-item :label="$t('lineCode')">
        <vxe-select v-model="operation.lineCode" @change="lineCodeChange" :placeholder="$ta('please|select|lineCode')" filterable transfer style="max-width: 150px">
          <vxe-option v-for="item in lineCodeOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>
      </a-descriptions-item>
      <a-descriptions-item :label="$t('operation')">
        <vxe-button v-if="operation.status == 1" type="button" status="warning" size="mini" @click="stopEvent(operation.lineCode)">
          <a-icon type="stop" />
          {{this.$ta('stop|production')}}
        </vxe-button>
        <vxe-button v-if="operation.status == 2" type="button" status="success" size="mini" @click="startEvent(operation.lineCode)">
          <a-icon type="check-circle" />
          {{this.$ta('start|production')}}
        </vxe-button>
      </a-descriptions-item>
      <a-descriptions-item :label="$ta('refresh|operation')" v-if="hasLineCode" >
        <a-switch v-model="autoRefresh" :checked-children="$ta('auto|refresh')" :un-checked-children="$ta('manual|refresh')"/>
        <vxe-button type="button" size="mini" @click="refreshEvent()" v-if="!autoRefresh">
          <a-icon type="reload" />
          {{this.$t('refresh')}}
        </vxe-button>
      </a-descriptions-item>
      <!-- 定时执行 时间只在页面加载时生效 -->
      <a-descriptions-item :label="$ta('set')" v-if="hasLineCode">
        <vxe-input v-model="refreshTime" :placeholder="$ta('set|refresh|time')" type="integer" min="30" max="360" style="max-width: 80px" disabled>
          <template #suffix>
            S
          </template>
        </vxe-input>
      </a-descriptions-item>

      <a-descriptions-item :label="$ta('refresh|show')" v-if="hasLineCode" :span="2">
        {{this.lastRefreshShow}}
      </a-descriptions-item>
      <!--
      <a-descriptions-item label="开发测试" :span="2">
        <vxe-button type="button" status="warning" size="mini" @click="calculateQuantityEvent(operation.lineCode)">计算产量</vxe-button>
        <vxe-button type="button" status="warning" size="mini" @click="calculateComponentEvent(operation.lineCode)">计算原材料</vxe-button>
      </a-descriptions-item>
      -->

    </a-descriptions>

    <startProductionModel
        ref="startProductionModel"
        @onStartProduct="refreshEvent"
    ></startProductionModel>

  </div>
</template>

<script>

import {getLineCodeLablelVOByLoginUserId} from "@/services/callMaterialService/basePvbInfo";
import {stopProduction,calculateLineCodeQuantity} from "@/services/callMaterialService/generalManage.js";
import {calculateComponentUsage} from "@/services/callMaterialService/componentUseCount.js";
import startProductionModel from "./startProductionModel.vue";
import XEUtils from "xe-utils";
import moment from 'moment'
const config_data = {
  lineCode: '',
  status: '',
  material: '',
  quantity: '',
  startProduceTime: '',
  stopCalculateTime: '',
};


export default {
  name: "operation",
  i18n: require("./i18n-operation"),
  components:{startProductionModel},

  props: {
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( newVal == null ){
          this.operation = XEUtils.merge(config_data);
        }else{
          this.operation = newVal;
        }
      },
      deep: true,
      immediate: true,
    },
  },

  data: function () {
    return {
      hasLineCode: false,
      refreshTime: 30,
      timer: '',
      autoRefresh: false,
      lastRefreshShow: '******',


      operation:{},
      lineCodeOptions: [],
    }
  },

  computed:{
  },


  created() {
    this.getLineCodeOptionsData();
  },


  methods: {
    /** 格式化 状态 */
    formStatus(value){
      if(value === 1){
        return "Running"
      }else if(value === 2){
        return "Stop"
      }else{
        return "Unknown"
      }
    },
    /** 获得产线下拉菜单的数据 */
    getLineCodeOptionsData(){
      getLineCodeLablelVOByLoginUserId()
          .then((res) => {
            XEUtils.set(this.operation, 'lineCode', '');
            this.lineCodeOptions = res.data;
          })
    },

    /** 产线下拉菜单值改变 **/
    lineCodeChange(value){
      const lineCode = value.value;
      if(XEUtils.isString(lineCode) && lineCode.length > 0 ){
        this.hasLineCode = true;
        this.$emit('okHandleLineChangeEvent', lineCode);
      }else{
        this.hasLineCode = false;
      }
    },

    /** 停止生产 **/
    stopEvent(lineCode){
      const _data = {'lineCode': lineCode}
      stopProduction(_data)
          .then((res) => {
            if (res.code === 200) {
              this.refreshEvent();
              this.$emit('onStopProductionEvent')
            }
          })
          .catch(() => {
            this.$message.error(this.$ta('save|err'),2);
          });
    },
    /** 开始生产 **/
    startEvent(lineCode){
      console.log(lineCode)
      this.$refs.startProductionModel.init(lineCode);
    },
    /** 刷新 **/
    refreshEvent(){
      const _lineCode = XEUtils.get(this.operation, 'lineCode')
      this.lastRefreshShow = moment(new Date()).format('YYYY-MM-DD HH:mm:ss:SSS')
      this.$emit('okHandleLineChangeEvent', _lineCode);
    },
    /** 自动刷新 **/
    autoRefreshEvent(){
      const _this = this;
      const _autoRefresh = _this.autoRefresh;
      const lineCode = _this.operation.lineCode;
      if(_autoRefresh === true && XEUtils.isString(lineCode) ){
        const _refreshTime = _this.refreshTime * 1000
        const nextTime = new Date().setTime(new Date().getTime()+_refreshTime);
        const date = moment(nextTime).format('YYYY-MM-DD HH:mm:ss:SSS')
        // this.$message(_this.$ta('next|refresh|time')+'-->'+date);
        this.$notification.info({
          message: _this.$ta('next|refresh|time'),
          description: date,
          duration: 3,
        });
        this.refreshEvent();
      }
    },




    /** 计算在指定产线的产量 **/
    calculateQuantityEvent(lineCode){
      if(XEUtils.isString(lineCode) && lineCode.length >= 1 ){
        calculateLineCodeQuantity(lineCode)
            .then((res) => {
              if (res.code === 200) {
                this.$emit('okHandleLineChangeEvent', lineCode);
              }
            })
            .catch(() => {
              this.$message.error(this.$ta('save|err'),2);
            });
      }else{
        this.$message.error(this.$ta('lineCode|err'),2);
      }
    },



    calculateComponentEvent(lineCode){
      calculateComponentUsage()
          .then((res) => {
            if (res.code === 200) {
              this.$emit('okHandleLineChangeEvent', lineCode);
            }
          })
          .catch(() => {
            this.$message.error(this.$ta('save|err'),2);
          });
    }


  },


  mounted() {
    var _this = this;
    var _refreshTime = _this.refreshTime * 1000;
    this.timer = setInterval(() => {
      _this.autoRefreshEvent();
    }, _refreshTime);
  },

  beforeDestroy() {
    this.autoRefresh = false;
    this.$message('stopTimer');
    clearInterval(this.timer);
  }


}
</script>

<style scoped>

</style>