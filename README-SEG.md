
---
## 参考
> - 预览地址：https://iczer.gitee.io/vue-antd-admin
> - 使用文档：https://iczer.gitee.io/vue-antd-admin-docs
> - 常见问题：https://iczer.gitee.io/vue-antd-admin-docs/start/faq.html
> - 国内镜像：https://gitee.com/iczer/vue-antd-admin  


## 参考-项目中原始的组件
> - UI组件(ant-design-vue)：https://www.antdv.com/components/overview-cn/


## 参考-项目中后添加的组件
> - ElementUI：https://element.eleme.cn/#/zh-CN/component/table
> - VXE-TABLE：https://vxetable.cn/#/table/start/install
> - XEUtils：https://x-extends.github.io/xe-utils/#/
---

## 目录结构
````
├── docs                     # 使用文档
├── node_modules             # 使用文档
├── public
│   ├── favicon.png          # favicon
│   └── index.html           # 入口 HTML
├── src
│   ├── assets               # 本地静态资源
│   ├── components           # 内置通用组件
│   ├── config               # 系统配置
│   ├── layouts              # 通用布局
│   │   ├── footer           # 
│   │   ├── header           # 
│   │   ├── tabs             # 
│   │   │
│   │   ├── AdminLayout.vue  # 管理后台布局，包含了头部导航，侧边导航、内容区和页脚
│   │   ├── BlankView.vue    # 空白视图，仅包含一个路由视图内容区
│   │   ├── CommonLayout.vue # 通用布局，仅包含内容区和页脚的简单布局
│   │   ├── PageLayout.vue   # 页面布局，包含了页头和内容区
│   │   └── PageView.vue     # 页面视图，包含了 PageLayout 布局和路由视图内容区
│   │
│   ├── mock                 # 本地 mock 数据
│   ├── pages                # 页面组件和通用模板
│   │   ├── demo             # 
│   │   ├── exception        # 
│   │   └── login            # 
│   ├── plugins              # vue 插件
│   ├── router               # 路由配置
│   ├── services             # 数据服务模块
│   ├── store                # vuex 状态管理配置
│   ├── theme                # 主题相关
│   ├── utils                # js 工具
│   ├── App.vue              # 应用入口组件
│   └── main.js              # 应用入口js
├── .env                     # 全局默认配置文件，所有环境(开发、测试、生成等）均会加载并合并该文件
├── .env.development         # 开发环境的配置文件
├── README.md                # README
├── package.json             # package.json
├── vue.config.js            # vue 配置文件
└── yarn.lock                # package.json 中的依赖版本控制
````



