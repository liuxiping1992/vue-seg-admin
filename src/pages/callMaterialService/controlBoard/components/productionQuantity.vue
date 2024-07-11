<template>
  <div :style="{'height': chartHeight+'px','padding-left': '15px'}" >

    <div style="padding-left:0px" >
      <v-chart :forceFit="true" :height='chartHeight-30' :scale="scale">

        <!-- 提示信息(tooltip)组件 :itemTpl="tooltip_itemTpl"  -->
        <v-tooltip :itemTpl="tooltip_itemTpl" />

        <v-view :data="dataT">
          <!-- x轴定义-->
          <v-axis
              data-key='chartX'
              position="bottom"
              :title="axis_x.title"
              :label="axis_x.label"
              :line="axis_x.line"
              :tickLine="axis_x.tickLine"
              autoPaint="false"
              :grid="axis_x.grid"
          />
          <!-- y轴定义 -->
          <v-axis
              data-key='chartY'
              :show="true"
              position="left"
              :title="axis_y.title"
              :label="axis_y.label"
              :line="axis_y.line"
              :tick="axis_y.tick"
              :tickLine="axis_y.tickLine"
              :grid="axis_y.grid"
          />

          <!-- 辅助元素 辅助线
          <v-guide
              type="line"
              :start="guide_line.start"
              :end="guide_line.end"
              :lineStyle="guide_line.lineStyle"
              :text="guide_line.text"
          /> -->

          <!-- 图形
          <v-bar position="chartX*chartY" :color="bar_color" :vStyle="bar_style" />
           <v-line position="chartX*chartY1" :color="['name', ['#ee0909']]" />
          <v-point position="chartX*chartY" :size="4" :opacity="0.65" :tooltip="pointTooltip" shape="circle" />
          -->
          <v-bar position="chartX*chartY" :color="colorY" :vStyle="bar_style"  />
        </v-view>

      </v-chart >
    </div>

    <vxe-table
        border="full"
        stripe
        align="center"
        :show-header="false"
        size="mini"
        show-header-overflow
        show-overflow
        :row-config="{height: 20}"
        :data="tableData"
        :style="{'--tableWidth': tableWidth}"
        class="table-drift"
    >
      <vxe-column field="name"	 title="" :width="tableWidth_name" >
        <template #default="{ row }">
          <span class="fontClass">{{ row.name }}</span>
        </template>
      </vxe-column>

      <vxe-column
          v-for="column in tableColumn"
          :key='column'
          :field='column'
          :title='column'
          :width="tableWidth_column"
      ></vxe-column>


    </vxe-table>

  </div>
</template>


<script>


/* 提示信息(tooltip)组件 模板 */
const config_tooltip_itemTpl =
    '<li data-index={index}>'
    + '<span style="background-color:{color};width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:8px;"></span>'
    + 'Quantity: {value}'
    + '</li>';




/* 辅助元素 辅助线*/
const config_guide_line = {
  start:['min', 0.55],
  end:['max', 0.55],
  lineStyle:{
    stroke: '#ee0909',
    lineWidth: 1,
    lineDash: [10, 3]
  },
  text:{
    position: 'start',
    style: {
      fill: '#ee0909',
      fontSize: 15,
      fontWeight: 'normal'
    },
    content: '预警线 55%',
    offsetY: -5
  },
};


/* 组件bar 的配置 */
const config_bar_style = {
  //stroke: "#88a904",
  //lineWidth: 1,
};
const config_bar_color =['name',(name) => {
  if( name === 'chartY' ) {
    return "#88a904";
  }
  return ['name',['#88a904','#ee0909']]
}]


