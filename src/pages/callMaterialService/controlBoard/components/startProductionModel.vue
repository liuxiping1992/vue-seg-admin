<template>
  <div>
    <vxe-modal
        v-model="visible"
        :title="this.data.lineCode"
        :footer="null"
        width="50%"
        show-zoom resize
        @cancel="handleCancel"
    >
      <startProduction
        :inputData="this.data"
        @onStartProduct="onStartProduct"
      ></startProduction>
    </vxe-modal>
  </div>
</template>

<script>
import StrUtil from "@/utils/StrUtil";
import startProduction from "./startProduction/startProduction.vue"
export default {
  name: "startProductionModel",
  components:{startProduction},

  data () {
    return {
      visible: false,
      data: {
        lineCode: '',
      },
    }
  },



  methods: {
    init(lineCode){
      this.data.lineCode = "";
      if( !StrUtil.isBlank(lineCode)){
        this.visible = true;
        this.data.lineCode = lineCode;
      }
    },

    handleCancel() {
      this.visible = false;
    },
    onStartProduct(){
      this.visible = false;
      this.$emit('onStartProduct');
    }

  },


}
</script>

<style lang="less" scoped>

</style>