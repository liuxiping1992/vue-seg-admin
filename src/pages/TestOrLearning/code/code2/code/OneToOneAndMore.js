import XEUtils from "xe-utils";


/*主体的过滤搜索的属性*/
const entityProperty = {
    id: 'id',
    prodNum: 'Family Name',
    prodName: 'Family Name',
    active: 'Active',
}

/*

                        | Entity_Mapper  | Entity2_Mapper    |
                        | Entity_Class   | Entity2_Class     |
                        | Entity_Name    | Entity2_Name      |
                        | Vo_Class       |                   |
                        | Vo_Name        |                   |
                        |----主体---------|---- To One--------|
                        | id             |                   |
                        |                |                   |
Vo_LinkProperty ------- | familyUID      | id                |----Entity2_LinkProperty
Vo_LinkPropertyGET--^   |                |                   |  ^--Entity2_LinkPropertyGET
                        |                |                   |
Vo_Property ----------- | familyName(Vo) | name              |----Entity2_PropertyGET
Vo_PropertySET -----^   |                |                   |
                        |                |                   |
                        |                |                   |
 */




const oneToOneSet = {
    /*主体*/
    'Entity_Mapper':			'productMapper'
    ,'Entity_Class':            'LtBasicProduct'
    ,'Entity_Name':				'product'
    ,'Vo_Class':                 'LtBasicProductVo'
    ,'Vo_Name':                 'productVo'

    /*ToOne 关联体*/
    ,'Entity2_Mapper':			'familyMapper'
    ,'Entity2_Class':			'LtBasicProductfamily'
    ,'Entity2_Name':            'familys'
    /*ToOne 关联*/
    ,'Vo_LinkProperty':         'familyUID'
    ,'Vo_LinkPropertyGET':   	'getFamilyUID'
    ,'Entity2_LinkProperty':   	'id'
    ,'Entity2_LinkPropertyGET':	'getId'
    /*ToOne 主体Vo的添加*/
    ,'Vo_Property':             'FamilyName'
    ,'Vo_PropertySET':          'setFamilyName'
    ,'Entity2_PropertyGET':	    'getFamilyName'


    /*ToMore 关联体*/
    ,'Entity3_Mapper':			'productInfoMapper'
    ,'Entity3_Class':			'LtBasicProductInfo'
    ,'Entity3_Name':            'productInfo'
    ,'Vo3_Class':               'LtBasicProductInfoVo'
    ,'Vo3_Name':                'productInfoVo'

    /*ToMore 关联*/
    ,'Vo_Link3Property':        'id'
    ,'Vo_Link3PropertyGET':     'getId'
    ,'Entity3_Link2Property':   'productUID'
    ,'Entity3_Link2PropertyGET':'getProductUID'
    /*ToMore 主体Vo的添加*/
    ,'Vo_Property3':            'ProductsInfoVos'
    ,'Vo_Property3SET':         'setProductsInfoVos'


}



















export function OneToOneAndMore() {
    let code = ''
        + '\t\n\t\n' + Service


        + '\t\n\t\n' + Vo_AddProperty
        + '\t\n\t\n' + Vos_AddProperty
        + '\t\n\t\n' + Vo_AddProperty_ToMore
        + '\t\n\t\n' + Vos_AddProperty_ToMore

        + '\t\n\t\n' + Entity_QW
        + '\t\n\t\n' + getOne
        + '\t\n\t\n' + getList
        + '\t\n\t\n' + getPage
        + '\t\n\t\n' + saves;


    let qwStr2 =  '';
    XEUtils.each(entityProperty, (item, key) => {
        qwStr2 = qwStr2 +'qw.eq( !StrUtil.isBlankIfStr(params.get("'+key+'")), ${Entity_Class}::get'+ucfirst(key)+', params.get("'+key+'") );' +'\r\n\t'
    })
    code = code.replaceAll('${qwList}', qwStr2);

    XEUtils.each(oneToOneSet, (item, key) => {
        code = code.replaceAll('${'+key+'}', item);
    })
    return code;
}

