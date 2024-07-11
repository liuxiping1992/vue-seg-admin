<template>


  <a-descriptions bordered size="small" :column="2" style="margin: 10px 10px 10px 10px">
    <a-descriptions-item :label="$t('lineCode')">
      {{this.lineMaterialStatus.lineCode}}
    </a-descriptions-item>
    <a-descriptions-item :label="$t('status')">
      <a-badge status="processing" :text="formStatus(this.lineMaterialStatus.status)"/>
    </a-descriptions-item>
    <a-descriptions-item :label="$t('material')">
      {{this.lineMaterialStatus.material}}
    </a-descriptions-item>
    <a-descriptions-item :label="$t('quantity')">
      {{this.lineMaterialStatus.quantity}}
    </a-descriptions-item>
    <a-descriptions-item :label="$t('startProduceTime')" :span="2">
      {{this.lineMaterialStatus.startProduceTime}}
    </a-descriptions-item>
    <a-descriptions-item :label="$t('stopCalculateTime')" :span="2">
      {{this.lineMaterialStatus.stopCalculateTime}}
    </a-descriptions-item>
  </a-descriptions>


</template>

<script>

import XEUtils from "xe-utils";

const config_data = {
  lineCode: '',
  status: '',
  material: '',
  quantity: '',
  startProduceTime: '',
  stopCalculateTime: '',
};


export default {
  name: "lineStatus",
  i18n: require("./i18n-lineStatus"),
  components:{},

  props: {
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( newVal == null ){
          this.lineMaterialStatus = XEUtils.merge(config_data);
        }else{
          this.lineMaterialStatus = newVal;
        }
      },
      deep: true,
      immediate: true,
    },
  },

  data: function () {
    return {
      lineMaterialStatus:{}
    }
  },

  computed:{
  },


  created() {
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
    }

  },


}
</script>

<style scoped>

</style>