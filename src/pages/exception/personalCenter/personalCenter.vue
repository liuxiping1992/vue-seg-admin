<template>
  <page-layout :title="$t('title')">
    <pop-modal ref="PopModal" @handleChangeOK="handleChangeOK"/>

    <a-card :bordered="false">

      <!--系统用户-->
      <detail-list :title="$t('systemUser.title')">
        <div v-if="systemUser != undefined " >

          <detail-list-item :term="$t('systemUser.id')">{{systemUser.id}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.userId')">{{systemUser.userId}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.userName')">{{systemUser.userName}}</detail-list-item>

          <detail-list-item :term="$t('systemUser.userFullName')">{{systemUser.userFullName}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.leibie')">{{systemUser.leibie}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.email')">{{systemUser.email}}</detail-list-item>

          <detail-list-item :term="$t('systemUser.deptName')">{{systemUser.deptName}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.deptCode')">{{systemUser.deptCode}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.costCenter')">{{systemUser.costCenter}}</detail-list-item>

          <detail-list-item :term="$t('systemUser.joinDate')">{{systemUser.joinDate}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.phoneNumber')">{{systemUser.phoneNumber}}</detail-list-item>
          <detail-list-item :term="$t('systemUser.zjhm')">
            {{formatzjhm(systemUser.zjhm)}}
          </detail-list-item>

          <detail-list-item :term="$t('systemUser.type')">{{systemUser.type}}</detail-list-item>


          <!--修改密码	-->
          <detail-list-item :term="$t('changePassword')" v-show="systemUser.type != 'NTWTS'">
            <vxe-button
                v-if="systemUser.type != 'NTWTS'"
                size="mini"
                status="primary"
                :content="$t('changePassword')"
                @click="openPassword"
            ></vxe-button>
          </detail-list-item>


        </div>
      </detail-list>
      <a-divider style="margin-bottom: 32px"/>

      <!-- 许可 -->
      <div class="title">{{$t('permissions.title')}}</div>
      <vxe-table
          :data="permissions">
        <vxe-column type="seq" width="60"></vxe-column>
        <vxe-column field="id" :title="$t('permissions.page')"></vxe-column>
        <vxe-column field="operation" :title="$t('permissions.authority')"></vxe-column>
      </vxe-table>
      <a-divider style="margin-bottom: 32px"/>


    </a-card>



  </page-layout>
</template>

<script>
import PageLayout from "@/layouts/PageLayout";
import DetailList from '../../../components/tool/DetailList'
const DetailListItem = DetailList.Item

import {getPersonalCenter} from "@/services/userService/systemUser";

import PopModal from  "./components/PopModal.vue"
import {popModalStatus} from "@/pages/exception/personalCenter/components/popModal";

export default {
  name: "personalCenter",
  i18n: require("./i18n"),



  // 注册组件
  components: {PageLayout,DetailList,DetailListItem,PopModal},


  /* Model : 数据 */
  data() {
    return {
      permissions: undefined,
      routesTree:undefined,
      systemUser:undefined,
      user:undefined,
    }
  },


  created() {
    this.getUser();
  },


  /* 方法集合 */
  methods: {
    formatzjhm(zjhm){
      //return zjhm.replace(/(.{6}).*(.{4})/, "$1********$2");
      return zjhm !== undefined ? zjhm.replace(/(.{6}).*/, "$1************") : '';

    },

    getUser(){
      getPersonalCenter()
        .then((res) => {
          if (res.code == 200) {
            this.permissions = res.data.permissions;
            this.routesTree = res.data.routesTree;
            this.systemUser = res.data.systemUser;
            this.user = res.data.user;
            //this.$message.success(res.msg, 3)
            setTimeout(() => {
              this.checkOpenLink();
            }, 2000);

          }else{
            this.error = res.msg
          }
        })
    },



    /* 打开修改密码 */
    openPassword(){
      this.$refs.PopModal.init(popModalStatus.CHANGEPASSWORDE, {'systemUser':this.systemUser, 'wtsUser':this.wtsUser} );
    },


    /* 关闭弹窗的回调 */
    handleChangeOK(isSaveOk){
      if(isSaveOk) {
        this.getUser();
      }
    },
  }









}
</script>


<style lang="less" scoped>
.title {
  color: @title-color;
  font-size: 16px;
  font-weight: bolder;
  margin-bottom: 16px;
}
</style>