function ucfirst(str) {
    var firstLetter = str.substr(0, 1);
    return firstLetter.toUpperCase() + str.substr(1);
}



/*
${Vo_Class} getOne(Map<String, Object> params);
List<${Vo_Class}> getList(Map<String, Object> params);
IPage<${Vo_Class}> getPage(Integer pageNum, Integer pageSize, Map<String, Object> params);
boolean saves(List<${Vo_Class}> ${Vo_Name}s);

 */
const Service = '//Service\n' +
    '${Vo_Class} getOne(Map<String, Object> params);\n' +
    'List<${Vo_Class}> getList(Map<String, Object> params);\n' +
    'IPage<${Vo_Class}> getPage(Integer pageNum, Integer pageSize, Map<String, Object> params);\n' +
    'boolean saves(List<${Vo_Class}> ${Vo_Name}s);';


/*
private void add${Vo_Property}(${Vo_Class} ${Vo_Name}){
    if (${Vo_Name} != null ){
        // 根据 ${Vo_Class}.${Vo_LinkProperty} 的属性值 匹配 ${Entity2_Class}.${Entity2_LinkProperty}属性  查询出关联实体${Entity2_Name}
        LambdaQueryWrapper<${Entity2_Class}> qw = Wrappers.lambdaQuery(${Entity2_Class}.class)
                .eq(${Entity2_Class}::${Entity2_LinkPropertyGET}, ${Vo_Name}.${Vo_LinkPropertyGET}());
        ${Entity2_Class} ${Entity2_Name} = ${Entity2_Mapper}.selectOne(qw);
        // 封装Vo
        Optional.ofNullable(${Entity2_Name}).ifPresent(e -> ${Vo_Name}.${Vo_PropertySET}(e.${Entity2_PropertyGET}()));
    }
}
 */
const Vo_AddProperty = '//OneToOne\n' +
    'private void add${Vo_Property}(${Vo_Class} ${Vo_Name}){\n' +
    '    if (${Vo_Name} != null ){\n' +
    '        // 根据 ${Vo_Class}.${Vo_LinkProperty} 的属性值 匹配 ${Entity2_Class}.${Entity2_LinkProperty}属性  查询出关联实体${Entity2_Name}\n' +
    '        LambdaQueryWrapper<${Entity2_Class}> qw = Wrappers.lambdaQuery(${Entity2_Class}.class)\n' +
    '                .eq(${Entity2_Class}::${Entity2_LinkPropertyGET}, ${Vo_Name}.${Vo_LinkPropertyGET}());\n' +
    '        ${Entity2_Class} ${Entity2_Name} = ${Entity2_Mapper}.selectOne(qw);\n' +
    '        // 封装Vo\n' +
    '        Optional.ofNullable(${Entity2_Name}).ifPresent(e -> ${Vo_Name}.${Vo_PropertySET}(e.${Entity2_PropertyGET}()));\n' +
    '    }\n' +
    '}';
/*
private void add${Vo_Property}(List<${Vo_Class}> ${Vo_Name}s) {
    // 提取Vos的中和其它实体类有关联的属性，方便批量查询
   Set<String> ${Vo_LinkProperty}s = ${Vo_Name}s.stream().map(${Vo_Class}::${Vo_LinkPropertyGET}).collect(toSet());
    if( ${Vo_LinkProperty}s.size() > 0 ) {
        // 根据 ${Vo_Class}.${Vo_LinkProperty} 的属性值 匹配 ${Entity2_Class}.${Entity2_LinkProperty}属性  查询出关联实体${Entity2_Name}
        List<${Entity2_Class}> ${Entity2_Name}s = ${Entity2_Mapper}.selectList(Wrappers.lambdaQuery(${Entity2_Class}.class)
            .in(${Entity2_Class}::${Entity2_LinkPropertyGET}, ${Vo_LinkProperty}s));
        // 构造映射关系，KEY=${Entity2_Name}.${Entity2_LinkPropertyGET}=${Vo_Name}.${Vo_LinkPropertyGET}  Val=${Entity2_PropertyGET}
        Map<String, String> hashMap = ${Entity2_Name}s.stream().collect(toMap(${Entity2_Class}::${Entity2_LinkPropertyGET}, ${Entity2_Class}::${Entity2_PropertyGET}));
        // 封装Vo，并添加到集合中
        ${Vo_Name}s.forEach(e -> e.${Vo_PropertySET}(hashMap.get(e.${Vo_LinkPropertyGET}())));
    }
}
 */
