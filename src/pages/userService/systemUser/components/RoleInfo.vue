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
        if(newVal == null){
          this.errHandleChange();
        } else {
          // 优化异步加载时序，使用Promise链式调用
          this.loadRoleTable()
            .then(() => {
              // 基础表格加载完成后再加载角色
              return this.loadRoleTableCheckbox(this.user.id);
            })
            .catch(err => {
              console.error('加载角色数据失败', err);
              this.errHandleChange();
            });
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
      return findAll() // 返回Promise以便链式调用
        .then((res) => {
          this.tableData = res.data;
          this.roleInfoLoading = false;
          VXETable.modal.message({
            status: "success",
            content: this.$t("msg.loadRoleTable"),
          });
          return res; // 返回结果以便链式调用
        })
        .catch((reason) => {
          this.roleInfoLoading = false;
          console.error('加载角色表格失败', reason);
          VXETable.modal.message({
            status: "error",
            content: "加载角色表格失败！",
          });
          throw reason; // 抛出错误以便链式调用
        });
    },


    loadRoleTableCheckbox(id){
      this.roleInfoLoading = true;
      // 返回Promise以便链式调用
      return getUserRoleByUserId(id)
        .then((res) => {
          if (!res.data || !Array.isArray(res.data)) {
            console.error('获取用户角色数据为空或格式不正确');
            this.roleInfoLoading = false;
            VXETable.modal.message({
              status: "warning",
              content: "用户角色数据为空！",
            });
            return res;
          }

          // 使用nextTick确保表格已完全渲染
          this.$nextTick(() => {
            try {
              let getID = XEUtils.property('id');
              let tableData = this.tableData;
              let returnData = res.data;
              let checkBoxData = [];

              // 优化查找匹配角色的逻辑
              // 创建一个映射表以提高查找效率
              const returnDataMap = {};
              returnData.forEach(item => {
                returnDataMap[getID(item)] = true;
              });

              // 过滤表格数据找到匹配的角色
              checkBoxData = tableData.filter(item => {
                return returnDataMap[getID(item)];
              });

              this.setCheckbox(checkBoxData);
              VXETable.modal.message({
                status: "success",
                content: this.$t("msg.loadCheckbox"),
              });
            } catch (error) {
              console.error('设置角色勾选状态失败', error);
              VXETable.modal.message({
                status: "error",
                content: "设置角色勾选状态失败！",
              });
            } finally {
              this.roleInfoLoading = false;
            }
          });

          return res;
        })
        .catch((reason) => {
          this.roleInfoLoading = false;
          console.error('获取用户角色失败', reason);
          VXETable.modal.message({
            status: "error",
            content: "获取用户角色失败！",
          });
          throw reason;
        });
    },

    setCheckbox(checked) {
      if (!checked || !Array.isArray(checked) || checked.length === 0) {
        console.info('没有角色需要勾选');
        return;
      }

      try {
        const $table = this.$refs.roleInfoTable;
        $table.setCheckboxRow(checked, true); // 设置勾选的数据
        $table.updateData();
      } catch (err) {
        console.error('设置角色勾选失败', err);
        throw err;
      }
    },


  },


}
</script>

<style scoped>

</style>