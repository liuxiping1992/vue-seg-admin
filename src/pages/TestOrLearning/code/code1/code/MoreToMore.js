import XEUtils from "xe-utils";


const MoreToMoreSet = {
    /* 主体 */
    'Entity_Mapper':			'machineMapper'
    ,'Entity_Class':            'Machine'
    ,'Entity_Name':				'machine'
    ,'Vo_Class':                 'MachineVo'
    ,'Vo_Name':                 'machineVo'

    ,'Entity_Property':         'id'
    ,'Entity_PropertyGET':      'getId'
    ,'VO_addPropertys':         'operatorVos'
    ,'VoProperty_From_SUBSET':  'setOperatorVos'

    /* 子表 */
    ,'SUB_Mapper':			    'operatorMapper'
    ,'SUB_Class':               'Operator '
    ,'SUB_Name':				'operator'
    ,'SUBVo_Class':             'OperatorVo'
    ,'SUBVo_Name':              'operatorVo'

    ,'SUB_Property':            'id'
    ,'SUB_PropertyGET':         'getId'

    /* 关联表 */
    ,'REL_Mapper':			    'relMachineOperatorMapper'
    ,'REL_Class':	    		'RelMachineOperator'
    ,'REL_Name':                'relMachineOperator'

    ,'REL_Entity_Property':     'machineId'
    ,'REL_Entity_PropertyGET':  'getMachineId'
    ,'REL_SUB_Property':        'operatorId'
    ,'REL_SUB_PropertyGET':     'getOperatorId'
}






export function MoreToMore() {
    let code = ''
        + '\t\n\t\n' + Vo_AddProperty
        + '\t\n\t\n' + Vos_AddProperty;


    XEUtils.each(MoreToMoreSet, (item, key) => {
        code = code.replaceAll('${'+key+'}', item);
    })
    return code;
}



/*

import cn.hutool.core.bean.BeanUtil;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.apache.commons.collections4.ListUtils;
import org.springframework.stereotype.Service;
import com.baomidou.dynamic.datasource.annotation.DS;

import javax.annotation.Resource;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static java.util.stream.Collectors.*;
import static org.apache.commons.collections4.ListUtils.emptyIfNull;

 */