const Vos_AddProperty = '//OneToOne\n' +
    'private void add${Vo_Property}(List<${Vo_Class}> ${Vo_Name}s) {\n' +
    '    // 提取Vos的中和其它实体类有关联的属性，方便批量查询\n' +
    '   Set<String> ${Vo_LinkProperty}s = ${Vo_Name}s.stream().map(${Vo_Class}::${Vo_LinkPropertyGET}).collect(toSet());\n' +
    '    if( ${Vo_LinkProperty}s.size() > 0 ) {\n' +
    '        // 根据 ${Vo_Class}.${Vo_LinkProperty} 的属性值 匹配 ${Entity2_Class}.${Entity2_LinkProperty}属性  查询出关联实体${Entity2_Name}\n' +
    '        List<${Entity2_Class}> ${Entity2_Name}s = ${Entity2_Mapper}.selectList(Wrappers.lambdaQuery(${Entity2_Class}.class)\n' +
    '            .in(${Entity2_Class}::${Entity2_LinkPropertyGET}, ${Vo_LinkProperty}s));\n' +
    '        // 构造映射关系，KEY=${Entity2_Name}.${Entity2_LinkPropertyGET}=${Vo_Name}.${Vo_LinkPropertyGET}  Val=${Entity2_PropertyGET}\n' +
    '        Map<String, String> hashMap = ${Entity2_Name}s.stream().collect(toMap(${Entity2_Class}::${Entity2_LinkPropertyGET}, ${Entity2_Class}::${Entity2_PropertyGET}));\n' +
    '        // 封装Vo，并添加到集合中\n' +
    '        ${Vo_Name}s.forEach(e -> e.${Vo_PropertySET}(hashMap.get(e.${Vo_LinkPropertyGET}())));\n' +
    '    }\n' +
    '}';




/*
private void add${Vo_Property3}(${Vo_Class} ${Vo_Name}) {
    if( ${Vo_Name} != null){
        // 根据 ${Vo_Class}.${Vo_Link3Property} 的属性值 匹配 ${Entity3_Class}.${Entity3_Link2Property}  查询出关联实体 ${Entity3_Name}
        LambdaQueryWrapper<${Entity3_Class}> wrapper = Wrappers.lambdaQuery(${Entity3_Class}.class)
                .eq(${Entity3_Class}::${Entity3_Link2PropertyGET}, ${Vo_Name}.${Vo_Link3PropertyGET}());
        List<${Entity3_Class}> ${Entity3_Name} = ${Entity3_Mapper}.selectList(wrapper);
        // 转化为Vos
        List<${Vo3_Class}> ${Vo3_Name} = BeanUtil.copyToList(${Entity3_Name}, ${Vo3_Class}.class);
        // 封装Vo
        Optional.ofNullable(${Vo3_Name}).ifPresent(e -> ${Vo_Name}.${Vo_Property3SET}(${Vo3_Name}));
    }
}
 */
