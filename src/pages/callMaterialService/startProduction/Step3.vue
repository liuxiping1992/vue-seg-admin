<template>
  <div>


    <vxe-toolbar perfect export custom >
      <!-- 左侧按钮列表 -->
      <template #buttons >
        <a-space size="middle" style="margin-left: 12px;">
          <!-- 产线代码 -->
          <vxe-input size="mini" v-model="formData.lineCode" :placeholder="$ta('please|input|lineCode')" disabled ></vxe-input>
          <!-- 产品总成号码 -->
          <vxe-input size="mini" v-model="formData.material" :placeholder="$ta('please|input|material')" disabled ></vxe-input>
        </a-space>
      </template>

      <!-- 右侧按钮列表 -->
      <template #tools>
        <a-space size="middle" style="margin-right: 12px;" >
          <!--保存按钮
          <a-button shape="circle"  icon="printer" @click="printEvent" />
          -->
        </a-space>
      </template>
    </vxe-toolbar>
    <vxe-table
        border
        :max-height="tableHeight"
        resizable
        show-overflow
        keep-source
        ref="xTable"
        :row-style="rowStyle"
        :print-config="{}"
        :export-config="{types: ['csv'], modes: ['current']}"
        :loading="loading"
        :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
        :row-config="{ isCurrent: true, isHover: true }"
        :data="formData.targetTableData"
        :sort-config="{remote: false, trigger:'cell'}"
    >
      <!-- 数据表格列 - 排序 -->
      <vxe-column type="seq" title="No." width="60"></vxe-column>
      <!-- 数据表格列 - 工厂代码 -->
      <vxe-column field="plant" :title="$t('plant')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 产品总成号码 -->
      <vxe-column field="material" :title="$t('material')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 零件号码 -->
      <vxe-column field="component" :title="$t('component')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 数量 -->
      <vxe-column field="quantity" :title="$t('quantity')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 单位 -->
      <vxe-column field="units" :title="$t('units')" :visible="true" sortable ></vxe-column>
      <!-- 数据表格列 - 过滤掉的物料的Id -->
      <vxe-column field="filterId" :title="$t('filterId')" :visible="false" ></vxe-column>
      <!-- 数据表格列 - 是否叫料 -->
      <vxe-column field="active" :title="$t('active')" :visible="true" sortable show-overflow>
        <template #default="{ row }">
          <vxe-select v-model="row.active" transfer :placeholder="$ta('please|select|active')" :disabled="true">
            <vxe-option v-for="item in activeOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
          </vxe-select>
        </template>
      </vxe-column>


      <!-- 数据表格列 - 是否有看板信息 -->
      <vxe-column field="kanbanCount" :title="$t('kanbanCount')" :visible="false" sortable></vxe-column>
      <!-- 数据表格列 - 看板信息 -->
      <vxe-column field="baseKanbanInfoVOs" :title="$t('baseKanbanInfoVOs')" :visible="true" >
        <template #default="{ row }">
          <span>{{formatBaseKanbanInfoVOs(row.baseKanbanInfoVOs)}}</span>
        </template>
      </vxe-column>

    </vxe-table>

    <a-form style="max-width: 60%; margin: 40px auto 0;">

      <!-- 上一步 下一步 按钮 -->
      <a-form-item :wrapperCol="{span: 17, offset: 7}">
        <a-button style="margin-left: 8px" @click="prevStep">{{$t('preStep')}}</a-button>
        <a-button type="primary" :loading="loading" @click="nextStep">{{$t('nextStep')}}</a-button>
      </a-form-item>

    </a-form>
  </div>
</template>

<script>


import {printStyle,topHtml,bottomHtml} from "./printData"
import {mapState} from 'vuex'
import XEUtils from "xe-utils";
import {changeProduction} from "@/services/callMaterialService/generalManage.js";

export default {
  name: 'Step3',
  i18n: require('./i18n'),
  components: {},
  props: ['formData'],
  data () {
    return {
      loading:false,
      activeOptions: [
        {'label': this.$t('call'),'value':0},
        {'label': this.$t('disCall'),'value':1}
      ],
    }
  },

  computed: {
    ...mapState('setting', ['pageMinHeight']),
    tableHeight() {
      return this.pageMinHeight ? this.pageMinHeight-250 + 'px' : '100vh'
    },
  },


  methods: {

    // 下一步
    nextStep () {
      let _this = this
      _this.loading = true;
      this.sendEdit();
    },
    // 上一部
    prevStep () {
      this.$emit('prevStep')
    },



    /* 格式化显示 active 字段 */
    formatActive (value) {
      if (value === "0" || value === 0 ) { return this.$t("call") }
      if (value === "1" || value === 1 ) { return this.$t("disCall") }
      return this.$t("unknown")
    },

    /*格式化看板信息*/
    formatBaseKanbanInfoVOs (values) {
      let _values = [];
      XEUtils.lastEach(values, (item) => {
        let _item = XEUtils.destructuring({kanbanCode:null,component:null,pvbCode:null,quantity:null}, item) ;
        _values.push(_item);
      })
      return _values
    },
    /* 给行附加样式 */
    rowStyle ({ row}) {
      const _active = XEUtils.get(row, 'active');
      const _kanbanCount = XEUtils.get(row, 'kanbanCount');
      if(_active === 1 || _kanbanCount === 0 ){
        return {backgroundColor: '#7C8B9C',color: '#ffffff'}
      }else if(_active === 0 && _kanbanCount > 0 ){
        return {backgroundColor: '#009164',color: '#ffffff'}
      }
    },

    /* 打印事件 */
    printEvent () { debugger
      const $table = this.$refs.xTable
      if ($table) {
        $table.print({
          sheetName: '打印出货单据',
          // 打印样式设置
          style: printStyle,
          // 打印指定列
          columns: [
            { type: 'seq' },
            { field: 'material' },
            { field: 'component' },
            { field: 'quantity' },
            { field: 'active' }
          ],
          // 打印之前拼接自定义模板
          beforePrintMethod: ({ content }) => {
            // 打印之前，返回自定义的 html 内容
            return topHtml + content + bottomHtml
          }
        })
      }
    },


    /** 发送数据 **/
    sendEdit(){
      let _this = this;
      const _data = {'lineCode': this.formData.lineCode, 'material': this.formData.material, 'componentList': this.formData.targetTableData}
      if(XEUtils.isArray(_data.componentList) && _data.componentList.length >= 1 ){
        changeProduction(_data)
            .then((res) => {
              if (res.code === 200) {
                _this.loading = false;
                this.$emit('nextStep')
              }
            })
            .catch(() => {
              _this.loading = false;
              this.$message.error(this.$ta('save|err'),2);
            });
      }else{
        _this.loading = false;
        this.$message.error(this.$ta('disHave|component'),2);
      }
    },

  }
}
</script>

<style lang="less" scoped>
</style>
