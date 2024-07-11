<template>

  <a-form-model
      ref="ruleForm"
      :rules="rules"
      :model="ruleForm"
      :labelCol="{ span: 4 }"
      :wrapperCol="{ span: 18 }"
  >


    <!-- 用户名-->
    <a-form-model-item :label="$t('userName')" prop="userName">
      <a-input v-model="ruleForm.userName" disabled />
    </a-form-model-item>
    <a-form-model-item :label="$t('password')" prop="password">
      <a-input-password v-model="ruleForm.password" />
    </a-form-model-item>
    <a-form-model-item :label="$t('newPassword1')" prop="newPassword1">
      <a-input-password v-model="ruleForm.newPassword1" />
    </a-form-model-item>
    <a-form-model-item :label="$t('newPassword2')" prop="newPassword2">
      <a-input-password v-model="ruleForm.newPassword2" />
    </a-form-model-item>

  </a-form-model>
</template>

<script>
import {password} from "@/services/userService/systemUser"
import {logout} from '@/services/userService/systemUser'
import XEUtils from "xe-utils";

export default {
  name: "ChangePassword",
  components: {},
  i18n: require("./i18n-accountAssociation"),


  props: {
    systemUser: { requires: true },
  },





  watch: {
    systemUser:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( XEUtils.has(newVal, 'userName') ){
          this.ruleForm.userName = XEUtils.get(newVal, 'userName');
        }
      },
      deep: true,
      immediate: true,
    },
  },



  /* Model : 数据 */
  data() {
    return {
      //验证规则
      rules: {
        userName: [{ required: true, message: this.$ta('must|input|userName'), trigger: 'blur' }],
        password: [{ required: true, message: this.$ta('must|input|password'), trigger: 'change' }],
        newPassword1: [{ required: true, message: this.$ta('must|input|newPassword1'), trigger: 'change' }],
        newPassword2: [{ required: true, message: this.$ta('must|input|newPassword2'), trigger: 'change' }],
      },
      ruleForm:{
        userName:null,
        password:null,
        newPassword1:null,
        newPassword2:null,
      }
    }
  },

  /* 方法集合 */
  methods: {

    /** 处理更改 **/
    onHandleChange() {
      this.$refs.ruleForm.validate(valid => {
        if (valid) {

          if( this.ruleForm.newPassword1 == this.ruleForm.newPassword2 ){
            const p = { 'userName': this.ruleForm.userName,
              'password':this.ruleForm.password,
              'newPassword': this.ruleForm.newPassword1 };
            password(p)
                .then((res) => {
                  if(res.code === 200 ){
                    this.successAndLogout();
                  }else{
                    this.errHandleChange();
                  }
                })
                .catch((reason) => {
                  console.log(reason);
                  this.errHandleChange();
                });
          }else{
            this.$message.error(this.$t('passwordAgainErr'));
            this.errHandleChange();
          }
        } else {
          this.errHandleChange();
        }
      });
    },





    /** 处理更改 完成 **/
    okHandleChange() {
      this.handleChange = false;
      this.$emit('okHandleChange', true);
    },

    /** 处理更改 错误 **/
    errHandleChange() {
      this.handleChange = false;
      this.$emit('okHandleChange', false);
    },





    successAndLogout(){
      let secondsToGo = 5;
      const modal = this.$info({
        title: this.$t('linkInfoTitle'),
        content: this.$t('linkInfoContent1') + secondsToGo + this.$t('linkInfoContent2'),
        onOk() {
          logout()
          this.$router.push('/login')
          clearTimeout(timer);
        },
      });
      const interval = setInterval(() => {
        secondsToGo -= 1;
        modal.update({
          content: this.$t('linkInfoContent1') + secondsToGo + this.$t('linkInfoContent2'),
        });
      }, 1000);
      let timer = setTimeout(() => {
        clearInterval(interval);
        modal.destroy();
        logout()
        this.$router.push('/login')
      }, secondsToGo * 1000);
    },


  }



}
</script>

<style scoped>

</style>