const Vo_AddProperty_ToMore = '//OneToMore\n' +
    'private void add${Vo_Property3}(${Vo_Class} ${Vo_Name}) {\n' +
    '    if( ${Vo_Name} != null){\n' +
    '        // 根据 ${Vo_Class}.${Vo_Link3Property} 的属性值 匹配 ${Entity3_Class}.${Entity3_Link2Property}  查询出关联实体 ${Entity3_Name}\n' +
    '        LambdaQueryWrapper<${Entity3_Class}> wrapper = Wrappers.lambdaQuery(${Entity3_Class}.class)\n' +
    '                .eq(${Entity3_Class}::${Entity3_Link2PropertyGET}, ${Vo_Name}.${Vo_Link3PropertyGET}());\n' +
    '        List<${Entity3_Class}> ${Entity3_Name} = ${Entity3_Mapper}.selectList(wrapper);\n' +
    '        // 转化为Vos\n' +
    '        List<${Vo3_Class}> ${Vo3_Name} = BeanUtil.copyToList(${Entity3_Name}, ${Vo3_Class}.class);\n' +
    '        // 封装Vo\n' +
    '        Optional.ofNullable(${Vo3_Name}).ifPresent(e -> ${Vo_Name}.${Vo_Property3SET}(${Vo3_Name}));\n' +
    '    }\n' +
    '}';

/*
private void add${Vo_Property3}(List<${Vo_Class}> ${Vo_Name}s) {
    if( ${Vo_Name}s.size() > 0 ) {
        // 提取Vos的中和其它实体类有关联的属性，方便批量查询
        Set<String> ${Vo_Link3Property}s = ${Vo_Name}s.stream().map(${Vo_Class}::${Vo_Link3PropertyGET}).collect(toSet());
        // 根据 ${Vo_Class}.${Vo_Link3Property} 的属性值 匹配 ${Entity3_Class}.${Entity3_Link2Property}  查询出关联实体 ${Entity3_Name}
        List<${Entity3_Class}> ${Entity3_Name} = ${Entity3_Mapper}.selectList(Wrappers.lambdaQuery(LtBasicMaterialInfo.class)
                .in(${Entity3_Class}::${Entity3_Link2PropertyGET}, ${Vo_Link3Property}s));
        // 转化为${Vo3_Class}
        List<${Vo3_Class}> ${Vo3_Name} = BeanUtil.copyToList(${Entity3_Name}, ${Vo3_Class}.class);
        // 重点：将用户按照Vo2.materialUID分组
        Map<String, List<${Vo3_Class}>> hashMap = ${Vo3_Name}.stream().collect(groupingBy(${Vo3_Class}::${Entity3_Link2PropertyGET}));
        // 合并结果，构造Vo，添加集合列表
        ${Vo_Name}s.forEach(e -> e.${Vo_Property3SET}(hashMap.get(e.${Vo_Link3PropertyGET}())));
	}
}
 */
const Vos_AddProperty_ToMore = '//OneToMore\n' +
    'private void add${Vo_Property3}(List<${Vo_Class}> ${Vo_Name}s) {\n' +
    '    if( ${Vo_Name}s.size() > 0 ) {\n' +
    '        // 提取Vos的中和其它实体类有关联的属性，方便批量查询\n' +
    '        Set<String> ${Vo_Link3Property}s = ${Vo_Name}s.stream().map(${Vo_Class}::${Vo_Link3PropertyGET}).collect(toSet());\n' +
    '        // 根据 ${Vo_Class}.${Vo_Link3Property} 的属性值 匹配 ${Entity3_Class}.${Entity3_Link2Property}  查询出关联实体 ${Entity3_Name}\n' +
    '        List<${Entity3_Class}> ${Entity3_Name} = ${Entity3_Mapper}.selectList(Wrappers.lambdaQuery(LtBasicMaterialInfo.class)\n' +
    '                .in(${Entity3_Class}::${Entity3_Link2PropertyGET}, ${Vo_Link3Property}s));\n' +
    '        // 转化为${Vo3_Class}\n' +
    '        List<${Vo3_Class}> ${Vo3_Name} = BeanUtil.copyToList(${Entity3_Name}, ${Vo3_Class}.class);\n' +
    '        // 重点：将用户按照Vo2.materialUID分组\n' +
    '        Map<String, List<${Vo3_Class}>> hashMap = ${Vo3_Name}.stream().collect(groupingBy(${Vo3_Class}::${Entity3_Link2PropertyGET}));\n' +
    '        // 合并结果，构造Vo，添加集合列表\n' +
    '        ${Vo_Name}s.forEach(e -> e.${Vo_Property3SET}(hashMap.get(e.${Vo_Link3PropertyGET}())));\n' +
    '\t}\n' +
    '}';