/*
//MoreTOMore
private void add${VO_addPropertys}(${Vo_Class} ${Vo_Name}){
    if( ${Vo_Name} != null ){
        //查询关联表
        LambdaQueryWrapper<${REL_Class}> relQW = Wrappers.lambdaQuery(${REL_Class}.class)
                .eq(${REL_Class}::${REL_Entity_PropertyGET}, ${Vo_Name}.${Entity_PropertyGET}());
        List<${REL_Class}> ${REL_Name}s = ${REL_Mapper}.selectList(relQW);
        // 提取 关系表 中关联子表的 ${REL_SUB_Property} 字段，方便批量查询
        Set<String> ${REL_SUB_Property}s = ${REL_Name}s.stream().map(${REL_Class}::${REL_SUB_PropertyGET}).collect(toSet());

        if ( ${REL_SUB_Property}s.size() > 0) {
            //使用提取的 ${REL_SUB_Property}s 字段值 查询子表
            List<${SUB_Class}> ${SUB_Name}s = ${SUB_Mapper}.selectList(Wrappers.lambdaQuery(${SUB_Class}.class)
                    .in(${SUB_Class}::${SUB_PropertyGET}, ${REL_SUB_Property}s));
            //转化为 子表Vo2
            List<${SUBVo_Class}> ${SUBVo_Name}s = BeanUtil.copyToList(${SUB_Name}s, ${SUBVo_Class}.class);
            // 从其它表查询信息再封装到子表Vo2

            // 封装Vo，并添加到集合中
            ${Vo_Name}.${VoProperty_From_SUBSET}(${SUBVo_Name}s);
        }
    }
}
*/
const Vo_AddProperty = '//MoreTOMore\n' +
    'private void add${VO_addPropertys}(${Vo_Class} ${Vo_Name}){\n' +
    '    if( ${Vo_Name} != null ){\n' +
    '        //查询关联表\n' +
    '        LambdaQueryWrapper<${REL_Class}> relQW = Wrappers.lambdaQuery(${REL_Class}.class)\n' +
    '                .eq(${REL_Class}::${REL_Entity_PropertyGET}, ${Vo_Name}.${Entity_PropertyGET}());\n' +
    '        List<${REL_Class}> ${REL_Name}s = ${REL_Mapper}.selectList(relQW);\n' +
    '        // 提取 关系表 中关联子表的 ${REL_SUB_Property} 字段，方便批量查询\n' +
    '        Set<String> ${REL_SUB_Property}s = ${REL_Name}s.stream().map(${REL_Class}::${REL_SUB_PropertyGET}).collect(toSet());\n' +
    '    \n' +
    '        if ( ${REL_SUB_Property}s.size() > 0) {\n' +
    '            //使用提取的 ${REL_SUB_Property}s 字段值 查询子表\n' +
    '            List<${SUB_Class}> ${SUB_Name}s = ${SUB_Mapper}.selectList(Wrappers.lambdaQuery(${SUB_Class}.class)\n' +
    '                    .in(${SUB_Class}::${SUB_PropertyGET}, ${REL_SUB_Property}s));\n' +
    '            //转化为 子表Vo2\n' +
    '            List<${SUBVo_Class}> ${SUBVo_Name}s = BeanUtil.copyToList(${SUB_Name}s, ${SUBVo_Class}.class);\n' +
    '            // 从其它表查询信息再封装到子表Vo2\n' +
    '    \n' +
    '            // 封装Vo，并添加到集合中\n' +
    '            ${Vo_Name}.${VoProperty_From_SUBSET}(${SUBVo_Name}s);\n' +
    '        }\n' +
    '    }\n' +
    '}';

/*
//MoreTOMore
private void add${VO_addPropertys}(List<${Vo_Class}> ${Vo_Name}s){
    if( ${Vo_Name}s.size()>0 ){
        // 提取Vos的中和其它实体类有关联的属性，方便批量查询
        Set<String> ${Entity_Property}s = ${Vo_Name}s.stream().map(${Vo_Class}::${Entity_PropertyGET}).collect(toSet());
        //查询关联表
        LambdaQueryWrapper<${REL_Class}> relQW = Wrappers.lambdaQuery(${REL_Class}.class)
                .in(${REL_Class}::${REL_Entity_PropertyGET}, ${Entity_Property}s);
        List<${REL_Class}> ${REL_Name} = ${REL_Mapper}.selectList(relQW);
        // 提取 关系表 中关联子表的 ${REL_SUB_Property} 字段，方便批量查询
        Set<String> ${REL_SUB_Property}s = ${REL_Name}.stream().map(${REL_Class}::${REL_SUB_PropertyGET}).collect(toSet());
        if (${REL_SUB_Property}s.size() > 0) {
            //使用提取的 ${REL_SUB_Property}s 字段值 查询子表
            List<${SUB_Class}> ${SUB_Name}s = ${SUB_Mapper}.selectList(Wrappers.lambdaQuery(${SUB_Class}.class)
                    .in(${SUB_Class}::${SUB_PropertyGET}, ${REL_SUB_Property}s));
            //转化为 子表Vo2
            List<${SUBVo_Class}> ${SUBVo_Name}s = BeanUtil.copyToList(${SUB_Name}s, ${SUBVo_Class}.class);
            // 从其它表查询信息再封装到子表Vo2

            //重点:  key=>按照关联表<${REL_Class}>中的 bomUID分组  value=>关联表<${REL_Class}>中的 materialUID
            Map<String, List<String>> map = ${REL_Name}.stream().collect(
                    groupingBy(${REL_Class}::${REL_Entity_PropertyGET}, mapping(${REL_Class}::${REL_SUB_PropertyGET}, toList())));

            for (${Vo_Class} ${Vo_Name} : ${Vo_Name}s) {
                // 按照 map.get(主表==关联表中的主表属性值) 中的map.value中收集(子表==关联表) 在子表Vo2中获取
                List<${SUBVo_Class}> ${SUBVo_Name}sGroup = ListUtils.select(
                        ${SUBVo_Name}s, e -> emptyIfNull(map.get(${Vo_Name}.${Entity_PropertyGET}())).contains(e.${SUB_PropertyGET}()));
                // 填充
                ${Vo_Name}.${VoProperty_From_SUBSET}(${SUBVo_Name}sGroup);
            }
        }
    }
}
 */
