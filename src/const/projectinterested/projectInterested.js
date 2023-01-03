export default {
  height:'auto',
  calcHeight: 30,
  tip: false,
  indexLabel:'序号',
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  index: true,
  viewBtn: false,
  selection: true,
  dialogClickModal: false,
  column: [
    {
      label: "ID",
      prop: "id",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "项目ID",
      prop: "projectId",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
<<<<<<< HEAD
      labelWidth:100,
=======
      labelWidth: 120,
>>>>>>> f73975825724b9ac516c5d1199208ae03224ca7d
      label: "相关方名称",
      prop: "interestedName",
      type: "input",
      search:true,
      searchLabel:'',
      searchLabelWidth:4,
      searchPlaceholder:'请选择相关方名称',
      rules: [{
        required: true,
        message: '相关方名称不能为空',
        trigger: 'change'
      }],
    },
    {
<<<<<<< HEAD
      labelWidth:100,
=======
      labelWidth: 120,
>>>>>>> f73975825724b9ac516c5d1199208ae03224ca7d
      label: "相关方类型",
      prop: "interestedType",
      type: "select",
      search:true,
      searchLabel:'',
      searchLabelWidth:4,
      searchPlaceholder:'请选择相关方类型',
      dicUrl: '/api/blade-system/dict/dictionary?code=interested_type',
      props: {
        label: 'dictValue',
        value: 'dictKey'
      },
      dataType: 'number',
      rules: [{
        required: true,
        message: '相关方类型不能为空',
        trigger: 'change'
      }],
    },
   
    {
<<<<<<< HEAD
      labelWidth:100,
=======
      labelWidth: 120,
>>>>>>> f73975825724b9ac516c5d1199208ae03224ca7d
      label: "对项目影响",
      prop: "projectImpact",
      type:'textarea',
      span:24,
      minRows:3,
      maxRows:5,
      rules: [{
        required: true,
        message: '对项目影响不能为空',
        trigger: 'change'
      }],
    },
    {
      labelWidth: 120,
      label:'重要程度',
      labelWidth:100,
      prop:'interestedDegree',
      type:'select',
      dicUrl: '/api/blade-system/dict/dictionary?code=interested_degree',
      props: {
        label: 'dictValue',
        value: 'dictKey'
      },
      dataType: 'number',
    },
    {
      labelWidth: 120,
      label: "角色说明",
      labelWidth:100,
      prop: "roleDescription",
      type: "input",
    },
    {
      labelWidth: 120,
      label: "联系人",
      labelWidth:100,
      prop: "contactPerson",
      type: "input",
    },
    {
      labelWidth: 120,
      label: "联系方式",
      labelWidth:100,
      prop: "contactPhone",
      type: "input",
    },
   
    {
      label: "租户ID",
      prop: "tenantId",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "创建人",
      prop: "createUser",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "创建部门",
      prop: "createDept",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "创建时间",
      prop: "createTime",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "修改人",
      prop: "updateUser",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "修改时间",
      prop: "updateTime",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "状态",
      prop: "status",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "是否已删除",
      prop: "isDeleted",
      type: "input",
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
  ]
}