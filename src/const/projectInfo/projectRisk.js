export default {
  height:'auto',
  calcHeight: 30,
  tip: false,
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  index: true,
  viewBtn: true,
  selection: true,
  dialogClickModal: false,
  column: [
    // {
    //   label: "ID",
    //   prop: "id",
    //   type: "input",
    // },
    // {
    //   label: "项目id",
    //   prop: "projectId",
    //   type: "input",
    // },
    {
      label: "风险类型",
      prop: "riskType",
      type: "select",
      search: true,
      searchPlaceholder:'请选择风险类型',
      dicUrl:"/api/blade-system/dict/dictionary?code=risk_type",
      props:{
        label: 'dictValue',
        value: 'dictKey'
      }
    },
    {
      label: "风险等级",
      prop: "riskLevel",
      type: "select",
      search: true,
      searchPlaceholder:'请选择风险等级',
      dicUrl:"/api/blade-system/dict/dictionary?code=risk_level",
      props:{
        label: 'dictValue',
        value: 'dictKey'
      }
    },
    {
      label: "风险点",
      prop: "riskPoint",
      type: "input",
      search: true,
    },
    {
      label: "风险后果",
      prop: "riskResult",
      type: "input",
    },
    {
      label: "风险预案",
      prop: "riskPlan",
      type: "input",
    },
    // {
    //   label: "租户ID",
    //   prop: "tenantId",
    //   type: "input",
    // },
    {
      label: "创建人",
      prop: "createUser",
      type: "input",
    },
    // {
    //   label: "创建部门",
    //   prop: "createDept",
    //   type: "input",
    // },
    {
      label: "创建时间",
      prop: "createTime",
      type: "input",
    },
    // {
    //   label: "修改人",
    //   prop: "updateUser",
    //   type: "input",
    // },
    // {
    //   label: "修改时间",
    //   prop: "updateTime",
    //   type: "input",
    // },
    // {
    //   label: "状态",
    //   prop: "status",
    //   type: "input",
    // },
    // {
    //   label: "是否已删除",
    //   prop: "isDeleted",
    //   type: "input",
    // },
  ]
}
