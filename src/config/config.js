// 自定义配置，参考 ./default/setting.config.js，需要自定义的属性在这里配置即可
module.exports = {
  lang: 'CN',                           //语言，可选 CN(简体)、HK(繁体)、US(英语)，也可扩展其它语言
  theme: {                              //主题
    color: '#005286',                   //主题色
    mode: 'dark',                       //主题模式 可选 dark、 light 和 night
    success: '#318b06',                 //成功色
    warning: '#faa706',                 //警告色
    error: '#ff000f',                   //错误色
  },
  layout: 'side',                       //导航布局，可选 side 和 head，分别为侧边导航和顶部导航
  fixedHeader: true,                   //固定头部状态栏，true:固定，false:不固定
  multiPage: false,                     //多页签模式，true:开启，false:不开启
  hideSetting: true,                   //隐藏设置抽屉，true:隐藏，false:不隐藏
  systemName: 'SEG-TEF-System',         //系统名称
  copyright: 'SEG TEF5 出品 ',          //copyright
  asyncRoutes: false,                   //异步加载路由，true:开启，false:不开启
  animate: {                            //动画设置
    disabled: true,                    //禁用动画，true:禁用，false:启用
    name: 'bounce',                     //动画效果，支持的动画效果可参考 ./animate.config.js
    direction: 'left'                   //动画方向，切换页面时动画的方向，参考 ./animate.config.js
  },
  footerLinks: [                        //页面底部链接，{link: '链接地址', name: '名称/显示文字', icon: '图标，支持 ant design vue 图标库'}
    {link: 'https://seg-automotive.lightning.force.com/', name: 'InsightFlow'},
    {link: 'https://a6.coho.net.cn:91/Login/LoginOn', name: '劳勤'},
    {link: 'https://seg.csod.com/client/seg/default.aspx', name: 'SEG-Learning'}
  ],
}
