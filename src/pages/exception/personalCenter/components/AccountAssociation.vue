<template>

  <a-form-model
      ref="ruleForm"
      :labelCol="{ span: 4 }"
      :wrapperCol="{ span: 18 }"
  >

    <!--系统用户信息 id-->
    <a-form-model-item :label="$t('id')" >
      <a-input v-model="systemUser.id" disabled />
    </a-form-model-item>
    <!--系统用户信息 用户名-->
    <a-form-model-item :label="$t('userName')" >
      <a-input v-model="systemUser.userName" disabled />
    </a-form-model-item>


    <!--NT账号用户名-->
    <a-form-model-item
        :label="$t('NTuserName')"
    >
      <a-input
          :disabled ="disShow.NT"
          v-model="NTuserName"
      />
    </a-form-model-item>

    <!--NT账号用密码-->
    <a-form-model-item
        v-if="!disShow.NT"
        :label="$t('NTpassword')"
    >
      <a-input-password
          v-model="NTpassword"/>
    </a-form-model-item>

    <!--劳勤工号-->
    <a-form-model-item
        v-if="!disShow.WTS"
        :label="$t('WTSuserCode')"
    >
      <a-input v-model="WTSuserCode" />
    </a-form-model-item>

    <!--劳勤身份证
    <a-form-model-item :label="$t('WTSzjhm')" >
      <a-input-password v-model="WTSzjhm" />
    </a-form-model-item>
    -->
  </a-form-model>
</template>

<script>
import XEUtils from "xe-utils";
import {accountLinkNTandWTS} from "@/services/userService/systemUser"
import {logout} from '@/services/userService/systemUser'

export default {
  name: "AccountAssociation",
  components: {},
  i18n: require("./i18n-accountAssociation"),


  props: {
    systemUser: { requires: true },
    wtsUser: { requires: true },
  },



  watch: {
    systemUser:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( XEUtils.has(newVal, 'userName') ){
          if( XEUtils.get(newVal, 'type') == 'NT' ){
            this.NTuserName = XEUtils.get(newVal, 'userName');
            this.disShow.NT = true;
          }
        }
      },
      deep: true,
      immediate: true,
    },
    wtsUser:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( XEUtils.has(newVal, 'userCode') ){
          this.WTSuserCode = XEUtils.get(newVal, 'userCode');
          this.disShow.WTS = true;
        }
      },
      deep: true,
      immediate: true,
    },
  },




  /* Model : 数据 */
  data() {
    return {
      NTuserName:null,
      NTpassword:null,
      WTSuserCode:null,
      disShow:{
        NT:false,
        WTS:false,
      }
    }
  },

  /* 方法集合 */
  methods: {
    /** 处理更改 **/
    onHandleChange() {
      const p = { 'systemUserId': this.systemUser.id,
        'NTuserName':this.NTuserName,'NTpassword':this.NTpassword,
        'WTSuserCode':this.WTSuserCode};
      accountLinkNTandWTS(p)
        .then((res) => {
          if(res.code === 200 ){
            //this.okHandleChange();
            this.successAndLogout();
          }else{
            this.errHandleChange();
          }
        })
        .catch((reason) => {
          console.log(reason);
          this.errHandleChange();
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