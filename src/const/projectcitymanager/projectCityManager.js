export default {
  addBtn:false,
  height:'auto',
  calcHeight: 30,
  tip: false,
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  index: false,
  viewBtn: false,
  delBtn:false,
  editBtn:false,
  selection: true,
  dialogClickModal: false,
  column: [
    {
      label: "主键ID",
      prop: "id",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "地市键值",
      prop: "cityKey",
      type: "input",
      hide:true
    },
    {
      label: "地市名称",
      prop: "cityValue",
      type: "input",
    },
    {
      label: "项目经理",
      prop: "managerName",
      type: "input",
      search: true,
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'请输入姓名',
    },
    {
      label:"联系方式",
      prop:"phone",
      type:"input",
     search: true,
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'请输入手机号',
    },
    {
      label: "项目经理ID",
      prop: "managerId",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "备注",
      prop: "remark",
      type: "input",
      
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "租户ID",
      prop: "tenantId",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "创建人",
      prop: "createUser",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "创建部门",
      prop: "createDept",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "创建时间",
      prop: "createTime",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "修改人",
      prop: "updateUser",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "修改时间",
      prop: "updateTime",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "状态",
      prop: "status",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
    {
      label: "是否删除",
      prop: "isDeleted",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide:true
    },
  ]
}
