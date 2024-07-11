<template>

  <div>
    <vxe-pulldown ref="selectPageRef" transfer>
      <template #default>
        <vxe-input
            v-model="tablePage.params.userFullName"
            suffix-icon="vxe-icon-table"
            :disabled = "!enabled"
            @keyup="searchEvent"
            @focus="focusEvent"
            @suffix-click="suffixClick"
        ></vxe-input>
      </template>
      <template #dropdown>
        <div class="my-dropdown4" v-show="enabled">

          <vxe-table
              border
              resizable
              show-overflow
              keep-source
              size="mini"
              :show-header="false"
              :loading="loading"
              :row-config="{ isCurrent: true, isHover: true }"
              :data="tableData"
              @cell-click="cellClickEvent"
          >
            <!-- 数据表格列 - 用户姓名 -->
            <vxe-column field="userFullName" ></vxe-column>

          </vxe-table>

          <vxe-pager
              size="mini"
              :loading="loading"
              :current-page="tablePage.currentPage"
              :page-size="tablePage.pageSize"
              :total="tablePage.totalResult"
              :layouts="[ 'PrevPage', 'FullJump','PageCount', 'NextPage' ]"
              @page-change="handlePageChange"
          >
          </vxe-pager>

        </div>
      </template>


    </vxe-pulldown>


  </div>


</template>

<script>
import {findPage} from "@/services/userService/systemUser";

export default {
  props: ['userFullName','temp','disabled'],

  data () {
    return {
      enabled: true,
      loading: false,
      // 表格数据
      tableData: [],
      // 表格分页
      tablePage: {
        currentPage: 1,
        pageSize: 10,
        totalResult: 0,
        params: {
          userFullName:null,
        },
      },

      result:{
        lable: '',
        value: ''
      },
    }
  },

  watch: {
    userFullName: {
      handler(newVal) {
        this.tablePage.params.userFullName = newVal;
      },
      deep: true,
      immediate: true,
    },
    disabled: {
      handler(newVal) {
        this.enabled = !newVal;
      },
      deep: true,
      immediate: true,
    },



  },

  mounted () {
    this.searchEvent()
  },
  methods: {

    /* 分页设置更改 */
    handlePageChange({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage; // 赋值 第几页
      this.tablePage.pageSize = pageSize; // 赋值 每页数量
      this.findList();
    },

    searchEvent() {
      this.findList();
    },
    /* 获得数据清单 */
    findList() {
      this.loading = true;
      findPage(this.tablePage)
          .then((res) => {
            const res_data = res.data;
            this.tablePage.totalResult = res_data.total; // 回传 数据总量
            this.tableData = res_data.records;
            this.loading = false;
          })
          .catch((reason) => {
            reason !== undefined
                ? (this.loading = false)
                : (this.loading = false);
          });
    },



    /*焦点事件*/
    focusEvent () {
      const $pulldown = this.$refs.selectPageRef
      if ($pulldown) {
        $pulldown.showPanel()
      }
    },
    /*后缀单击*/
    suffixClick  () {
      const $pulldown = this.$refs.selectPageRef
      if ($pulldown) {
        $pulldown.togglePanel()
      }
    },


    /* 单元格单击事件 */
    cellClickEvent ({ row }) {
      const $pulldown = this.$refs.selectPageRef
      if ($pulldown) {
        this.tablePage.params.userFullName = row.userFullName;
        let obj = {
          temp: this.temp,
          sysUser: row
        }
        this.$emit('func', obj)
        $pulldown.hidePanel()
      }
    },
  }
}
</script>

<style scoped>
.my-dropdown4 {
  /*width: 500px;*/
  /*height: 300px;*/
  background-color: #fff;
  box-shadow: 0 0 6px 2px rgba(0, 0, 0, 0.1);
}
</style>