/*
const config_data = [
  {hourNumber: "0", quantity: 0, timeFrame:'00:00:00 - 00:59:59'},
  {hourNumber: "1", quantity: 0, timeFrame:'01:00:00 - 01:59:59'},
  {hourNumber: "2", quantity: 0, timeFrame:'02:00:00 - 02:59:59'},
  {hourNumber: "3", quantity: 0, timeFrame:'03:00:00 - 03:59:59'},
  {hourNumber: "4", quantity: 0, timeFrame:'04:00:00 - 04:59:59'},
  {hourNumber: "5", quantity: 0, timeFrame:'05:00:00 - 05:59:59'},
  {hourNumber: "6", quantity: 0, timeFrame:'06:00:00 - 06:59:59'},
  {hourNumber: "7", quantity: 0, timeFrame:'07:00:00 - 07:59:59'},
  {hourNumber: "8", quantity: 0, timeFrame:'08:00:00 - 08:59:59'},
  {hourNumber: "9", quantity: 0, timeFrame:'09:00:00 - 09:59:59'},
  {hourNumber: "10", quantity: 0, timeFrame:'10:00:00 - 10:59:59'},
  {hourNumber: "11", quantity: 0, timeFrame:'11:00:00 - 11:59:59'},
  // {hourNumber: "12", quantity: 0, timeFrame:'12:00:00 - 12:59:59'},
  // {hourNumber: "13", quantity: 0, timeFrame:'13:00:00 - 13:59:59'},
  // {hourNumber: "14", quantity: 0, timeFrame:'14:00:00 - 14:59:59'},
  // {hourNumber: "15", quantity: 0, timeFrame:'15:00:00 - 15:59:59'},
  // {hourNumber: "16", quantity: 0, timeFrame:'16:00:00 - 16:59:59'},
  // {hourNumber: "17", quantity: 0, timeFrame:'17:00:00 - 17:59:59'},
  // {hourNumber: "18", quantity: 0, timeFrame:'18:00:00 - 18:59:59'},
  // {hourNumber: "19", quantity: 0, timeFrame:'19:00:00 - 19:59:59'},
  // {hourNumber: "20", quantity: 0, timeFrame:'20:00:00 - 20:59:59'},
  // {hourNumber: "21", quantity: 0, timeFrame:'21:00:00 - 21:59:59'},
  // {hourNumber: "22", quantity: 0, timeFrame:'22:00:00 - 22:59:59'},
  // {hourNumber: "23", quantity: 0, timeFrame:'23:00:00 - 23:59:59'}
];*/

const config_table_name_row_1 = "Time";
const config_text_quantity = "Quantity";





