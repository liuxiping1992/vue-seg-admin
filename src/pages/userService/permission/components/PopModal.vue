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

      <permission-info v-show="this.aModal.showModel === popModalStatus.PERMISSIONINFO"
                 ref="PermissionInfo"
                 :permission="permissionInfo"
                 :permissionStatus="permissionStatus"
                 @okHandleChange="permissionInfoHandleOK"
      ></permission-info>




    </a-modal>
  </div>
</template>




<script>
import PermissionInfo from "./PermissionInfo.vue";
import {aModal, permissionInfoStatus, popModalStatus} from "./popModal.js";


export default {
  name: "PopModal",
  components: {PermissionInfo},
  i18n: require("./i18n-popModal"),


  data: function () {
    return {
      loading: false,
      aModal,
      popModalStatus,
      permissionInfo : null,
      permissionStatus : null,
    }
  },


  methods: {
    //点击确定
    handleChange() {
      this.loading = true;

      switch (this.aModal.showModel) {
        case popModalStatus.PERMISSIONINFO:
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
    init(showModel, data, title ) {
      console.log(data);

      switch (showModel) {
        case popModalStatus.PERMISSIONINFO:
          this.showPermissionInfo(data, title);
          break;

        default:
          break;
      }
    },


    /**
     * 弹窗显示 权限信息
     */
    showPermissionInfo(data, title){
      this.aModal.visible = true;
      this.permissionStatus = title;
      switch (title) {
        case permissionInfoStatus.CREATEMENU:
          this.aModal.title = this.$t("title.createMenu");            // 创建菜单
          break;
        case permissionInfoStatus.EDITMENU:
          this.aModal.title = this.$t("title.editMenu");              // 编辑菜单
          break;
        case permissionInfoStatus.CREATEPAGE:
          this.aModal.title = this.$t("title.createPage");            // 创建页面
          break;
        case permissionInfoStatus.EDITPAGE:
          this.aModal.title = this.$t("title.editPage");              // 编辑页面
          break;
        default:
          this.aModal.title = this.$t("title.undefined");             // 未定义
          break;
      }
      this.aModal.showModel = popModalStatus.PERMISSIONINFO;
      this.permissionInfo = data;
    },

    /** 用户信息 修改完成 **/
    permissionInfoHandleOK(isSaveOk){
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