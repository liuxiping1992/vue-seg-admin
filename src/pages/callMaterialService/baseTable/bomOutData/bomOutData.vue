<template>
  <div :style="`min-height: ${pageMinHeight}px`">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <a-button shape="round" size="small" @click="onBackRouter" icon="double-left">
            {{$t('back')}}
        </a-button>
        <span class="box-card-title">{{ $t('bomOutDataManagement') }}</span>
      </div>

      <vxe-toolbar perfect :refresh="{ query: reload }" export custom>
        <!-- 左侧按钮列表 -->
        <template #buttons>
          <a-space size="middle" style="margin-left: 12px;">

            <!--搜索区 -->
            <!-- 产品总成号码 -->
            <vxe-input size="mini" v-model="tablePage.params.material" :placeholder="$ta('please|input|material')" clearable></vxe-input>
            <!-- 工厂代码 -->
            <vxe-input size="mini" v-model="tablePage.params.plant" :placeholder="$ta('please|input|plant')" clearable></vxe-input>
            <!-- 零件号码 -->
            <vxe-input size="mini" v-model="tablePage.params.component" :placeholder="$ta('please|input|component')" clearable></vxe-input>
            <!-- 单位 -->
            <vxe-input size="mini" v-model="tablePage.params.units" :placeholder="$ta('please|input|units')" clearable></vxe-input>

            <!--过滤搜索按钮 -->
            <a-button size="small" type="primary" class="search-btn" @click="searchEvent" icon="search">
              {{ $t('search') }}
            </a-button>
          </a-space>
        </template>

        <!-- 右侧按钮列表 -->
        <template #tools>
          <a-space size="middle" style="margin-right: 12px;">
            <!--重新获取BOM数据 按钮-->
            <a-button size="small" type="primary" class="regain-btn" @click="regainDBEvent()" icon="reload">
              {{$t('regainDB')}}
            </a-button>
          </a-space>
        </template>
      </vxe-toolbar>

      <vxe-table
          border
          resizable
          show-overflow
          show-header-overflow
          keep-source
          ref="xTable"
          :print-config="{}"
          :export-config="{types: ['csv'], modes: ['current']}"
          :loading="loading"
          :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
          :row-config="{ isCurrent: true, isHover: true }"
          :data="tableData"
          :sort-config="{remote: false, trigger:'cell'}"
      >
			<!-- 数据表格列 - 排序 -->
			<vxe-column type="seq" title="No." width="60"></vxe-column>
			<!-- 数据表格列 - 产品总成号码 -->
			<vxe-column field="material"
						:title="$t('material')"
						:visible="true"
						sortable
			></vxe-column>
      <!-- 数据表格列 - 工厂代码 -->
      <vxe-column field="plant"
                  :title="$t('plant')"
                  :visible="true"
                  sortable
      ></vxe-column>
      <!-- 数据表格列 - 零件号码 -->
      <vxe-column field="component"
                  :title="$t('component')"
                  :visible="true"
                  sortable
      ></vxe-column>
			<!-- 数据表格列 - 数量 -->
			<vxe-column field="quantity"
						:title="$t('quantity')"
						:visible="true"
						sortable
			></vxe-column>
			<!-- 数据表格列 - 单位 -->
			<vxe-column field="units"
						:title="$t('units')"
						:visible="true"
						sortable
			></vxe-column>
		</vxe-table>

      <!-- 分页 -->
      <vxe-pager
          :loading="loading"
          :current-page="tablePage.currentPage"
          :page-size="tablePage.pageSize"
          :total="tablePage.totalResult"
          :page-sizes="[ 1, 2, 10, 20, 100, 1000]"
          :layouts="[ 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total', ]"
          @page-change="handlePageChange"
      >
      </vxe-pager>
    </el-card>
  </div>
</template>

<script>


	import VXETable from "vxe-table";
import {findPage, regainDB} from "@/services/callMaterialService/bomOutData.js";
import {mapState} from "vuex";

export default {
	name: "bomOutData",
	i18n: require("./i18n"),
	components: {},

		/* 权限校验注入设置 */
		authorize: {
		},


		computed: {
			...mapState("setting", ["pageMinHeight"]),
		},

		/* Model : 数据 */
		data() {
			return {
				loading: false,
				tableData: [],
				tablePage: {
					currentPage: 1,
					pageSize: 10,
					totalResult: 0,
					params: {},
				},
			}
		},



		created() {
			this.getPage();
		},

		/* 方法集合 */
		methods: {
			/* 返回上一页 */
			onBackRouter() {
				this.$router.go(-1);
			},
			/* 分页设置更改 */
			handlePageChange({ currentPage, pageSize }) {
				this.tablePage.currentPage = currentPage;
				this.tablePage.pageSize = pageSize;
				this.getPage();
			},
			/* 重新加载 */
			reload() {
				const $table = this.$refs.xTable;
				this.cleanSearch(); // 清除搜索框
					$table.clearAll(); // 清除所有状态
				return this.getPage();
			},
			/* 搜索事件 */
			searchEvent(){
				this.tablePage.currentPage = 1;
				const $table = this.$refs.xTable;
					$table.clearAll(); // 清除所有状态
				return this.getPage();
			},
			/* 清除搜索框 */
			cleanSearch(){
				this.tablePage.currentPage = 1;
				this.tablePage.params = {}
			},
			/* 获得数据清单 */
			getPage() {
				this.loading = true;
				findPage(this.tablePage)
						.then((res) => {
							const res_data = res.data;
							this.tablePage.totalResult = res_data.total; // 回传 数据总量
							this.tableData = res_data.records;
							this.loading = false;
							VXETable.modal.message({
								status: "success",
								content: this.$ta("load|data|success"),
							});
						})
						.catch((reason) => {
							reason !== undefined
									? (this.loading = false)
									: (this.loading = false);
						});
			},

      /* 操作表头 重新获取BOM数据按钮 */
      async regainDBEvent () {
        const type = await VXETable.modal.confirm(this.$t("regainDBMsg"))
        if (type === 'confirm') {
          this.doRegainDB();
        }
      },
      /* 重新获取BOM数据 */
      doRegainDB(){
        this.loading = true;
        regainDB()
            .then((res) => {
              this.loading = false;
              const res_data = res.data;
              if (res_data===true){
                this.getPage();
                VXETable.modal.message({
                  status: "success",
                  content: this.$ta("regainDB|success"),
                });
              }else{
                VXETable.modal.message({
                  status: "error",
                  content: this.$ta("regainDB|err"),
                });
              }

            })
            .catch((reason) => {
              reason !== undefined
                  ? (this.loading = false)
                  : (this.loading = false);
            });
      }


		},


	}
</script>


<style scoped lang="less">
@import "./index.less";
</style>