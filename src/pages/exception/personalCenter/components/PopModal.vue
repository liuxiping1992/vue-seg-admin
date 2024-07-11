<template>
  <div>
    <a-modal
        :title="aModal.title"
        v-model="aModal.visible"
        :bodyStyle="{ maxHeight: '600px', overflowY: 'auto'}"
        @cancel="handleCancel"
        width="50%"
    >
      <template slot="footer">
        <a-button key="submit" type="primary" :loading="loading" @click="handleChange">
          {{$t('operation.submit')}}
        </a-button>
      </template>

      <account-association v-show="this.aModal.showModel === popModalStatus.ACCOUNTASSOCIATION"
        ref="UserInfo"
        :systemUser="systemUser"
        :wtsUser="wtsUser"
        @okHandleChange="userInfoHandleOK"
      ></account-association>

      <change-password
          v-show="this.aModal.showModel === popModalStatus.CHANGEPASSWORDE"
          ref="ChangePassword"
          :systemUser="systemUser"
          :wtsUser="wtsUser"
          @okHandleChange="userInfoHandleOK"
      >

      </change-password>


    </a-modal>
  </div>
</template>




<script>
import AccountAssociation from "./AccountAssociation.vue";
import ChangePassword from "./ChangePassword.vue";
import {aModal,popModalStatus} from "@/pages/exception/personalCenter/components/popModal";
import XEUtils from "xe-utils";

export default {
  name: "PopModal",
  components: {AccountAssociation,ChangePassword},
  i18n: require("./i18n-popModal"),


  data: function () {
    return {
      loading: false,
      aModal,
      popModalStatus,
      systemUser:null,
      wtsUser : null,
    }
  },


  methods: {
    //点击确定
    handleChange() {
      this.loading = true;

      switch (this.aModal.showModel) {
        case popModalStatus.ACCOUNTASSOCIATION:
          this.$refs.UserInfo.onHandleChange();
          break;

        case popModalStatus.CHANGEPASSWORDE:
          this.$refs.ChangePassword.onHandleChange();
          break;
        default:
          this.loading = true;
          break;
      }
    },


    //点击遮罩层或右上角叉或取消按钮的回调
    handleCancel(){
    },

    /*
    * 初始化显示表格
    *   父组件使用:
    *     <EditUser ref="EditUser" />
    *     this.$refs.EditUser.init(visible, dataForm);
    */
    init(showModel, data) {
      console.log(data);

      switch (showModel) {
        case popModalStatus.ACCOUNTASSOCIATION:
          this.showAccountAssociation(data);
          break;

        case popModalStatus.CHANGEPASSWORDE:
          this.showChangePassword(data);
          break;

        default:
          break;
      }
    },


    /**
     * 弹窗显示 关联账号
     */
    showAccountAssociation(data){
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.link");
      this.aModal.showModel = popModalStatus.ACCOUNTASSOCIATION;
      this.systemUser =  XEUtils.get(data, 'systemUser');
      this.wtsUser =  XEUtils.get(data, 'wtsUser');
    },

    /**
     * 弹窗显示 修改密码
     */
    showChangePassword(data){
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.changePassword");
      this.aModal.showModel = popModalStatus.CHANGEPASSWORDE;
      this.systemUser =  XEUtils.get(data, 'systemUser');
    },

    /** 用户信息 修改完成 **/
    userInfoHandleOK(isSaveOk){
      if(isSaveOk === true){
        this.loading = false;
        this.aModal.visible = false;
        this.$emit('handleChangeOK', true);
      }else{
        this.loading = false;
      }
    },


  },

}
</script>

<style scoped>

</style>