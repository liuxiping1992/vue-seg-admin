module.exports = {
  messages: {
    US: {
      deleteSelection: 'Delete Selection',
      msg:{
        loadingDataSuccess: 'Loading Data Success',
      },
      tableMenu: {
        allData: 'All Data',
        search: 'Search',
        refresWTS: 'Refres WTS',
        refresLDAPWTS: 'Refres LDAPWTS',
      },
      tableRow: {
        userUid: 'User Uid',
        compCode: 'Comp Code',
        compName: 'Comp Name',
        deptCode: 'Department Code',
        deptName: 'Department Name',
        userCode: 'User Code',
        loginName: 'login Name',
        userName: 'User Name',
        userNameEn: 'User English name',
        userStatus: 'User Status',       // 1（正常）、4（离职）或5（未入职）
        sex: 'Sex',
        zjhm: 'ID card',
        employType: 'Employee Type',
        zhiji: 'Employee Rnk',            //10（白领），20（蓝领）
        leibie: 'Employee Category',           //	1（LD），2（SL3），3（SL2），4（SL1），5（白领员工），6（蓝领员工），7（司机），8（驻外员工），9（退休返聘），10（实习生)，11（外籍员工），12（外派员工），13（第三方员工）
        email: 'Email',
        userDef15: 'userDef15',    //，1（是），0（否）
        joinDate: 'Join Date',
        fireDate: 'Fire Date',
        goWorkDate: 'Go Work Date',
        dateZzrq: 'dateZzrq',
        costCenter: 'Cost Center',
        userDef1: 'Labor Service Company',
        kqRpt: 'Attendance',          //，0（否），1（是）
        sruleCode: 'Srule Code',      //  -文档中未给出说明 eg:"SGCN_CORE"
        sruleName: 'Srule Name',      // -文档中未给出说明 eg:"核心工时制度"
        leaveType: 'leave Type',      //，1（Vol），2（Inv）
        reason: 'Reason',
      },
      rowFormat: {
        userStatus: {
          normal: 'Normal',
          leave : 'Leave',
          Unemployed: 'Unemployed',
          unknown: 'Unknown',
        },
        sex: {
          man: 'Man',
          woman : 'Woman',
          unknown: 'Unknown',
        },
        zhiji: {
          whiteCollar: 'White Collar',
          blueCollar : 'Blue Collar',
          unknown: 'Unknown',
        },
        //1（LD），2（SL3），3（SL2），4（SL1），5（白领员工），6（蓝领员工），7（司机），8（驻外员工），9（退休返聘），10（实习生)，11（外籍员工），12（外派员工），13（第三方员工）
        leibie: {
          LD: 'LD',
          SL3 : 'SL3',
          SL2: 'SL2',
          SL1: 'SL1',
          whiteCollar: 'White Collar',
          blueCollar : 'Blue Collar',
          driver : 'Driver',
          expatriateStaff : 'Expatriate Staff',
          retire : 'Eetire',
          trainee : 'Trainee',
          foreignEmployees : 'Foreign Employees',
          expatriates : 'Expatriates',
          employees : 'Employees',
          unknown: 'Unknown',
        },
        kqRpt:{
          yes: 'Yes',
          no: 'No',
          unknown: 'Unknown',
        }
      }
    },
    CN: {
      deleteSelection: '删除选择中',
      msg:{
        loadingDataSuccess: '加载数据完成',
      },
      tableMenu: {
        allData: '全部数据',
        search: '搜索',
        refresWTS: '刷新WTS数据',
        refresLDAPWTS: '刷新LDAPWTS数据',
      },
      tableRow: {
        userUid: '人事信息主键',
        compCode: '公司编码',
        compName: '公司名称',
        deptCode: '部门编码',
        deptName: '部门名称',
        userCode: '工号',
        loginName: '登录名',
        userName: '用户姓名',
        userNameEn: '英文名',
        userStatus: '人员状态',       // 1（正常）、4（离职）或5（未入职）
        sex: '性别',
        zjhm: '证件号',
        employType: '使用_类型',
        zhiji: '员工职级',            //10（白领），20（蓝领）
        leibie: '员工类别',           //	1（LD），2（SL3），3（SL2），4（SL1），5（白领员工），6（蓝领员工），7（司机），8（驻外员工），9（退休返聘），10（实习生)，11（外籍员工），12（外派员工），13（第三方员工）
        email: '电子邮件',
        userDef15: '是否允许申请',    //，1（是），0（否）
        joinDate: '入职日期',
        fireDate: '离职日期',
        goWorkDate: '参加工作日期',
        dateZzrq: '开始服务日期',
        costCenter: '成本中心',
        userDef1: '劳务公司',
        kqRpt: '是否考勤',          //，0（否），1（是）
        sruleCode: '考勤代码',      //  -文档中未给出说明 eg:"SGCN_CORE"
        sruleName: '考勤名字',      // -文档中未给出说明 eg:"核心工时制度"
        leaveType: '离职类型',      //，1（Vol），2（Inv）
        reason: '离职原因',
      },
      rowFormat: {
        userStatus: {
          normal: '正常',
          leave : '离职',
          Unemployed: '未入职',
          unknown: '未知',
        },
        sex: {
          man: '男',
          woman : '女',
          unknown: '未知',
        },
        zhiji: {
          whiteCollar: '白领',
          blueCollar : '蓝领',
          unknown: '未知',
        },
        //1（LD），2（SL3），3（SL2），4（SL1），5（白领员工），6（蓝领员工），7（司机），8（驻外员工），9（退休返聘），10（实习生)，11（外籍员工），12（外派员工），13（第三方员工）
        leibie: {
          LD: 'LD',
          SL3 : 'SL3',
          SL2: 'SL2',
          SL1: 'SL1',
          whiteCollar: '白领员工',
          blueCollar : '蓝领员工',
          driver : '司机',
          expatriateStaff : '驻外员工',
          retire : '退休返聘',
          trainee : '实习生',
          foreignEmployees : '外籍员工',
          expatriates : '外派员工',
          employees : '第三方员工',
          unknown: '未知',
        },
        kqRpt:{
          yes: '是',
          no: '否',
          unknown: '未知',
        }
      }

    }
  }
}