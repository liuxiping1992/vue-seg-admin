<template>
	<div :style="`min-height: ${pageMinHeight}px`">
		<el-card class="box-card">
			<div slot="header" class="clearfix">
				<a-button shape="round" size="small" @click="onBackRouter" icon="double-left">
					{{$t('back')}}
				</a-button>
				<span class="box-card-title">{{ $t('componentUseCountManagement') }}</span>
			</div>

			<vxe-toolbar perfect :refresh="{ query: reload }" export custom >
			<!-- 左侧按钮列表 -->
			<template #buttons >
				<a-space size="middle" style="margin-left: 12px;">

					<!--搜索区 -->
					<!-- 产线 -->
          <vxe-select v-model="tablePage.params.lineCode" :placeholder="$ta('please|select|lineCode')" filterable transfer >
            <vxe-option v-for="item in lineCodeOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
          </vxe-select>
					<!-- 零件号码 -->
					<vxe-input size="mini" v-model="tablePage.params.component" :placeholder="$ta('please|input|component')" clearable></vxe-input>
					<!--过滤搜索按钮 -->
					<a-button size="small" type="primary" class="search-btn" @click="searchEvent" icon="search">
						{{ $t('search') }}
					</a-button>
				</a-space>
			</template>

			<!-- 右侧按钮列表 -->
			<template #tools>
				<a-space size="middle" style="margin-right: 12px;" >
          <!--同步SAP数据 -->
          <a-button size="small" type="primary" class="sync-btn" @click="getSapRemainCountListEvent" icon="sync">
            {{$t('getSAPData')}}
          </a-button>
          <!--保存按钮 -->
          <a-button size="small" type="primary" class="save-btn" @click="saveEvent" icon="save">
            {{$t('save')}}
          </a-button>
          <!--还原按钮 -->
          <a-button size="small" type="primary" class="revert-btn" @click="revertEvent" icon="undo">
            {{$t('revert')}}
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
					align="center"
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
      <!-- 数据表格列 -  -->
      <vxe-column field="id" :title="$t('id')" :visible="false"></vxe-column>
      <!-- 数据表格列 - 工厂代码 -->
      <vxe-column field="plant" :title="$t('plant')" :visible="true"></vxe-column>
			<!-- 数据表格列 - 产线 -->
			<vxe-column field="lineCode" :title="$t('lineCode')" :visible="true"></vxe-column>
      <!-- 数据表格列 - PVB代码/供应区域 -->
      <vxe-column field="pvbCode" :title="$t('pvbCode')" :visible="true"></vxe-column>
			<!-- 数据表格列 - 零件号码 -->
			<vxe-column field="component" :title="$t('component')" :visible="true" sortable></vxe-column>
      <!-- 数据表格列 - 剩余数量 -->
      <vxe-column field="remainCount" :title="$t('remainCount')" :visible="true" :edit-render="{}" >
        <template #edit="{ row }">
          <vxe-input v-model="row.remainCount" type="number"></vxe-input>
        </template>
      </vxe-column>
			<!-- 数据表格列 - 已消耗数量 -->
			<vxe-column field="useCount" :title="$t('useCount')" :visible="true"></vxe-column>
			<!-- 数据表格列 - 创建时间 -->
			<vxe-column field="createTime" :title="$t('createTime')" :visible="false"></vxe-column>
			<!-- 数据表格列 - 更新时间 -->
			<vxe-column field="updateTime" :title="$t('updateTime')" :visible="false"></vxe-column>
			</vxe-table>
		</el-card>
	</div>
</template>

<script>


	import VXETable from "vxe-table";
  import {getLineCodeLablelVOByLoginUserId} from "@/services/callMaterialService/basePvbInfo";
  import {updateSapRemainCountList,updateRemainCountList,findList} from "@/services/callMaterialService/componentUseCount.js";
	import {mapState} from "vuex";
  import XEUtils from "xe-utils";

	export default {
		name: "componentUseCount",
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
					params: {},
				},
        lineCodeOptions: [],
			}
		},



		created() {
      this.getLineCodeOptionsData();
		},

		/* 方法集合 */
		methods: {
			/** 返回上一页 **/
			onBackRouter() {
				this.$router.back();
			},

      /** 获得产线下拉菜单的数据 */
      getLineCodeOptionsData(){
        getLineCodeLablelVOByLoginUserId()
            .then((res) => {
              this.lineCodeOptions = res.data;
            })
      },

			/* 重新加载 */
			reload() {
				const $table = this.$refs.xTable;
				$table.clearAll(); // 清除所有状态
				return this.getList();
			},
			/* 搜索事件 */
			searchEvent(){
				const $table = this.$refs.xTable;
				$table.clearAll(); // 清除所有状态
				return this.getList();
			},
			/* 获得数据清单 */
			getList() {
        const _lineCode = this.tablePage.params.lineCode
        if(_lineCode === undefined ){
          this.$message.error("lineCode is " + _lineCode)
        }else{
          this.loading = true;
          findList(this.tablePage.params)
              .then((res) => {
                this.tableData = res.data;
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
        }
			},


      async getSapRemainCountListEvent () {
        const _lineCode = this.tablePage.params.lineCode
        if(_lineCode === undefined ){
          this.$message.error("lineCode is " + _lineCode)
        }else{
          const type = await VXETable.modal.confirm(this.$t("getSAPDataMsg")+" -->"+_lineCode)
          if (type === 'confirm') {
            this.loading = true;
            this.tableData = [];
            updateSapRemainCountList(this.tablePage.params)
                .then((res) => {
                  const _tableData = res.data;
                  this.insertAt(_tableData);
                })
                .catch((reason) => {
                  reason !== undefined
                      ? (this.loading = false)
                      : (this.loading = false);
                });
          }
        }
      },


      async insertAt(_tableData) {
        const $table = this.$refs.xTable
        await $table.insertAt(_tableData, -1)
        this.loading = false;
        await VXETable.modal.message({
          status: "success",
          content: this.$ta("load|data|success"),
        });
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
      async saveEvent () {
        const $table = this.$refs.xTable
        // 校验
        const errMap = await $table.validate()
            .catch(errMap => errMap)
        if(errMap){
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
        updateRemainCountList(upList)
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


		},


	}
</script>


<style scoped lang="less">
@import "./index.less";
</style>