/*
private LambdaQueryWrapper<${Entity_Class}> ${Entity_Name}QW(Map<String, Object> params){
	// 实例化查询lamd
	LambdaQueryWrapper<${Entity_Class}> qw = new LambdaQueryWrapper<>();
    // 查询那些字段
    //qw.select(${Entity_Class}::getId, ${Entity_Class}::属性1get方法, ${Entity_Class}::属性2get方法, ${Entity_Class}::属性3get方法);
	// 过滤的条件  ps:  eq(boolean condition-是否查询, R column-列, Object val-值)
	${qwList}
	return qw;
}
* */
const Entity_QW = '//QueryWrapper\n' +
    'private LambdaQueryWrapper<${Entity_Class}> ${Entity_Name}QW(Map<String, Object> params){\n' +
    '\t// 实例化查询lamd\n' +
    '\tLambdaQueryWrapper<${Entity_Class}> qw = new LambdaQueryWrapper<>();\n' +
    '    // 查询那些字段\n' +
    '    //qw.select(${Entity_Class}::getId, ${Entity_Class}::属性1get方法, ${Entity_Class}::属性2get方法, ${Entity_Class}::属性3get方法);\n' +
    '\t// 过滤的条件  ps:  eq(boolean condition-是否查询, R column-列, Object val-值)\n' +
    '\t${qwList}\n' +
    '\treturn qw;\n' +
    '}'



/*
public ${Vo_Class} getOne(Map<String, Object> params) {
    // 查询实体类
    LambdaQueryWrapper<${Entity_Class}> qw = ${Entity_Name}QW(params);
    ${Entity_Class} ${Entity_Name} = ${Entity_Mapper}.selectOne(qw);
    // 转化为Vo
    ${Vo_Class} ${Vo_Name} = BeanUtil.copyProperties(${Entity_Name}, ${Vo_Class}.class);
    // 从其它表查询信息再封装到Vo
    add${Vo_Property}(${Vo_Name});
    return ${Vo_Name} ;
}
 */
const getOne = '//getOne\n' +
    'public ${Vo_Class} getOne(Map<String, Object> params) {\n' +
    '    // 查询实体类\n' +
    '    LambdaQueryWrapper<${Entity_Class}> qw = ${Entity_Name}QW(params);\n' +
    '    ${Entity_Class} ${Entity_Name} = ${Entity_Mapper}.selectOne(qw);\n' +
    '    // 转化为Vo\n' +
    '    ${Vo_Class} ${Vo_Name} = BeanUtil.copyProperties(${Entity_Name}, ${Vo_Class}.class);\n' +
    '    // 从其它表查询信息再封装到Vo\n' +
    '    add${Vo_Property}(${Vo_Name});\n' +
    '    return ${Vo_Name} ;\n' +
    '}'
/*
public List<${Vo_Class}> getList(Map<String, Object> params){
    // 查询实体类
    LambdaQueryWrapper<${Entity_Class}> qw = ${Entity_Name}QW(params);
    List<${Entity_Class}> ${Entity_Name}s = ${Entity_Mapper}.selectList(qw);
    // 转化为Vo
    List<${Vo_Class}> ${Vo_Name}s = BeanUtil.copyToList(${Entity_Name}s, ${Vo_Class}.class);
    // 从其它表查询信息再封装到Vo
    add${Vo_Property}(${Vo_Name}s);
    return ${Vo_Name}s;
}
 */
