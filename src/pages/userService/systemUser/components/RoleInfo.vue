<template>
  <div>

    <vxe-table
        border
        resizable
        show-overflow
        keep-source
        ref="roleInfoTable"
        :loading="roleInfoLoading"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="tableData"
        :sort-config="{remote: true}"
    >


      <vxe-column type="checkbox" width="60"></vxe-column>
      <!-- 数据表格列 - 角色名称 -->
      <vxe-column field="roleName" :title="$t('roleInfo.roleName')" ></vxe-column>
      <!-- 数据表格列 - 角色中文描述 -->
      <vxe-column field="descriptionZh" :title="$t('roleInfo.descriptionZh')" ></vxe-column>
      <!-- 数据表格列 - 角色英文描述 -->
      <vxe-column field="descriptionEn" :title="$t('roleInfo.descriptionEn')" ></vxe-column>


    </vxe-table>


  </div>
</template>

<script>
import {findAll, getUserRoleByUserId, setUserRole} from "@/services/userService/systemRole.js";
import VXETable from "vxe-table";
import XEUtils from "xe-utils";

export default {
  name: "RoleInfo",
  components: {},
  i18n: require("./i18n-roleInfo"),




  props: {
    user: { requires: true },
  },

  watch: {
    user:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if( newVal == null ){
          this.errHandleChange();
        }else{
          this.loadRoleTable(); // 加载 角色 数据表格模板
          setTimeout(() => {
            this.loadRoleTableCheckbox(this.user.id);
          }, 200);

          console.log(newVal);
        }
      },
      deep: true,
      immediate: true,
    },
  },

  /* Model : 数据 */
  data() {
    return {
      roleInfoLoading: false,
      // 表格数据
      tableData: [],

    }
  },


  /* 方法集合 */
  methods: {
    /** 处理更改 **/
    onHandleChange() {
      const $table = this.$refs.roleInfoTable;

      const select = $table.getCheckboxRecords(); // 全选
      let ids = [];
      XEUtils.arrayEach(select, (item) => {
        let id = XEUtils.get(item, "id");
        id !== undefined && id !== null ? ids.push(id) : null;
      });

      setUserRole(this.user.id, ids)
        .then((res) => {
          if (res.code === 200) {
            setTimeout(() => {
              this.okHandleChange();
            }, 1000);
          }
        })
        .catch((reason) => {
          this.errHandleChange();
          console.log(reason);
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



    /* 获得数据清单 */
    loadRoleTable() {
      this.roleInfoLoading = true;
      findAll()
        .then((res) => {
          this.tableData = res.data;
          VXETable.modal.message({
            status: "success",
            content: this.$t("msg.loadRoleTable"),
          });
        })
        .catch((reason) => {
          reason !== undefined
              ? (this.roleInfoLoading = false)
              : (this.roleInfoLoading = false);
        });
    },


    loadRoleTableCheckbox(id){

      getUserRoleByUserId(id)
        .then((res) => {
          this.roleInfoLoading = true;

          let getID = XEUtils.property('id')
          let tableData = this.tableData;
          let returnData = res.data;
          let checkBoxData = [];
          XEUtils.arrayEach(returnData, (item) => {
            let returnDataId = getID(item);
            XEUtils.arrayEach(tableData, (item) => {
              let tableDataId = getID(item);
              if( tableDataId === returnDataId ){
                checkBoxData.push(item)
              }
            })
          })
          this.setCheckbox(checkBoxData);
          VXETable.modal.message({
            status: "success",
            content: this.$t("msg.loadCheckbox"),
          });
          this.roleInfoLoading = false;
        })
        .catch((reason) => {
          reason !== undefined
              ? (this.roleInfoLoading = false)
              : (this.roleInfoLoading = false);
        });
    },

    setCheckbox(checked) {
      const $table = this.$refs.roleInfoTable;
      $table.setCheckboxRow(checked, true); // 设置勾选的数据
      $table.updateData();
    },


  },


}
</script>

<style scoped>

</style>