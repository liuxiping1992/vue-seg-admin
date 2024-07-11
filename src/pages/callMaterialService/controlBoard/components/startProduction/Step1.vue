<template>
  <div>
    <a-spin :spinning="spinning" :tip="$ta('load|search|lineCode|material|data|.  |please|wait|...')" >
      <a-form-model
        style="max-width: 500px; margin: 40px auto 0;"
        ref="step1form"
        :model="formData"
        :rules="rules"
        :label-col="labelCol"
        :wrapper-col="wrapperCol"
    >

      <!--产线代码/产品总成号码 -->
      <a-form-model-item :label="$ta('lineCode|material')" prop="lineCodeMaterial">
        <el-cascader
            v-model="formData.cascadermValue"
            :placeholder="$ta('please|input|search|lineCode|material')"
            clearable
            filterable
            transfer
            @change="cascaderChangeEvent"
            :options="formData.cascaderOptions"
            style="width: 300px"
        ></el-cascader>
      </a-form-model-item>
      <!--产线代码/产品总成号码 -->


      <!-- 产线代码 -->
      <a-form-model-item :label="$t('lineCode')" prop="lineCode" >
        <a-input v-model="formData.lineCode" :disabled="true" />
      </a-form-model-item>

      <!-- 产品总成号码 -->
      <a-form-model-item :label="$t('material')" prop="material">
        <a-input v-model="formData.material" :disabled="true" />
      </a-form-model-item>

      <!-- 下一步按钮 -->
      <a-form-model-item :wrapperCol="{span: 17, offset: 7}">
        <a-button type="primary" @click="nextStep"  html-type="submit"  >{{$t('nextStep')}} </a-button>
      </a-form-model-item>

    </a-form-model>
    </a-spin>
  </div>
</template>

<script>


import {getLineCodeMaterialLableVOByLineCode} from "@/services/callMaterialService/basePvbInfo";

export default {
  name: 'Step1',
  i18n: require('./i18n'),
  props: ['formData'],

  data() {
    return {
      spinning:false,
      labelCol: { span: 10 },
      wrapperCol: { span: 14 },
      //验证规则
      rules: {
        lineCode: [{ required: true, message: this.$ta('must|input|lineCode'), trigger: 'change' }],
        material: [{ required: true, message: this.$ta('must|input|material'), trigger: 'change' }],
      },
    };
  },
  watch: {
    // 监控 接收到的 表格数据
    formData: {
      handler(newVal) {
        if(newVal.loadCascader){
          this.getCascaderOptionsData();
        }
      },
      deep: true,
      immediate: true,
    },
  },

  created() {

  },

  methods: {
    // 下一步
    nextStep () {
      this.formData.loadSource = true;
      this.$refs.step1form.validate(valid => {
        if (valid) {
          this.$emit('nextStep')
        } else {
          return false;
        }
      });
    },



    /** 访问后端获得 所有节点 */
    getCascaderOptionsData(){
      this.spinning = true;
      const lineCode = this.formData.lineCode;
      getLineCodeMaterialLableVOByLineCode(lineCode)
          .then((res) => {
            const res_data = res.data;
            this.spinning = false;
            this.formData.lineCode = null;
            this.formData.material = null;
            this.formData.loadCascader = false;
            this.formData.cascadermValue = null;
            this.formData.cascaderOptions = res_data;
          })
          .catch(() => {
            this.spinning = false;
          });
    },
    cascaderChangeEvent(val){
      this.formData.lineCode = val[0];
      this.formData.material = val[1];
    },





  }
}
</script>

<style scoped>

</style>
