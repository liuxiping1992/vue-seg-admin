import {Icon} from 'ant-design-vue';



/*
阿里巴巴矢量图库
网址: https://www.iconfont.cn/

项目名称: VUE-SEG-TEF
FontClass/Symbol 前缀: segicon-
Font Family: iconfont
字体格式: WOFF2 WOFF TTF 

ps: 在iconfont修改后, scriptUrl好像会变化


使用方法:
1.导入 
  import {MyIcon} from '@/utils/icon-ant'

  export default {
    ......
    components: {PageLayout,MyIcon}
    ......
  }
2.使用举例
  <a-button><my-icon type="segicon-fabusekuai"/>修改</a-button>

*/

const MyIcon = Icon.createFromIconfontCN({
  scriptUrl: '//at.alicdn.com/t/c/font_3834281_dpxh69hm097.js' 
})

export {
  MyIcon
}