<template>
  <div>

    <a-form-model
        ref="ruleForm"
        :model="dataForm"
        :rules="rules"
        labelAlign="right"
        :labelCol="{ span: 6}"
        :wrapperCol="{ span: 12}"
    >

      <a-row>
        <a-col :span="12">
          <!--父id-->
          <a-form-model-item :label="$t('permissionInfo.parentId')" >
            <a-input v-model="dataForm.parentId" disabled />
          </a-form-model-item>
        </a-col>
        <a-col :span="12">
          <!--系统ID-->
          <a-form-model-item :label="$t('permissionInfo.id')" >
            <a-input v-model="dataForm.id" disabled />
          </a-form-model-item>
        </a-col>
      </a-row>

      <a-row>
        <a-col :span="12">
          <!--路由-->
          <a-form-model-item :label="$t('permissionInfo.router')" >
            <a-input v-model="dataForm.router" />
          </a-form-model-item>
        </a-col>
        <a-col :span="12">
          <!--菜单中文名称-->
          <a-form-model-item :label="$t('permissionInfo.name')" >
            <a-input v-model="dataForm.name" />
          </a-form-model-item>
        </a-col>
      </a-row>

      <a-row>
        <a-col :span="12">
          <!--URL链接地址-->
          <a-form-model-item :label="$t('permissionInfo.path')" >
            <a-input v-model="dataForm.path" />
          </a-form-model-item>
        </a-col>
        <a-col :span="12">
          <!--菜单图标样式-->
          <a-form-model-item :label="$t('permissionInfo.icon')" >
            <a-input v-model="dataForm.icon" />
          </a-form-model-item>
        </a-col>
      </a-row>

      <a-row>
        <a-col :span="12">
          <!--排序-->
          <a-form-model-item :label="$t('permissionInfo.sort')" >
            <a-input-number  :min="0" :max="999" v-model="dataForm.sort" />
          </a-form-model-item>
        </a-col>
        <a-col :span="12">
          <!--类型
          <a-form-model-item :label="$t('permissionInfo.type')" >
            <a-input v-model="dataForm.type" />
          </a-form-model-item>
          -->
        </a-col>
      </a-row>


      <!--描述-->
      <a-form-model-item :labelCol="{ span: 3}" :wrapperCol="{ span: 18}" :label="$t('permissionInfo.remark')">
        <a-input v-model="dataForm.remark" />
      </a-form-model-item>

      <!--忽略此路由-->
      <a-form-model-item :labelCol="{ span: 3}" :wrapperCol="{ span: 18}" :label="$t('permissionInfo.invisible')" >
        <a-switch v-model="dataForm.invisible" checked-children="开" un-checked-children="关" default-checked />
      </a-form-model-item>


      <!--权限许可
      <a-form-model-item :label="$t('permissionInfo.permission')" >
        <a-input v-model="dataForm.permission" />
      </a-form-model-item>
      -->
      <!-- Add Authority -->
      <a-form-model-item v-bind="formItemLayoutWithOutLabel">
        <a-button type="dashed" style="width: 60%" @click="addAuthority">
          <a-icon type="plus" /> Add Authority
        </a-button>
      </a-form-model-item>

      <!-- 权限输入 界面 -->
      <a-row :key="authority.key" v-for="(authority) in dataForm.authority" >
        <a-col :span="8">
          <!--权限英文名-->
          <a-form-model-item :labelCol="{ span: 12}" :wrapperCol="{ span: 12}" :label="$t('authority.authorityEN')" >
            <a-input v-model="authority.router" />
          </a-form-model-item>
        </a-col>
        <a-col :span="6">
          <!--权限中文名-->
          <a-form-model-item :labelCol="{ span: 12}" :wrapperCol="{ span: 12}" :label="$t('authority.authorityCN')" >
            <a-input v-model="authority.name" />
          </a-form-model-item>
        </a-col>
        <a-col :span="6">
          <!--排序-->
          <a-form-model-item :labelCol="{ span: 10}" :wrapperCol="{ span: 12}" :label="$t('permissionInfo.sort')" >
            <a-input-number  :min="0" :max="999" v-model="authority.sort" />
          </a-form-model-item>
        </a-col>
        <a-col :span="3">
          <!--移除-->
          <a-form-model-item :labelCol="{ span: 10}" :wrapperCol="{ span: 12}"  >
            <a-icon class="dynamic-delete-button" type="minus-circle-o" @click="removeAuthority(authority)" />
          </a-form-model-item>
        </a-col>
      </a-row>

<!--
      <a-form-model-item
          v-for="(authority, index) in buttonAuthority.permission"
          :key="authority.key"
          v-bind="index === 0 ? formItemLayout : {}"
          :label="index === 0 ? 'Domains' : ''"
          :prop="'domains.' + index + '.value'"
          :rules="{
        required: true,
        message: 'domain can not be null',
        trigger: 'blur',
      }"
      >
        <a-input
            v-model="authority.value"
            placeholder="please input domain"
            style="width: 60%; margin-right: 8px"
        />
        <a-icon
            v-if="buttonAuthority.permission.length > 1"
            class="dynamic-delete-button"
            type="minus-circle-o"
            :disabled="buttonAuthority.permission.length === 1"
            @click="removeAuthority(domain)"
        />
      </a-form-model-item>
-->





    </a-form-model>
  </div>
</template>

<script>
import XEUtils from "xe-utils";
import { defaultAuthority, defaultDataForm, rulesValidate } from "./permissionInfo.js";
import {permissionInfoStatus} from "./popModal.js";
import {saveMenuRouting} from "@/services/userService/permission.js";

export default {
  name: "permissionInfo",
  components: {},
  i18n: require("./i18n-permissionInfo"),

  props: {
    permission: { requires: true },
    permissionStatus: { requires: true },
  },
  watch: {
    permission:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);

        if( newVal == null ){
          this.dataForm = XEUtils.assign(defaultDataForm);
        }else{
          if(  this.permissionStatus == permissionInfoStatus.CREATEPAGE ){
            this.dataForm = XEUtils.assign(defaultDataForm);
            this.dataForm.parentId = XEUtils.get(newVal, 'id')
          }else{
            this.dataForm = XEUtils.omit(newVal, ['_X_ROW_KEY']);
          }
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


      formItemLayoutWithOutLabel: {
        wrapperCol: {
          xs: { span: 24, offset: 0 },
          sm: { span: 20, offset: 4 },
        },
      },

      //按钮权限
      buttonAuthority: {
        permission: [],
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
      return XEUtils.omit(inData, ['createTime', 'updateTime', '_X_ROW_CHILD', 'children','permission']);
    },

    /** 发送数据 **/
    sendEdit(upList){
      saveMenuRouting(upList)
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


    // 添加一个权限输入界面
    addAuthority() {
      let authority = {};
      Object.assign(authority, defaultAuthority)
      authority.parentId = this.dataForm.id;
      authority.key = Date.now();
      this.dataForm.authority.push(authority);
    },

    // 移除选中权限输入
    removeAuthority(item) {
      let index = this.dataForm.authority.indexOf(item);
      if (index !== -1) {
        this.dataForm.authority.splice(index, 1);
      }
    },


  },


}
</script>

<style scoped>

</style>