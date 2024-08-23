module.exports = {
  messages: {
    CN: {
      titleMsg: '静态物料自动叫料服务',
      descriptionMsg: '静态物料自动叫料服务。同步SAP中的BOM，看板等数据。依赖于追溯服务中的产量数据，计算出静态物料的消耗，推送SAP看板，实现静态叫料自动叫料功能...',

      operation: '操作',
      log: '日志',
      output: '输出',
      basic: '基础',
      data: '数据',

      productionManage: '生产管理',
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


      sapDataManage: 'SAP数据同步管理',
      bomOutDataManage: '生产BOM管理',
      bomOutDataDesc: '生产BOM管理。从SAP同步静态物料的生产BOM...',
      baseKanbanInfoManage: '看板基础信息',
      baseKanbanInfoDesc: '看板基础信息。从SAP同步看板基础信息...',
      componentUseCountManage: '原材料消耗计数管理',
      componentUseCountDesc: '原材料消耗计数管理。从SAP同步PVB库存数据，并计算更新原材料消耗计数...',


      staticMaterialManage: '静态物料叫料管理',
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

      operation: 'Operation',
      log: 'Log',
      output: 'Output',
      basic: 'Basic',
      data: 'Data',

      productionManage: 'Production Manage',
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

      sapDataManage: 'SAP data synchronization management',
      bomOutDataManage: 'Production BOM management',
      bomOutDataDesc: 'Production BOM management. Synchronize the production BOM of static materials from SAP...',
      baseKanbanInfoManage: 'Kanban Basic Information',
      baseKanbanInfoDesc: 'Kanban basic information. Synchronize dashboard basic information from SAP...',
      componentUseCountManage: 'Raw material consumption counting management',
      componentUseCountDesc: 'Raw material consumption counting management. Synchronize PVB inventory data from SAP and calculate updated raw material consumption counts...',

      staticMaterialManage: 'Static material requisition management',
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