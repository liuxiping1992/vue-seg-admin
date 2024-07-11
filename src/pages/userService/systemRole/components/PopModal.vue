<template>
  <div>
    <a-modal
        :title="aModal.title"
        v-model="aModal.visible"
        @cancel="handleCancel"
        :bodyStyle="{ maxHeight: '600px', overflowY: 'auto'}"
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

      <role-info v-show="this.aModal.showModel === popModalStatus.ROLEINFO"
        ref="RoleInfo"
        :role="roleInfo"
        @okHandleChange="roleInfoHandleOK"
      ></role-info>

      <permission-info v-show="this.aModal.showModel === popModalStatus.AUTHORITY"
        ref="PermissionInfo"
        :role="roleInfo"
        @okHandleChange="roleInfoHandleOK"
      ></permission-info>

    </a-modal>
  </div>
</template>




<script>
import RoleInfo from "./RoleInfo.vue";
import PermissionInfo from "./PermissionInfo.vue";
import {aModal,popModalStatus} from "./popModal.js";


export default {
  name: "PopModal",
  components: {PermissionInfo, RoleInfo},
  i18n: require("./i18n-popModal"),


  data: function () {
    return {
      loading: false,
      aModal,
      popModalStatus,
      roleInfo : null,
    }
  },


  methods: {
    //点击确定
    handleChange() {
      this.loading = true;

      switch (this.aModal.showModel) {
        case popModalStatus.ROLEINFO:
          this.$refs.RoleInfo.onHandleChange();
          break;

        case popModalStatus.AUTHORITY:
          this.$refs.PermissionInfo.onHandleChange();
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
    *     <pop-modal ref="PopModal" @handleChangeOK="handleChangeOK"/>
    *     this.$refs.PopModal.init(showModel, dataForm);
    */
    init(showModel, data) {
      console.log(data);

      switch (showModel) {
        case popModalStatus.ROLEINFO:
          this.showRoleInfo(data);
          break;

        case popModalStatus.AUTHORITY:
          this.showAuthority(data);
          break;

        default:
          break;
      }
    },


    /**
     * 弹窗显示 角色信息
     */
    showRoleInfo(data){
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.roleInfo");
      this.aModal.showModel = popModalStatus.ROLEINFO;
      this.roleInfo = data;
    },
    /**
     * 弹窗显示 角色权限信息
     */
    showAuthority(data){
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.permissionInfo");
      this.aModal.showModel = popModalStatus.AUTHORITY;
      this.roleInfo = data;
    },
    /** 用户信息 修改完成 **/
    roleInfoHandleOK(isSaveOk){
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