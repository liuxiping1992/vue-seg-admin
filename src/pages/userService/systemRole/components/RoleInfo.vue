<template>
  <div>

      <a-form-model
          ref="ruleForm"
          :model="dataForm"
          :rules="rules"
          :labelCol="{ span: 4 }"
          :wrapperCol="{ span: 18 }"
      >
        <!--系统ID-->
        <a-form-model-item :label="$t('roleInfo.id')" >
          <a-input v-model="dataForm.id" disabled />
        </a-form-model-item>
        <!--角色名称-->
        <a-form-model-item :label="$t('roleInfo.roleName')" prop="roleName">
          <a-input v-model="dataForm.roleName" :disabled="disabled.roleName" />
        </a-form-model-item>
        <!--角色中文描述-->
        <a-form-model-item :label="$t('roleInfo.descriptionZh')" prop="descriptionZh">
          <a-input v-model="dataForm.descriptionZh" :disabled="disabled.descriptionZh" />
        </a-form-model-item>
        <!--角色英文描述-->
        <a-form-model-item :label="$t('roleInfo.descriptionEn')" prop="descriptionEn">
          <a-input v-model="dataForm.descriptionEn" :disabled="disabled.descriptionEn" />
        </a-form-model-item>
        <!--状态 0:normal/正常 1:deleted/已删除-->
        <a-form-model-item :label="$t('roleInfo.status')" prop="status" :labelCol="{ span: 4 }" :wrapperCol="{ span: 4 }">
          <a-select v-model="dataForm.status" :disabled="disabled.status" >
            <a-select-option v-for="item in formOperation.statusList" :value="item.value" :key="item.value">
              {{ item.label }}
            </a-select-option>
          </a-select>
        </a-form-model-item>

      </a-form-model>
  </div>
</template>

<script>

import XEUtils from "xe-utils";
import {saves} from "@/services/userService/systemRole.js";
import {defaultDataForm,rulesValidate} from "./RoleInfo.js";


export default {
  name: "RoleInfo",
  components: {},
  i18n: require("./i18n-roleInfo"),


  props: {
    role: { requires: true },
  },

  watch: {
    role:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal == null ){
          //创建新角色
          this.dataForm = defaultDataForm;
          this.disabled = {userName: false, userId: false, userFullName: false, status: true, type: true, password: false };
        }else{
          //修改角色信息
          this.dataForm = XEUtils.omit(newVal, ['_X_ROW_KEY']);
          this.disabled = {userName: true, userId: true, userFullName: false, status: false, type: true, password: true};
        }
      },
      deep: true,
      immediate: true,
    },
  },

  data: function () {
    return {
      // 表格数据
      dataForm : undefined,
      // 表格可编辑控制
      disabled : undefined,
      // 表单验证规则
      rules : rulesValidate,
      // 表格操作的数据
      formOperation: {
        statusList: [
          { label: this.$t("rowFormat.status.normal"), value: 0 },
          { label: this.$t("rowFormat.status.deleted"), value: 1 },
        ],
        typeList: [
          { label: this.$t("rowFormat.type.default"), value: "default" },
          { label: this.$t("rowFormat.type.NT"), value: "NT" },
        ],
      },
    }
  },





  computed:{
  },

  methods: {


    /** 处理更改 **/
    onHandleChange() {
      /* 1.验证表单 */
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          /* 2.表单验证成功 保存数据*/
          const sendData = this.senDataCollation(this.dataForm);
          this.sendEdit(sendData);
        } else {
          /* 2.表单验证失败 延时关闭按钮*/
          setTimeout(() => {
            this.errHandleChange();
          }, 1000);
        }
      });
    },

    /** 处理更改 完成 **/
    okHandleChange(){
      this.handleChange = false;
      this.$emit('okHandleChange', true);
    },
    /** 处理更改 错误 **/
    errHandleChange(){
      this.handleChange = false;
      this.$emit('okHandleChange', false);
    },



    /** 发送数据整理 **/
    senDataCollation(inData){
      let outData = XEUtils.omit(inData, ['createTime','updateTime']);
      if(inData.id !== undefined ){
        outData = XEUtils.omit(inData, ['password']);
      }
      return [outData];
    },

    /** 发送数据 **/
    sendEdit(upList){
      saves(upList)
          .then((res) => {
            if (res.code === 200) {
              setTimeout(() => {
                this.okHandleChange();
              }, 1000);
            }
          })
          .catch((reason) => {
            console.log(reason)
            this.errHandleChange();
            //reason !== undefined ? (this.loading = false) : (this.loading = false);
          });
    },
  },



}
</script>

<style scoped>

</style>