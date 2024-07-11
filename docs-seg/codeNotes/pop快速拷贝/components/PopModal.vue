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


      <part-look
          ref="PartLook"
          v-show="this.aModal.showModel === popModalStatus.PARTLOOK"
          :warehouseId="this.warehouseId"
          @okHandleChange="partLookHandleOK"
      ></part-look>

      <part-leave
          ref="PartLeave"
          v-show="this.aModal.showModel === popModalStatus.PARTLEAVE"
          :warehouseId="this.warehouseId"
          @okHandleChange="partLeaveHandleOK"
      ></part-leave>

      <part-move
          ref="PartMove"
          v-show="this.aModal.showModel === popModalStatus.PARTMOVE"
          :warehouseId="this.warehouseId"
          @okHandleChange="partMoveHandleOK"
      ></part-move>





    </a-modal>
  </div>
</template>




<script>
import partLook from "./partLook";
import partLeave from "./partLeave";
import partMove from "./partMove";
import {aModal,popModalStatus} from "./popModal.js";

export default {
  name: "PopModal",
  components: {partLook, partLeave, partMove},
  i18n: require("./i18n-popModal"),


  data: function () {
    return {
      loading: false,
      aModal,
      popModalStatus,
      warehouseId : null,
    }
  },


  methods: {


    /*
    * 父组件 调用 显示哪个弹窗内容
    */
    init(showModel, data) {
      console.log(data);

      switch (showModel) {
        case popModalStatus.PARTLOOK:
          this.showPartLook(data);
          break;

        case popModalStatus.PARTLEAVE:
          this.showPartLeave(data);
          break;

        case popModalStatus.PARTMOVE:
          this.showPartMove(data);
          break;


        default:
          break;
      }
    },

    /**
     *  pop组件 点击确定
     *  通知哪个子组件执行对应的方法
     */
    handleChange() { debugger
      this.loading = true;    // 提交按钮 转圈圈

      switch (this.aModal.showModel) {

        case popModalStatus.PARTLOOK:
          this.$refs.PartLook.onHandleChange();
          break;

        case popModalStatus.PARTLEAVE:
          this.$refs.PartLeave.onHandleChange();
          break;

        case popModalStatus.PARTMOVE:
          this.$refs.PartMove.onHandleChange();
          break;

        default:
          this.loading = true;  // 提交按钮 转圈圈
          break;
      }
    },

    /**
     *  pop组件
     *  点击 右上角叉 或 取消按钮
     */
    handleCancel(){
      this.loading = false;         // 取消 提交按钮 转圈圈
      this.aModal.visible = false;  // 关闭pop组件的显示
    },



    /**
     * 子组件 查看弹窗
     */
    showPartLook(data){
      this.warehouseId = null;
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.partLook");
      this.aModal.showModel = popModalStatus.PARTLOOK;
      this.warehouseId = data.id;
    },
    /** 子组件 @okHandleChange 关联的方法
     * 查看 修改完成
     **/
    partLookHandleOK(isSaveOk){
      if(isSaveOk === true){
        this.loading = false;               // 取消 提交按钮 转圈圈
        this.aModal.visible = false;        // 关闭pop组件的显示
        this.$emit('handleChangeOK', true); // 调用 父组件@handleChangeOK 关联的方法
      }else{
        this.loading = false;               // 取消 提交按钮 转圈圈
      }
    },


    /**
     * 子组件 出库弹窗
     */
    showPartLeave(data){
      this.warehouseId = null;
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.partLeave");
      this.aModal.showModel = popModalStatus.PARTLEAVE;
      this.warehouseId = data.id;
    },
    /** 子组件 @okHandleChange 关联的方法
     * 出库 修改完成
     **/
    partLeaveHandleOK(isSaveOk){ debugger
      if(isSaveOk === true){
        this.loading = false;               // 取消 提交按钮 转圈圈
        this.aModal.visible = false;        // 关闭pop组件的显示
        this.$emit('handleChangeOK', true); // 调用 父组件@handleChangeOK 关联的方法
      }else{
        this.loading = false;               // 取消 提交按钮 转圈圈
      }
    },


    /**
     * 子组件 转库弹窗
     */
    showPartMove(data){
      this.warehouseId = null;
      this.aModal.visible = true;
      this.aModal.title = this.$t("title.partMove");
      this.aModal.showModel = popModalStatus.PARTMOVE;
      this.warehouseId = data.id;
    },
    /** 子组件 @okHandleChange 关联的方法
     * 转库 修改完成
     **/
    partMoveHandleOK(isSaveOk){
      if(isSaveOk === true){
        this.loading = false;               // 取消 提交按钮 转圈圈
        this.aModal.visible = false;        // 关闭pop组件的显示
        this.$emit('handleChangeOK', true); // 调用 父组件@handleChangeOK 关联的方法
      }else{
        this.loading = false;               // 取消 提交按钮 转圈圈
      }
    },





  },

}
</script>

<style scoped>

</style>