import XEUtils from "xe-utils";
import DataSet from "@antv/data-set";
export default {
  name: "productionQuantity",

  props: {
    chartHeight:{
      type:Number,    //限制类型
      required:false,  //限制必要性
      default:400     //指定默认值
    },
    inputData: { requires: true },
  },
  watch: {
    inputData:{
      handler(newVal) {
        let _titleText = XEUtils.get(newVal, 'title', '');
        let _dataInput = XEUtils.get(newVal, 'data', []);
        let length = _dataInput.length;
        if(length<8){
          for( length; length<8;length++){
            let _num = length + 1;
            // {hourNumber: "23", quantity: 0, timeFrame:'23:00:00 - 23:59:59'}
            let temp ={"hourNumber":'null_'+_num,"quantity":'',"timeFrame":''};
            _dataInput.push(temp)
          }
        }
        this.titleText = _titleText;
        this.productionQuantity = _dataInput;
      },
      deep: true,
      immediate: true,
    },
  },


  data(){
    return{
      productionQuantity: [],

      tooltip_itemTpl: config_tooltip_itemTpl,        // 提示信息 模板


      guide_line: config_guide_line,  // 预警线

      bar_style: config_bar_style,
      bar_color: config_bar_color,

      titleText: '',
      chartX_min: 0,                                  // 在 computed.dataT 中重写
      chartX_max: 0,                                  // 在 computed.dataT 中重写
      colorY: ['colorY',['#88a904','#ee0909']],       // 在 computed.dataT 中重写
      tableColumn: [],                                 // 在 computed.dataT 中重写
      tableData: [],                                  // 在 computed.dataT 中重写

      tableWidth: '699px',                            // table的宽度 后续有计算重写
      tableWidth_name: 80,
      tableWidth_column: 120,                         // table的一列的宽度 后续有计算重写
    }
  },

  computed:{

    /* 坐标系度量定义 */
    scale(){
      return [
        // { dataKey: 'chartY', min: 0, max: 1.5, tickInterval: 0.4 },
        { dataKey: 'chartY'},
      ]
    },
    /* x轴定义 */
    axis_x(){
      let _this = this;
      let _x_pos = {};
      let _flag = false;
      return {
        line: {
          stroke: '#495E70',
          strokeOpacity: 1,
          lineWidth: 2,
        },
        label: {
          offsetX: 0,
          htmlTemplate: (text, item, index) => {
            //这里提取每个的位置信息，后面在计算
            if( index <= 2 ){
              XEUtils.set(_x_pos, index,  item.point.x );
            }else{
              if( !_flag ){
                _flag = true;
                _this.tableWidth_column = XEUtils.round( XEUtils.subtract(_x_pos[2], _x_pos[1] ), 0) ;
                //_this.tableWidth_name = 110 ;
                let _c = _this.chartX_max - _this.chartX_min;
                let _x = _this.tableWidth_name + _this.tableWidth_column*(_c-1);
                _this.tableWidth = _x+'px';
              }
            }
            let _txt = '<div style="width:'+_this.tableWidth_column+'px">'+
                '<p style="'+
                'font-size:14px;font-weight:bold;color:#495E70;text-align:center;'+
                'width: 95%;margin-top: 2px;'+
                'overflow:hidden;white-space: nowrap;text-overflow: ellipsis;-o-text-overflow:ellipsis;'+
                '">'+text+'</p>'+
                '</div>';

            return _txt;

            //return '<p style="font-size:14px;font-weight:bold;color:#495E70;text-align:center;width:'+_this.tableWidth_column+'">'+text+'</p>';

          }
        },
        tickLine: null,
        grid: {
          type: 'line',
          lineStyle: {
            stroke: '#495E70',
            strokeOpacity: 1,
            lineDash: [5,5],
          },
          align: 'center'   // 网格顶点从两个刻度中间开始
        },
        title: {
          // position: 'center',
          // textStyle: {
          //   fontSize: 14,
          //   fontWeight: 'bold',
          //   fill: '#FFFFFFFF',
          // },
          // text: "张三",
        },
      };
    },
    /* y轴定义 */
    axis_y(){
      return {
        line: {
          stroke: '#495E70',
          strokeOpacity: 1,
          lineWidth: 2,
        },
        label: {
          //offset: 10,  // [ number | number[] ]偏移量
          // formatter: '.0%',
          autoRotate: false,   // 是否自动旋转角度
          // rotate: 45,  // 是否手动旋转角度
          textStyle: {
            fontSize: 14,
            fontWeight: 'bold',
            fill: '#495E70',
          },
        },
        tick:{
          //ticks: number[],   // 用于指定坐标轴上刻度点的文本信息，当用户设置了 ticks 就会按照 ticks 的个数和文本来显示
          tickCount: 5, // 设置坐标轴上刻度点的个数
          tickInterval: 0.2,  // 刻度间隔
        },
        tickLine: {
          stroke: '#495E70',  // 坐标轴线的颜色
          strokeOpacity: 1, // 坐标轴线的透明度，数值范围为 0 - 1
          lineWidth: 2,  // 设置坐标轴线的粗细
        },
        grid: {
          lineStyle: {
            stroke: '#7C8B9C',
            strokeOpacity: 1,
            lineDash: [5,5],
          }
        },
        title: {
          textStyle: {
            fontSize: 14,
            fontWeight: 'bold',
            fill: '#495E70',
          },
          text: this.titleText,
        },
      };
    },



    dataT() {
      let _this = this;
      const dv_data = new DataSet.View().source(this.productionQuantity);


      /** 添加字段 主要目的 添加字段 chartX chartY
       * 输入  [{hourNumber: "1", quantity: 89, timeFrame:'张三'},...]
       * 输出  [{hourNumber: "1", quantity: 89, timeFrame:'张三', chartY:'???', chartX:'1'},...]
       */
      dv_data.transform({
        type: 'map',
        callback(row) {
          row.colorY = config_table_name_row_1+' ' ;
          row.chartX = row.hourNumber;
          row.chartY = row.quantity;
          return row;
        },
      });

      /**
       *   this.chartX_min 重写
       *   this.chartX_max 重写
       */
      _this.chartX_min = 0;
      _this.chartX_max = dv_data.length+1;


      /** 数据转换
       * 输入  [{hourNumber: 1, targetCount: 12, quantity: 9, targetRatio: 0.85, actualRatio:0.98, colorY:1, chartX:'xAxle1'},
       *       {hourNumber: 2, targetCount: 12, quantity: 9, targetRatio: 0.85, actualRatio:0.98, colorY:1, chartX:'xAxle2'}...]
       *
       * this.tableColumn 重写
       * 输出1 {"1": "xAxle1", "2": "xAxle2", "3": "xAxle3", ...}
       *
       * this.tableData 重写
       * 输出2  [{name: 'targetCount', xAxle1: 12, xAxle2: 12,...},
       *       {name: 'quantity', xAxle2: 9, xAxle2: 9,...},...]
       */
      let _tableSource = dv_data.rows;
      let _tableColumn = {};
      let _tableNameRow1 = {name: config_table_name_row_1};
      let _quantity = {name: config_text_quantity};

      XEUtils.arrayEach(_tableSource, (row) => {
        XEUtils.objectEach(row, (value, key) => {
          let k = row.hourNumber.replace(/^0+/, "")
          if( key === 'hourNumber' ) {
            XEUtils.set(_tableColumn, k, value.replace(/^0+/, ""));
          }
          if( key === 'timeFrame' ) {
            XEUtils.set(_tableNameRow1, k, value);
          }
          if( key === 'quantity' ) {
            XEUtils.set(_quantity, k, value);
          }
        })
      });
      _this.tableColumn = _tableColumn;
      _this.tableData = [_tableNameRow1, _quantity];
      return dv_data;
    },




  },


  methods: {
  }




}
</script>

<style scoped>
.table-drift {
  transform:translateY(-83px);
  width: var(--tableWidth);
  /*
  transform:translateY(-75px);
  font-size: 14px;
  font-weight: bold;
  color: #ee0909;
  fill: #FFFFFFFF;
  border-color: #000c17;
  */
}

.fontClass {
  color: #495E70;
  font-size: 14px;
  font-weight: bold;
}






</style>