const getList = '//getList\n' +
    'public List<${Vo_Class}> getList(Map<String, Object> params){\n' +
    '    // 查询实体类\n' +
    '    LambdaQueryWrapper<${Entity_Class}> qw = ${Entity_Name}QW(params);\n' +
    '    List<${Entity_Class}> ${Entity_Name}s = ${Entity_Mapper}.selectList(qw);\n' +
    '    // 转化为Vo\n' +
    '    List<${Vo_Class}> ${Vo_Name}s = BeanUtil.copyToList(${Entity_Name}s, ${Vo_Class}.class);\n' +
    '    // 从其它表查询信息再封装到Vo\n' +
    '    add${Vo_Property}(${Vo_Name}s);\n' +
    '    return ${Vo_Name}s;\n' +
    '}'
/*
public IPage<${Vo_Class}> getPage(Integer pageNum, Integer pageSize, Map<String, Object> params){
    // 查询实体类
    LambdaQueryWrapper<${Entity_Class}> qw = ${Entity_Name}QW(params);
    Long total = ${Entity_Mapper}.selectCount(qw);
    List<${Entity_Class}> ${Entity_Name}s = ${Entity_Mapper}.selectList(qw);
    // 转化为Vo
    List<${Vo_Class}> ${Vo_Name}s = BeanUtil.copyToList(${Entity_Name}s, ${Vo_Class}.class);
    // 从其它表查询信息再封装到Vo
    add${Vo_Property}(${Vo_Name}s);
    // 封装Page
    Page<${Vo_Class}> iPage = new Page<>( ${Vo_Name}s.size(), pageSize, total);
    iPage.setRecords(${Vo_Name}s);
    return iPage;
}
 */
const getPage = '//getPage\n' +
    'public IPage<${Vo_Class}> getPage(Integer pageNum, Integer pageSize, Map<String, Object> params){\n' +
    '    // 查询实体类\n' +
    '    LambdaQueryWrapper<${Entity_Class}> qw = ${Entity_Name}QW(params);\n' +
    '    Long total = ${Entity_Mapper}.selectCount(qw);\n' +
    '    List<${Entity_Class}> ${Entity_Name}s = ${Entity_Mapper}.selectList(qw);\n' +
    '    // 转化为Vo\n' +
    '    List<${Vo_Class}> ${Vo_Name}s = BeanUtil.copyToList(${Entity_Name}s, ${Vo_Class}.class);\n' +
    '    // 从其它表查询信息再封装到Vo\n' +
    '    add${Vo_Property}(${Vo_Name}s);\n' +
    '    // 封装Page\n' +
    '    Page<${Vo_Class}> iPage = new Page<>( ${Vo_Name}s.size(), pageSize, total);\n' +
    '    iPage.setRecords(${Vo_Name}s);\n' +
    '    return iPage;\n' +
    '}'


/*
public boolean saves(List<${Vo_Class}> ${Vo_Name}s){
    List<${Entity_Class}> ${Entity_Name}s = BeanUtil.copyToList(${Vo_Name}s, ${Entity_Class}.class);
     ${Entity_Name}s.parallelStream().forEach(i ->{
        if ( !StrUtil.isBlankIfStr( i.getId() ) ) {
            i.setUpdateTime( new Date() );
        }else {
            i.setCreateTime( new Date() );
            i.setUpdateTime( new Date() );
        }
    });
    return this.saveOrUpdateBatch( ${Entity_Name}s);
}
 */
const saves = '//saves\n' +
    'public boolean saves(List<${Vo_Class}> ${Vo_Name}s){\n' +
    '    List<${Entity_Class}> ${Entity_Name}s = BeanUtil.copyToList(${Vo_Name}s, ${Entity_Class}.class);\n' +
    '     ${Entity_Name}s.parallelStream().forEach(i ->{\n' +
    '        if ( !StrUtil.isBlankIfStr( i.getId() ) ) {\n' +
    '            i.setUpdateTime( new Date() );\n' +
    '        }else {\n' +
    '            i.setCreateTime( new Date() );\n' +
    '            i.setUpdateTime( new Date() );\n' +
    '        }\n' +
    '    });\n' +
    '    return this.saveOrUpdateBatch( ${Entity_Name}s);\n' +
    '}';





















