<template>
  <div>
    <a-form-model
        ref="ruleForm"
        :model="dataForm"
        :labelCol="{ span: 4 }"
        :wrapperCol="{ span: 18 }"
    >

      <!--用户名-->
      <a-form-model-item :label="$t('tableRow.userName')" prop="userName">
        <a-input v-model="dataForm.userName" disabled />
      </a-form-model-item>
      <!--用户工号-->
      <a-form-model-item :label="$t('tableRow.userId')" prop="userId">
        <a-input v-model="dataForm.userId" disabled />
      </a-form-model-item>
      <!--用户姓名-->
      <a-form-model-item :label="$t('tableRow.userFullName')" prop="userFullName">
        <a-input v-model="dataForm.userFullName" disabled />
      </a-form-model-item>
      <!--用户登陆密码-->
      <a-form-model-item :label="$t('tableRow.password')" prop="password">
        <a-input v-model="dataForm.password"  />
      </a-form-model-item>

    </a-form-model>
  </div>
</template>

<script>

import XEUtils from "xe-utils";
import {forceChangePassword} from "@/services/userService/systemUser.js";

export default {
  name: "ResetPassword",
  components: {},
  i18n: require("../i18n"),


  props: {
    user: { requires: true },
  },

  watch: {
    user:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal == null ){
          //没有用户信息进来

        }else{
          //修改用户信息
          this.dataForm = XEUtils.omit(newVal, ['_X_ROW_KEY']);
          this.dataForm.password = '88888888'
        }
      },
      deep: true,
      immediate: true,
    },
  },


  data: function () {
    return {
      loading: false,
      visible: false,
      // 表格数据
      dataForm : undefined,
      // 表格可编辑控制
      disabled : undefined,
    };
  },

  computed: {
  },

  methods: { /** 处理更改 **/
    onHandleChange() {
      /* 1.验证表单 */
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          /* 2.表单验证成功 保存数据*/
          this.sendEdit(this.dataForm.id,this.dataForm.password);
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
    sendEdit(id,newPassword){
      forceChangePassword(id,newPassword)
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