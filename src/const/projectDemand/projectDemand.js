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
  column: [
    {
      label: "项目ID",
      prop: "projectId",
      type: "input",
      hide: true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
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
      label: "编号",
      prop: "demandNo",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label: "需求名称",
      prop: "demandName",
      type: "input",
      search: true,
      // html:true,
      // formatter:(val)=>{
      //   return '<b style="color:primary">'+val.name+'</b>'
      // }
    }, {
      label: "状态",
      prop: "status",
      type: "select",
      solt: true,
      dicData: [{
        label: '进行中',
        value: 0
      }, {
        label: '已完成',
        value: 1
      }]
    }, {
      label: "优先级",
      prop: "priorityLevel",
      type: "select",
      solt: true,
      dicData: [{
        label: '紧急',
        value: 3
      }, {
        label: '高',
        value: 2
      }, {
        label: '中',
        value: 1
      }, {
        label: '低',
        value: 0
      }],
    }, {
      label: "需求来源",
      prop: "demander",
      type: "input",
    }, {
      label: "验收标准",
      prop: "acceptanceCriteria",
      type: "input",
    }, {
      label: "开始时间",
      prop: "proposeDate",
      type: "date",
      format: "yyyy-MM-dd",
      valueFormat: 'yyyy-MM-dd',
    }, {
      label: "描述",
      prop: "demandDesc",
      type: "textarea",
      span: 24,
    },
  ]
}