const Vos_AddProperty = '//MoreTOMore\n' +
    'private void add${VO_addPropertys}(List<${Vo_Class}> ${Vo_Name}s){\n' +
    '    if( ${Vo_Name}s.size()>0 ){\n' +
    '        // 提取Vos的中和其它实体类有关联的属性，方便批量查询\n' +
    '        Set<String> ${Entity_Property}s = ${Vo_Name}s.stream().map(${Vo_Class}::${Entity_PropertyGET}).collect(toSet());\n' +
    '        //查询关联表\n' +
    '        LambdaQueryWrapper<${REL_Class}> relQW = Wrappers.lambdaQuery(${REL_Class}.class)\n' +
    '                .in(${REL_Class}::${REL_Entity_PropertyGET}, ${Entity_Property}s);\n' +
    '        List<${REL_Class}> ${REL_Name} = ${REL_Mapper}.selectList(relQW);\n' +
    '        // 提取 关系表 中关联子表的 ${REL_SUB_Property} 字段，方便批量查询\n' +
    '        Set<String> ${REL_SUB_Property}s = ${REL_Name}.stream().map(${REL_Class}::${REL_SUB_PropertyGET}).collect(toSet());\n' +
    '        if (${REL_SUB_Property}s.size() > 0) {\n' +
    '            //使用提取的 ${REL_SUB_Property}s 字段值 查询子表\n' +
    '            List<${SUB_Class}> ${SUB_Name}s = ${SUB_Mapper}.selectList(Wrappers.lambdaQuery(${SUB_Class}.class)\n' +
    '                    .in(${SUB_Class}::${SUB_PropertyGET}, ${REL_SUB_Property}s));\n' +
    '            //转化为 子表Vo2\n' +
    '            List<${SUBVo_Class}> ${SUBVo_Name}s = BeanUtil.copyToList(${SUB_Name}s, ${SUBVo_Class}.class);\n' +
    '            // 从其它表查询信息再封装到子表Vo2\n' +
    '            \n' +
    '            //重点:  key=>按照关联表<${REL_Class}>中的 bomUID分组  value=>关联表<${REL_Class}>中的 materialUID\n' +
    '            Map<String, List<String>> map = ${REL_Name}.stream().collect(\n' +
    '                    groupingBy(${REL_Class}::${REL_Entity_PropertyGET}, mapping(${REL_Class}::${REL_SUB_PropertyGET}, toList())));\n' +
    '\n' +
    '            for (${Vo_Class} ${Vo_Name} : ${Vo_Name}s) {\n' +
    '                // 按照 map.get(主表==关联表中的主表属性值) 中的map.value中收集(子表==关联表) 在子表Vo2中获取\n' +
    '                List<${SUBVo_Class}> ${SUBVo_Name}sGroup = ListUtils.select(\n' +
    '                        ${SUBVo_Name}s, e -> emptyIfNull(map.get(${Vo_Name}.${Entity_PropertyGET}())).contains(e.${SUB_PropertyGET}()));\n' +
    '                // 填充\n' +
    '                ${Vo_Name}.${VoProperty_From_SUBSET}(${SUBVo_Name}sGroup);\n' +
    '            }\n' +
    '        }\n' +
    '    }\n' +
    '}';