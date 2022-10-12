export default {
  height:'auto',
  calcHeight: 30,
  tip: false,
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  index: true,
  indexLabel:'序号',
  viewBtn: true,
  selection: true,
  dialogClickModal: false,
  emptyBtnText: '重置',
  emptyBtnIcon: 'el-icon-refresh-left',
  labelWidth: 100,
  // searchLabelPosition:'top',
  span: 8,
  column: [
    {
      label: "主键",
      prop: "id",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
      hide: true,
    },
    {
      label: "所在部门",
      prop: "category",
      type: "select",
      dicUrl: "/api/blade-system/dict-biz/dictionary",
      dicQuery: {code:'meterial_type'},
      props: {
        label: "dictValue",
        value: "dictKey"
      },
      dataType: "number",
      rules: [{
        required: true,
        message: "请选择",
        trigger: "blur"
      }],
    },
    {
      label: "人员姓名",
      prop: "name",
      type: "input",
      search: true,
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'人员姓名',
      width: 120,
    },
    {
      label: "联系电话",
      prop: "mobile",
      type: "input",
    },
    {
      label: "人员状态",
      prop: "checkResult",
      type: "select",
      dicUrl: "",
      dataType: "number",
      props: {
        label: "dictValue",
        value: "dictKey"
      },
    },
    {
      label: "最新项目名称",
      prop: "transportVehicleNum",
      type: "input",
      search: true,
      // searchLabelWidth:120,
      searchOrder:2,
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'项目名称',
      width: 180,
    },
    {
      label: "任务情况",
      prop: "transportVehicleNum",
      type: "select",
      dicUrl: "",
      dataType: "number",
      props: {
        label: "dictValue",
        value: "dictKey"
      },
      search: false,
    },
  ]
}
