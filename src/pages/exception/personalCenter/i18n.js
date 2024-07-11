module.exports = {
  messages: {
    US: {
      title:'Personal Center',
      link:'Account association',
      linkInfoTitle:'We detected an unlinked account...',
      linkInfoContent1:'Open association settings,execute after',
      linkInfoContent2:'seconds...',
      linkInfoOkText:'Do not execute',
      changePassword: 'Change Password',
      systemUser:{
        title:'System User Info',
        id: 'id',
        userName: 'User Name',
        userId: 'User Id',
        userFullName: 'User Real Name',
        password: 'password',
        status: 'Status',
        email: 'Email',
        phoneNumber: 'Phone Number',
        address: 'Address',
        type: 'User Type',
        leibie: 'User Category',
        deptName: 'DeptName',
        deptCode: 'DeptCode',
        costCenter: 'CostCenter',
        joinDate: 'JoinDate',
        zjhm: 'IDCard',
        createTime: 'Create Time',
        updateTime: 'Update Time',
      },
      wtsUser:{
        title:'Association - WTS user information',
        deptCode: 'Department code',
        userCode: 'User Code',
        userName: 'User Name',
        userNameEn: 'User English name',
        userStatus: 'User Status',       // 1（正常）、4（离职）或5（未入职）
        sex: 'Sex',
        zjhm: 'ID card',
        zhiji: 'Employee Rnk',            //10（白领），20（蓝领）
        leibie: 'Employee Category',           //	1（LD），2（SL3），3（SL2），4（SL1），5（白领员工），6（蓝领员工），7（司机），8（驻外员工），9（退休返聘），10（实习生)，11（外籍员工），12（外派员工），13（第三方员工）
        email: 'Email',
        joinDate: 'Join Date',
        costCenter: 'Cost Center',
        userDef1: 'Labor Service Company',
        sruleName: 'Srule Name',      // -文档中未给出说明 eg:"核心工时制度"
      },
      permissions:{
        title:'SysUser Permissions',
        page: 'Page',
        authority: 'Authority',
      }

    },
    CN: {
      title:'个人中心',
      link:'账号关联',
      linkInfoTitle:'检测到未关联账号...',
      linkInfoContent1:'打开关联设置,',
      linkInfoContent2:'秒后执行...',
      linkInfoOkText:'不执行',
      changePassword: '修改密码',
      systemUser:{
        title:'系统用户信息',
        id: 'id',
        userName: '用户名',
        userId: '用户工号',
        userFullName: '用户姓名',
        password: '登陆密码',
        status: '状态',
        email: '邮箱',
        phoneNumber: '联系电话',
        address: '地址',
        type: '用户类型',
        leibie: '用户类别',
        deptName: '部门名称',
        deptCode: '部门编码',
        costCenter: '成本中心',
        joinDate: '入职日期',
        zjhm: '证件号',
        createTime: '创建时间',
        updateTime: '修改时间',
      },
      wtsUser:{
        title:'关联-劳勤用户信息',
        deptCode: '部门编码',
        userCode: '工号',
        userName: '用户姓名',
        userNameEn: '英文名',
        userStatus: '人员状态',       // 1（正常）、4（离职）或5（未入职）
        sex: '性别',
        zjhm: '证件号',
        zhiji: '员工职级',            //10（白领），20（蓝领）
        leibie: '员工类别',           //	1（LD），2（SL3），3（SL2），4（SL1），5（白领员工），6（蓝领员工），7（司机），8（驻外员工），9（退休返聘），10（实习生)，11（外籍员工），12（外派员工），13（第三方员工）
        email: '电子邮件',
        joinDate: '入职日期',
        costCenter: '成本中心',
        userDef1: '劳务公司',
        sruleName: '考勤名字',      // -文档中未给出说明 eg:"核心工时制度"
      },
      permissions:{
        title:'系统用户许可',
        page: '页面',
        authority: '权限',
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