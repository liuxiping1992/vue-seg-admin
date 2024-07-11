<template>
  <div>
    <vxe-modal
        v-model="visible"
        :title="this.title"
        :footer="null"
        resize
        width="500"
        @cancel="handleCancel"
    >
      <h1>表格样式请按照下面模板</h1>
      <vxe-table
          border
          size="mini"
          show-header-overflow
          show-overflow
          :row-config="{isHover: true}"
          :data=tempData>
        <vxe-column field="material" title="material"></vxe-column>
        <vxe-column field="component" title="component"></vxe-column>
        <vxe-column field="units" title="units"></vxe-column>
        <vxe-column field="quantity" title="quantity"></vxe-column>
      </vxe-table>
      <br/>
      <h1>上传文件信息</h1>
      <detail-list size="small" :col="1" style="max-width: 1000px">
        <detail-list-item :term="$t('fileName')">{{this.material.fileName}}</detail-list-item>
        <detail-list-item :term="$t('fileSize')">{{this.material.fileSize}}</detail-list-item>
      </detail-list>
      <br/>
      <vxe-button :disabled=" this.material.file != undefined " @click="drawingSelect">{{this.$t('drawingSelect')}}</vxe-button>
      <vxe-button :disabled=" this.material.fileName == undefined " @click="uploadFile" :loading="loading">{{this.$t('uploadFile')}}</vxe-button>
    </vxe-modal>
  </div>
</template>

<script>
import StrUtil from "@/utils/StrUtil";
import VXETable from "vxe-table";
import XEUtils from "xe-utils";
import DetailList from '@/components/tool/DetailList'
const DetailListItem = DetailList.Item
import {importBOM} from "@/services/callMaterialService/pvbMaterial";
export default {
  name: "upBOMData",
  components:{DetailListItem,  DetailList},

  data () {
    return {
      visible: false,
      loading: false,
      title: '',
      data: {
        id: '',
        pvbCode:'',
        material: '',
      },
      material: {
        fileName:undefined,
        fileSize:undefined,
        file:undefined
      },
      tempData:[
        {'material':'0001115088','component':'0399D71041','units':'ST','quantity':'1.00'},
        {'material':'0001115088','component':'0399B11115','units':'G','quantity':'15.00'},
        {'material':'0001115088','component':'5650376256','units':'MM','quantity':'943.00'}
      ]
    }
  },



  methods: {
    init(data){
      this.title = '';
      this.loading = false;
      const _id =  XEUtils.get(data, 'material');
      const _material =  XEUtils.get(data, 'material');
      const _pvbCode =  XEUtils.get(data, 'material');
      XEUtils.clear(this.data, undefined);
      XEUtils.clear(this.material, undefined);
      if( !StrUtil.isBlank(_id) && !StrUtil.isBlank(_material) && !StrUtil.isBlank(_pvbCode)){
        this.title = _material + '   upload BOM';
        this.visible = true;
        XEUtils.destructuring(this.data, data);
      }
    },

    handleCancel() {
      this.visible = false;
    },
    onStartProduct(){
      this.visible = false;
      this.$emit('onStartProduct');
    },

    /* 选择图纸 */
    async drawingSelect () {
      try {
        const { file } = await VXETable.readFile({
          types: ['xlsx']
        })
        debugger
        const fileMax = 1024; // 1024KB
        const isLtSizs = file.size / 1024  < fileMax;
        if( isLtSizs ){
          this.material.fileName = file.name;
          this.material.fileSize = XEUtils.round(file.size / 1024, 2) +"KB";
          this.material.file = file;
        }else{
          VXETable.modal.message({
            status: "error",
            content: this.$t("fileSizeMax") + fileMax + "KB",
          });
        }
      } catch (e) {
        console.log(e)
      }
    },

    uploadFile () {
      debugger
      let _this = this
      _this.loading = true;
      const _id = _this.data.id;
      if( XEUtils.isString(_this.material.fileName) && _this.material.file !== undefined ){
        const formBody = new FormData()
        formBody.append('file', this.material.file);
        importBOM(formBody, _id).then(res => { debugger
          console.log(res.data)
          _this.loading = false;
          _this.handleCancel();
          this.$emit('onUpBOMData');
        }).catch(() => {
          _this.loading = false;
          VXETable.modal.message({status: "error",content: this.$ta("drawingUpload|err"),});
        });
      }else{
        _this.loading = false;
        VXETable.modal.message({status: "error",content: this.$ta("drawingUpload|err"),});
      }
    },



  },


}
</script>

<style lang="less" scoped>




.card-meta-title {
  margin-bottom: 3px;
  font-size: 20px;
  color: #000000;
  font-weight: 550;
}

.card-extra-img {
  position:absolute;
  right:10px;
  top:10px;
  height: 100px;
  width: 100px;
}

.descriptions-item-label {
  font-weight: 550;
}
.descriptions-button {
  margin-top: 10px;
  width: 100%;
}

.spin-content {
  text-align: center;
  border-radius: 4px;
  padding: 30px 50px;
  margin: 20px 0;
}
</style>