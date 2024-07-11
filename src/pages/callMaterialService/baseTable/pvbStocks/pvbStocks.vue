<template>
	<div :style="`min-height: ${pageMinHeight}px`">
		<back-router/>

		<vxe-toolbar perfect :refresh="{ query: reload }" import export custom >
			<!-- 左侧按钮列表 -->
			<template #buttons >
				<a-space size="middle" style="margin-left: 12px;">

					<!--搜索区 -->
					<!-- PVB代码 -->
					<vxe-input size="mini" v-model="tablePage.params.pvbCode" :placeholder="$ta('please|input|pvbCode')" clearable></vxe-input>
					<!-- 零件号码 -->
					<vxe-input size="mini" v-model="tablePage.params.component" :placeholder="$ta('please|input|component')" clearable></vxe-input>
					<!--过滤搜索按钮 -->
					<a-button size="small" type="text"  @click="searchEvent" >
						<my-icon type="segicon-chaxun"/>{{$t('search')}}
					</a-button>
				</a-space>
			</template>

			<!-- 右侧按钮列表 -->
			<template #tools>
				<a-space size="middle" style="margin-right: 12px;" >
					<!--新增按钮-->
					<a-button size="small" type="text"  @click="insertEvent(0)" >
						<my-icon type="segicon-jia_sekuai"/>{{$t('new')}}
					</a-button>
					<!--保存按钮 -->
					<a-button size="small" type="text"  @click="saveEvent" >
						<my-icon type="segicon-icon_baocun"/>{{$t('save')}}
					</a-button>
					<!--还原按钮 -->
					<a-button size="small" type="text"  @click="revertEvent" >
						<my-icon type="segicon-chehuisekuai"/>{{$t('revert')}}
					</a-button>
          <!--重新获取BOM数据 按钮-->
          <a-button size="small" type="text"  @click="regainDBEvent()" >
            <a-icon type="read" />{{$t('regainDB')}}
          </a-button>
				</a-space>
			</template>
		</vxe-toolbar>

		<vxe-table
				border
				resizable
				show-overflow
				keep-source
				ref="xTable"
				:print-config="{}"
				:export-config="{types: ['csv'], modes: ['current']}"
				:import-config="{types:['xlsx'], remote: true, mode:'insert', importMethod: this.importMethod }"
				:loading="loading"
				:edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
				:row-config="{ isCurrent: true, isHover: true }"
				:data="tableData"
				:sort-config="{remote: false, trigger:'cell'}"
		>
			<!-- 数据表格列 - 排序 -->
			<vxe-column type="seq" title="No." width="60"></vxe-column>
			<!-- 数据表格列 - PVB代码 -->
			<vxe-column field="pvbCode" :title="$t('pvbCode')" :visible="true" :edit-render="{}" sortable >
				<template #edit="{ row }">
					<vxe-input v-model="row.pvbCode" type="text" :placeholder="$ta('please|input|pvbCode')"
					></vxe-input>
				</template>
			</vxe-column>
			<!-- 数据表格列 - 零件号码 -->
			<vxe-column field="component" :title="$t('component')" :visible="true" :edit-render="{}" sortable >
				<template #edit="{ row }">
					<vxe-input v-model="row.component" type="text" :placeholder="$ta('please|input|component')"
					></vxe-input>
				</template>
			</vxe-column>
			<!-- 数据表格列 - 线边超市库存 -->
			<vxe-column field="marketStocks" :title="$t('marketStocks')" :visible="true" :edit-render="{}" sortable >
				<template #edit="{ row }">
					<vxe-input v-model="row.marketStocks" type="text" :placeholder="$ta('please|input|marketStocks')"
					></vxe-input>
				</template>
			</vxe-column>
			<!-- 数据表格列 - PVB库存数 -->
			<vxe-column field="pvbStocks" :title="$t('pvbStocks')" :visible="true" :edit-render="{}" sortable >
				<template #edit="{ row }">
					<vxe-input v-model="row.pvbStocks" type="text" :placeholder="$ta('please|input|pvbStocks')"
					></vxe-input>
				</template>
			</vxe-column>
			<!-- 数据表格列 - 单位 -->
			<vxe-column field="units" :title="$t('units')" :visible="true" :edit-render="{}" sortable >
				<template #edit="{ row }">
					<vxe-input v-model="row.units" type="text" :placeholder="$ta('please|input|units')"
					></vxe-input>
				</template>
			</vxe-column>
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



	</div>
</template>

<script>


	import {MyIcon} from '@/utils/icon-ant';
	import VXETable from "vxe-table";
	import backRouter from '@/components/seg/backRouter'
	import {findPage, saveOrUpdateList,importExcel,regainDB} from "@/services/callMaterialService/pvbStocks.js";
	import {mapState} from "vuex";
	import XEUtils from "xe-utils";

	export default {
		name: "pvbStocks",
		i18n: require("./i18n"),
		components: {MyIcon,backRouter},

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




			/* 操作表头 新增按钮 */
			async insertEvent (row) {
				const $table = this.$refs.xTable
				const record = {  active: 1 }
				const { row: newRow } = await $table.insertAt(record, row)
				await $table.setActiveCell(newRow, 'name')
			},
			/* 操作表头 还原按钮 */
			async revertEvent () {
				const type = await VXETable.modal.confirm(this.$t("revertMsg"))
				const $table = this.$refs.xTable
				if (type === 'confirm') {
						$table.revertData()
				}
			},
			/* 操作表头 保存按钮 */
			async saveEvent () { debugger
				const $table = this.$refs.xTable
				// 校验
				const errMap = await $table.validate()
						.catch(errMap => errMap)
				if(errMap){ debugger
					this.$message.error( this.$ta('rule|check|err'), 2 );
				}else{ debugger
					//const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
					const { insertRecords, updateRecords } = $table.getRecordset()
					const sendDataList = [...insertRecords, ...updateRecords ];
					const sendData = this.senDataCollation(sendDataList);
					this.sendEdit(sendData);
				}
			},
			/** 发送数据整理 **/
			senDataCollation(inDatas){
				let outData = [];
				XEUtils.arrayEach(inDatas, (item) => {
					outData.push( XEUtils.omit(item, ['createTime','updateTime','_X_ROW_KEY']) )
				})
				return outData;
			},
			/** 发送数据 **/
			sendEdit(upList){
				saveOrUpdateList(upList)
						.then((res) => {
							if (res.code === 200) {
								this.$message.success(this.$ta('save|success'),2);
								setTimeout(() => {
									this.reload();
								}, 1);
							}
						})
						.catch(() => {
							this.$message.error(this.$ta('save|err'),2);
						});
			},



			/** 自定义服务端导入 **/
			importMethod({ file, options }) {
				// 处理表单
				const formBody = new FormData()
				formBody.append('file', file)
				// 上传文件
				return importExcel(formBody, options.mode).then(rest => {
					if (rest.code === 200) {
						VXETable.modal.message({
							status: "success",
							content: this.$t("msg.importDataSuccess"),
						});

						this.searchEvent(); //搜索事件
					} else {
						VXETable.modal.message({
							status: "error",
							content: this.$t("msg.importDataFailed"),
						});
					}
				}).catch(() => {
					VXETable.modal.message({
						status: "error",
						content: this.$t("msg.importDataFailed"),
					});
				})
			},/* 操作表头 重新获取BOM数据按钮 */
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
            .then((res) => { debugger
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

</style>