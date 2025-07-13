module.exports = {
  messages: {
    CN: {
      titleMsg: '静态物料自动叫料服务',
      descriptionMsg: '静态物料自动叫料服务。同步SAP中的BOM，看板等数据。依赖于追溯服务中的产量数据，计算出静态物料的消耗，推送SAP看板，实现静态叫料自动叫料功能...',

      // 通用翻译
      common: {
        backToProductionMenu: '返回生产管理',
        more: '更多',
        noPermission: '您没有访问 {systemName} 的权限',
        underDevelopment: '{systemName} 功能正在开发中'
      },
      pageTitle: '静态物料自动叫料服务管理',
      pageSubtitle: '静态物料自动叫料系统管理平台',

      // 生产管理模块
      productionManage: {
        title: '生产管理',
        subtitle: '生产线控制与监控功能',
        items: {
          startProduction: '开始生产',
          controlBoard: '产线生产控制台',
          analysis: '驾驶舱'
        }
      },

      // 报表管理模块
      reportManage: {
        title: '系统运行数据报表',
        subtitle: '生产数据统计与分析报表',
        items: {
          lineMaterialStatus: '产线生产状态报表',
          productionMaterialNeed: '产品总成需求报表',
          callKanban: '看板叫料报表'
        }
      },

      // SAP数据管理模块
      sapDataManage: {
        title: 'SAP数据同步管理',
        subtitle: 'SAP系统数据同步与管理',
        items: {
          bomOutData: '生产BOM管理',
          baseKanbanInfo: '看板基础信息',
          componentUseCount: '原材料消耗计数管理'
        }
      },

      // 静态物料管理模块
      staticMaterialManage: {
        title: '静态物料叫料管理',
        subtitle: '静态物料配置与管理功能',
        items: {
          basePvbInfo: 'PVB基础信息管理',
          materialUser: '用户数据管理',
          relPvbUser: 'PVB用户配置管理',
          pvbMaterial: 'PVB中的总成号管理',
          productionBOMCallMaterial: '静态物料有效性管理(方式一)',
          availabilityStaticMaterial: '静态物料有效性管理(方式二)',
          filterBomData: '过滤掉的物料'
        }
      },

      // 操作日志模块
      operationLog: {
        title: '操作日志',
        subtitle: '系统操作记录查询',
        items: {
          operationLog: '操作日志'
        }
      },

      // 保持向后兼容的旧翻译
      operation: '操作',
      log: '日志',
      output: '输出',
      basic: '基础',
      data: '数据',
      startProductionManage: '开始生产',
      startProductionDesc: '开始生产。产线开始生产某个总成...',
      controlBoardManage: '产线生产控制台',
      controlBoardDesc: '产线生产控制台...',
      analysisManage: '驾驶舱',
      analysisDesc: '大屏展示 驾驶舱...',
      sysRunDataReportForms: '系统运行数据报表',
      lineMaterialStatusReportForm: '产线生产状态报表',
      lineMaterialStatusReportFormDesc: '产线生产状态报表。产线当前生产状态...',
      productionMaterialNeedReportForm: '产品总成需求报表',
      productionMaterialNeedReportFormDesc: '产品总成需求报表。产品总成需求，用于计算BOM中的原材料消耗...',
      callKanbanReportForm:'看板叫料报表',
      callKanbanReportFormDesc:'看板叫料报表。SAP看板叫料的触发情况...',
      bomOutDataManage: '生产BOM管理',
      bomOutDataDesc: '生产BOM管理。从SAP同步静态物料的生产BOM...',
      baseKanbanInfoManage: '看板基础信息',
      baseKanbanInfoDesc: '看板基础信息。从SAP同步看板基础信息...',
      componentUseCountManage: '原材料消耗计数管理',
      componentUseCountDesc: '原材料消耗计数管理。从SAP同步PVB库存数据，并计算更新原材料消耗计数...',
      basePvbInfoManage: 'PVB基础信息管理',
      basePvbInfoDesc: 'PVB基础信息管理。配置PVB代码和产线代码的关系...',
      systemUserManage: '用户数据管理',
      systemUserDesc: '用户数据管理。配置能访问自动叫料服务的用户...',
      relPvbUserManage: 'PVB用户配置管理',
      relPvbUserDesc: 'PVB用户配置管理。用户分配到指定的PVB中，实现用户只能访问指定的PVB...',
      pvbMaterialManage: 'PVB中的总成号管理',
      pvbMaterialDesc: 'PVB中的总成号管理。总成号分配到指定的PVB中，PVB只能调取指定总成号的BOM...',
      productionBOMCallMaterialManage: '静态物料有效性管理(方式一)',
      productionBOMCallMaterialDesc: '静态物料有效性管理。快速操作《过滤掉的物料》，管理静态物料在自动叫料过程中是否启用...',
      availabilityStaticMaterialManage: '静态物料有效性管理(方式二)',
      availabilityStaticMaterialDesc: '静态物料有效性管理。快速操作《过滤掉的物料》，管理静态物料在自动叫料过程中是否启用...',
      filterBomDataManage: '过滤掉的物料',
      filterBomDataDesc: '过滤掉的物料。自动叫料过程不需要叫料的物料...',

    },

    US: {
      titleMsg: 'Static material automatic calling service',
      descriptionMsg: 'Static and automatic material calling services. Synchronize BOM, Kanban, and other data in SAP. Relying on the production data in the traceability service, calculating the consumption of static materials, pushing SAP dashboards, and implementing automatic static material calling functions',

      // Common translations
      common: {
        backToProductionMenu: 'Back to Production Management',
        more: 'More',
        noPermission: 'You do not have permission to access {systemName}',
        underDevelopment: '{systemName} feature is under development'
      },
      pageTitle: 'Static Material Automatic Calling Service Management',
      pageSubtitle: 'Static Material Automatic Calling System Management Platform',

      // Production management module
      productionManage: {
        title: 'Production Management',
        subtitle: 'Production line control and monitoring functions',
        items: {
          startProduction: 'Start Production',
          controlBoard: 'Production Control Board',
          analysis: 'Cockpit'
        }
      },

      // Report management module
      reportManage: {
        title: 'System Operation Data Report',
        subtitle: 'Production data statistics and analysis reports',
        items: {
          lineMaterialStatus: 'Production Line Status Report',
          productionMaterialNeed: 'Product Assembly Requirements Report',
          callKanban: 'Kanban Material Call Report'
        }
      },

      // SAP data management module
      sapDataManage: {
        title: 'SAP Data Synchronization Management',
        subtitle: 'SAP system data synchronization and management',
        items: {
          bomOutData: 'Production BOM Management',
          baseKanbanInfo: 'Kanban Basic Information',
          componentUseCount: 'Raw Material Consumption Counting Management'
        }
      },

      // Static material management module
      staticMaterialManage: {
        title: 'Static Material Requisition Management',
        subtitle: 'Static material configuration and management functions',
        items: {
          basePvbInfo: 'PVB Basic Information Management',
          materialUser: 'User Data Management',
          relPvbUser: 'PVB User Configuration Management',
          pvbMaterial: 'Assembly Number Management in PVB',
          productionBOMCallMaterial: 'Static Material Effectiveness Management (Method 1)',
          availabilityStaticMaterial: 'Static Material Effectiveness Management (Method 2)',
          filterBomData: 'Filtered Materials'
        }
      },

      // Operation log module
      operationLog: {
        title: 'Operation Log',
        subtitle: 'System operation records query',
        items: {
          operationLog: 'Operation Log'
        }
      },

      // Keep backward compatible old translations
      operation: 'Operation',
      log: 'Log',
      output: 'Output',
      basic: 'Basic',
      data: 'Data',
      startProductionManage: 'Start Production',
      startProductionDesc: 'Start Production.The production line begins to produce a material...',
      controlBoardManage: 'Production control board',
      controlBoardDesc: 'Production control board...',
      analysisManage: 'Cockpit',
      analysisDesc: 'Cockpit ...',
      sysRunDataReportForms: 'System operation data report',
      lineMaterialStatusReportForm: 'Production status report of production line',
      lineMaterialStatusReportFormDesc: 'Production status report of the production line. The current production status of the production line...',
      productionMaterialNeedReportForm: 'Product Assembly Requirements Report',
      productionMaterialNeedReportFormDesc: 'Product assembly requirement report. Product assembly requirements, used to calculate raw material consumption in BOM...',
      callKanbanReportForm:'Kanban Material Call Report',
      callKanbanReportFormDesc:'Kanban material report. Trigger situation of SAP Kanban material call...',
      bomOutDataManage: 'Production BOM management',
      bomOutDataDesc: 'Production BOM management. Synchronize the production BOM of static materials from SAP...',
      baseKanbanInfoManage: 'Kanban Basic Information',
      baseKanbanInfoDesc: 'Kanban basic information. Synchronize dashboard basic information from SAP...',
      componentUseCountManage: 'Raw material consumption counting management',
      componentUseCountDesc: 'Raw material consumption counting management. Synchronize PVB inventory data from SAP and calculate updated raw material consumption counts...',
      basePvbInfoManage: 'PVB Basic Information Management',
      basePvbInfoDesc: 'PVB basic information management. The relationship between configuring PVB code and production line code...',
      systemUserManage: 'User Data Management',
      systemUserDesc: 'User data management. Configure users who can access the automatic material calling service...',
      relPvbUserManage: 'PVB User Configuration Management',
      relPvbUserDesc: 'PVB user configuration management. Users are assigned to the specified PVB, ensuring that they can only access the specified PVB...',
      pvbMaterialManage: 'Assembly number management in PVB',
      pvbMaterialDesc: 'Assembly number management in PVB. The assembly number is assigned to the specified PVB, which can only retrieve the BOM of the specified assembly number...',
      productionBOMCallMaterialManage: 'Static Material Effectiveness Management (Method 1)',
      productionBOMCallMaterialDesc: 'Static material effectiveness management. Quickly operate 《Filtered Materials》 to manage whether static materials are enabled during the automatic material calling process...',
      availabilityStaticMaterialManage: 'Static Material Effectiveness Management (Method 2)',
      availabilityStaticMaterialDesc: 'Static material effectiveness management. Quickly operate 《Filtered Materials》 to manage whether static materials are enabled during the automatic material calling process...',
      filterBomDataManage: 'Filtered materials',
      filterBomDataDesc: 'The filtered material. The automatic material calling process does not require materials to be called out...',


    }

  }
}