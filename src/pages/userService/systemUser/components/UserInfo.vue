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
      <a-form-model-item :label="$t('userInfo.id')" >
        <a-input v-model="dataForm.id" disabled />
      </a-form-model-item>
      <!--用户名-->
      <a-form-model-item :label="$t('userInfo.userName')" prop="userName">
        <a-input v-model="dataForm.userName" :disabled="disabled.userName" />
      </a-form-model-item>
      <!--用户工号-->
      <a-form-model-item :label="$t('userInfo.userId')" prop="userId">
        <a-input v-model="dataForm.userId" :disabled="disabled.userId" />
      </a-form-model-item>
      <!--用户姓名-->
      <a-form-model-item :label="$t('userInfo.userFullName')" prop="userFullName">
        <a-input v-model="dataForm.userFullName" :disabled="disabled.userFullName" />
      </a-form-model-item>
      <!--登陆密码-->
      <a-form-model-item :label="$t('userInfo.password')" prop="password">
        <a-input-password  v-model="dataForm.password" :disabled="disabled.password" />
      </a-form-model-item>
      <!--邮箱-->
      <a-form-model-item :label="$t('userInfo.email')" prop="email">
        <a-input v-model="dataForm.email" />
      </a-form-model-item>
      <!--联系电话-->
      <a-form-model-item :label="$t('userInfo.phoneNumber')" >
        <a-input v-model="dataForm.phoneNumber" />
      </a-form-model-item>
      <!--地址-->
      <a-form-model-item :label="$t('userInfo.address')" >
        <a-input v-model="dataForm.address" />
      </a-form-model-item>
      <!--类型-->
      <a-form-model-item :label="$t('userInfo.type')" prop="type" :labelCol="{ span: 4 }" :wrapperCol="{ span: 4 }">
        <a-select v-model="dataForm.type" :disabled="disabled.type" >
          <a-select-option v-for="item in formOperation.typeList" :value="item.value" :key="item.value">
            {{ item.label }}
          </a-select-option>
        </a-select>
      </a-form-model-item>
      <!--状态 0:normal/正常 1:deleted/已删除-->
      <a-form-model-item :label="$t('userInfo.status')" prop="status" :labelCol="{ span: 4 }" :wrapperCol="{ span: 4 }">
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
import {saves} from "@/services/userService/systemUser.js";

import {defaultDataForm, rulesValidate} from "./UserInfo.js";


export default {
  name: "UserInfo",
  components: {},
  i18n: require("./i18n-userInfo"),


  props: {
    user: { requires: true },
  },

  watch: {
    user:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal == null ){
          //创建新用户
          this.dataForm = defaultDataForm;
          this.disabled = {userName: false, userId: false, userFullName: false, status: true, type: true, password: false };
        }else{
          //修改用户信息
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