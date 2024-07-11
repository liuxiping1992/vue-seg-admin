## 导入父组件

```javascript

······
/*使用组件*/
<pop-modal ref="PopModal" @handleChangeOK="handleChangeOK"/>
······



······
/*按钮调用 打开弹窗*/
<!-- 数据表格列 - 操作 【查看】【出库】【转库】-->
<vxe-column :title="$t('operation')" width="400">
  <template #default="{ row }">
    <vxe-button icon="vxe-icon-info-circle" @click="openPartLook(row)">{{$t('look')}}</vxe-button>
    <vxe-button icon="vxe-icon-upload" @click="openPartLeave(row)">{{$t('leave')}}</vxe-button>
    <vxe-button icon="vxe-icon-swap" @click="openPartMove(row)">{{$t('move')}}</vxe-button>
  </template>
</vxe-column>
······



······
/*导入组件*/
import PopModal from  "./components/PopModal.vue"
import {popModalStatus} from "./components/popModal.js";
······


······
/*声明组件*/
components: {PopModal},
······


······
/*方法*/
methods: {

    /* 打开 查看 弹窗 */
    openPartLook(row) {
        this.$refs.PopModal.init(popModalStatus.PARTLOOK, row );
    },
    /* 打开 出库 弹窗 */
    openPartLeave(row) {
        this.$refs.PopModal.init(popModalStatus.PARTLEAVE, row );
    },
    /* 打开 转库 弹窗 */
    openPartMove(row) {
        this.$refs.PopModal.init(popModalStatus.PARTMOVE, row );
    },


    /* 关闭弹窗的回调 */
    handleChangeOK(isSaveOk){ debugger
        if(isSaveOk) {
            this.$message.success("关闭弹窗的回调"+isSaveOk,2);
            this.searchEvent(); //搜索事件
        }
    },
    
},


······

```



