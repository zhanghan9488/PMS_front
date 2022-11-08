export default {
  height: 'auto',
  calcHeight: 30,
  tip: false,
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  index: true,
  indexLabel: "序号",
  viewBtn: false,
  editBtn: false,
  delBtn: false,
  selection: true,
  dialogClickModal: false,
  searchLabelWidth: 90,

  column: [
    {
      label: "ID",
      prop: "id",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "项目id",
      prop: "projectId",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,

    },
    {
      labelWidth: 120,
      label: "里程碑名称",
      prop: "milepostName",
      type: "input",
      search: true,
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'里程碑名称',
    },
    {
      labelWidth: 120,
      label: "里程碑状态",
      prop: "milepostState",
      type: "select",
      slot: true,
      dicData: [
        {
          label: "未开始",
          value: 0
        }, {
          label: "进行中",
          value: 1
        }, {
          label: "进度延迟",
          value: 2
        }, {
          label: "延迟完成",
          value: 3
        }, {
          label: "完成",
          value: 4
        },
      ]
    },

    //   {
    //     labelWidth:100,
    //     label: "时间日期范围",
    //     type: 'datetimerange',
    //     prop:'datetimerange',
    //     span:24,
    //     // defaultTime:['12:00:00', '08:00:00'],
    //     format:'yyyy-MM-dd ',
    //     valueFormat:'yyyy-MM-dd ',
    //     startPlaceholder: '时间日期开始范围自定义',
    //     endPlaceholder: '时间日期结束范围自定义',
    // },
    {
      
      labelWidth: 120,
      label: "计划开始日期",
      prop: "planStart",
      type: "date",
      format: 'yyyy-MM-dd',
      valueFormat: 'yyyy-MM-dd',
      rules: [{
        required: true,
        message: "请选择计划开始日期",
        trigger: "change"
      }],
    },
    {
      labelWidth: 120,
      label: "计划结束日期",
      prop: "planEnd",
      type: "date",
      format: 'yyyy-MM-dd',
      valueFormat: 'yyyy-MM-dd',
      rules: [{
        required: true,
        message: "请选择计划结束日期",
        trigger: "change"
      }],
    },
    {
      labelWidth: 120,
      label: "里程碑描述",
      prop: "milepostDesc",
      type: "textarea",
      span: 24,

    },
    {
      label: "租户ID",
      prop: "tenantId",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "创建人",
      prop: "createUser",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "创建部门",
      prop: "createDept",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "创建时间",
      prop: "createTime",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "修改人",
      prop: "updateUser",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "修改时间",
      prop: "updateTime",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "状态",
      prop: "status",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "是否已删除",
      prop: "isDeleted",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
  ]
}
