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
        <a-button key="back" @click="handleCancel">
          Return
        </a-button>
        <a-button key="submit" type="primary" :loading="loading" @click="handleChange">
          Submit
        </a-button>
      </template>

      <user-info v-show="this.aModal.showModel === popModalStatus.USERINFO"
        ref="UserInfo"
        :user="userInfo"
        @okHandleChange="userInfoHandleOK"
      ></user-info>
      <reset-password v-show="this.aModal.showModel === popModalStatus.RESETPASSWORD"
        ref="ResetPassword"
        :user="userInfo"
        @okHandleChange="userInfoHandleOK"
      ></reset-password>
      <role-info v-show="this.aModal.showModel === popModalStatus.ROLEINFO"
         ref="RoleInfo"
         :user="userInfo"
         @okHandleChange="userInfoHandleOK"
      ></role-info>

    </a-modal>
  </div>
</template>




<script>
import UserInfo from "./UserInfo.vue";
import ResetPassword from "./ResetPassword.vue";
import RoleInfo from "./RoleInfo.vue";
import {aModal,popModalStatus} from "./popModal.js";

export default {
  name: "PopModal",
  components: {RoleInfo, UserInfo,ResetPassword},
  i18n: require("./i18n-popModal"),


  data: function () {
    return {
      loading: false,
      aModal,
      popModalStatus,
      userInfo : null,
    }
  },


  methods: {
    //点击确定
    handleChange() {
      this.loading = true;

      switch (this.aModal.showModel) {
        case popModalStatus.USERINFO:
          this.$refs.UserInfo.onHandleChange();
          break;
        case popModalStatus.RESETPASSWORD:
          this.$refs.ResetPassword.onHandleChange();
          break;
        case popModalStatus.ROLEINFO:
          this.$refs.RoleInfo.onHandleChange();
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
        case popModalStatus.USERINFO:
          this.showUserInfo(data);
          break;

        case popModalStatus.RESETPASSWORD:
          this.showResetPassword(data);
          break;

        case popModalStatus.ROLEINFO:
          this.showRoleInfo(data);
          break;

        default:
          break;
      }
    },


    /**
     * 弹窗显示 用户信息
     */
    showUserInfo(data){
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.userInfo");
      this.aModal.showModel = popModalStatus.USERINFO;
      this.userInfo = data;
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

    /**
     * 弹窗显示 重置密码
     */
    showResetPassword(data){
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.resetPassword");
      this.aModal.showModel = popModalStatus.RESETPASSWORD;
      this.userInfo = data;
    },

    /**
     * 弹窗显示 角色编辑
     */
    showRoleInfo(data){
      this.aModal.visible = true;
      this.aModal.title = ' "' +data.userFullName + '"- ' + this.$ta('operation.edit|title.roleInfo');
      this.aModal.showModel = popModalStatus.ROLEINFO;
      this.userInfo = data;
    },


  },

}
</script>

<style scoped>

</style>