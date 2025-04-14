<template>
  <div>
    <vxe-table
        border
        resizable
        keep-source
        size="small"
        ref="permiTable"
        height="500"
        :loading="permiLoading"
        :tree-config="{
                transform: true,
                expandAll: false,
                rowField: 'id',
                parentField: 'parentId',
              }"
        :row-config="{ isCurrent: true, isHover: true }"
        row-id="id"
        :checkbox-config="permiCheckboxConfig"
        :data="permiData"
    >
      <!-- 路由 -->
      <vxe-column type="checkbox" field="router" :title="$t('permissionInfo.router')" tree-node >
        <template #edit="{ row }">
          <vxe-input v-model="row.router" type="text"></vxe-input>
        </template>
      </vxe-column>

      <!-- 类型-->
      <vxe-column field="type" :title="$t('permissionInfo.type')" align="center" width="80" >
        <template #default="{ row }">
          <!-- 菜单 -->
          <div v-if="row.type === 0 && row.parentId === '0' ">
            <vxe-button status="primary" size="mini" :content="$t('rowFormat.type.menu')" disabled ></vxe-button>
          </div>
          <!-- 页面 -->
          <div v-else-if="row.type === 0 && row.parentId !== '0' ">
            <vxe-button status="success" size="mini" :content="$t('rowFormat.type.page')" disabled ></vxe-button>
          </div>
          <!-- 按钮权限 -->
          <div v-else-if="row.type === 1 ">
            <vxe-button status="info" size="mini" :content="$t('rowFormat.type.buttonAuthority')" round disabled ></vxe-button>
          </div>
          <!-- 错误 -->
          <div v-else>
            <vxe-button status="danger" size="mini" :content="$t('rowFormat.type.Error')" disabled ></vxe-button>
          </div>
        </template>
      </vxe-column>

      <!-- 菜单中文名称 -->
      <vxe-column field="name" :title="$t('permissionInfo.name')"></vxe-column>
      <!-- 权限 -->
      <vxe-column field="authority" :title="$t('permissionInfo.authority')" >
        <template #default="{ row }">
          <vxe-checkbox-group v-model="authoritys">
            <vxe-checkbox :key="authority.id" v-for="(authority) in row.authority"
                          :content="authority.name"  :label="authority.id"

            ></vxe-checkbox>
          </vxe-checkbox-group>
        </template>
      </vxe-column>

    </vxe-table>



  </div>
</template>

<script>

import XEUtils from "xe-utils";
import VXETable from "vxe-table";
import {findAllMenuRouting, getPermissionByRoleId } from "@/services/userService/permission";
import {setRolePermission} from "@/services/userService/systemRole";

export default {
  name: "PermissionInfo",
  components: {},
  i18n: require("./i18n-permissionInfo"),


  props: {
    role: { requires: true },
  },

  watch: {
    role:{
      handler(newVal, oldVal) {
        console.log(newVal, oldVal);
        if(newVal == null){
          this.errHandleChange();
        } else {
          // 优化异步加载时序，使用Promise链式调用
          this.loadPermiTable()
            .then(() => {
              // 基础表格加载完成后再加载权限
              return this.loadPermiTableCheckbox(this.role.id);
            })
            .catch(err => {
              console.error('加载权限数据失败', err);
              this.errHandleChange();
            });
        }
      },
      deep: true,
      immediate: true,
    },
  },



  data: function () {
    return {
      permiLoading: false,
      permiData: [],
      permiCheckboxConfig: {
        labelField: "router",
        checkRowKeys: [],
        checkStrictly: true,
      },

      authoritys:[],
    }
  },



  computed:{
  },

  created() {
  },

  methods: {
    /** 处理更改 **/
    onHandleChange() {

      const $table = this.$refs.permiTable;

      const IndeterminateselectRecords = $table.getCheckboxIndeterminateRecords(); // 半选
      const selectRecords = $table.getCheckboxRecords(); // 全选
      const select = IndeterminateselectRecords.concat(selectRecords);
      // 获取选择的ids
      let ids = this.authoritys;
      XEUtils.arrayEach(select, (item) => {
        let id = XEUtils.get(item, "id");
        id !== undefined && id !== null ? ids.push(id) : null;
      });

      setRolePermission(this.role.id, ids)
        .then((res) => {
          if (res.code === 200) {
            setTimeout(() => {
              this.okHandleChange();
            }, 1000);
          }
        })
        .catch((reason) => {
          reason !== undefined
              ? (this.permiLoading = false)
              : (this.permiLoading = false);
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



    /* 许可权限表格 加载基础表格 */
    loadPermiTable() {
      this.permiLoading = true;
      return findAllMenuRouting() // 返回Promise以便链式调用
        .then((res) => {
          this.permiData = res.data;
          this.permiLoading = false;
          return res; // 返回结果以便链式调用
        })
        .catch((reason) => {
          this.permiLoading = false;
          console.error('加载菜单路由失败', reason);
          throw reason; // 抛出错误以便链式调用
        });
    },







    /* 许可权限表格 的勾选状态  */
    loadPermiTableCheckbox(roleID) {
      this.permiLoading = true;
      // 返回Promise以便链式调用
      return getPermissionByRoleId(roleID)
        .then((res) => {
          this.permiLoading = false;
          if (!res.data) {
            console.error('获取权限数据为空');
            VXETable.modal.message({
              status: "warning",
              content: "权限数据为空！",
            });
            return res;
          }

          // 使用nextTick确保表格已完全渲染
          this.$nextTick(() => {
            try {
              this.$refs.permiTable.setAllTreeExpand(true); //展开所有
              this.setCheckbox(res.data);
              VXETable.modal.message({
                status: "success",
                content: "加载数据完成！",
              });
            } catch (error) {
              console.error('设置权限勾选状态失败', error);
              VXETable.modal.message({
                status: "error",
                content: "设置权限勾选状态失败！",
              });
            }
          });

          return res;
        })
        .catch((reason) => {
          this.permiLoading = false;
          console.error('获取角色权限失败', reason);
          VXETable.modal.message({
            status: "error",
            content: "获取角色权限失败！",
          });
          throw reason;
        });
    },

    /* 许可权限表格 设置复选框的勾选状态 */
    setCheckbox(checked) {
      const $table = this.$refs.permiTable;

      // 添加数据校验
      if (!checked || !Array.isArray(checked.permissions)) {
        console.error('权限数据格式不正确', checked);
        return;
      }

      try {
        //const fullData = $table.getTableData().fullData;      // 表格 的数据
        //const tableData = $table.getTableData().tableData;    // 表格 的数据
        //this.permiCheckboxConfig.checkStrictly = true;        // 复选框 关闭联动
        $table.setCheckboxRow(checked.permissions, true); // 设置勾选的数据
        //this.permiCheckboxConfig.checkStrictly = false; // 复选框 启用联动
        $table.updateData();
        this.authoritys = Array.isArray(checked.authoritys) ? checked.authoritys : [];
      } catch (err) {
        console.error('设置权限勾选失败', err);
        throw err;
      }
    },




  },


}
</script>

<style scoped>

</style>