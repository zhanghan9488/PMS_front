import { Radio } from "element-ui"

export default {
  
  height: 'auto',
  calcHeight: 30,
  tip: false,
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  indexLabel: "序号",
  index: true,
  viewBtn: false,
  selection: true,
  dialogClickModal: false,
  span: 8,
  gutter:30,
  delBtn:false,
  editBtn:false,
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
      label: "项目编号",
      prop: "projectNo",
      type: "input",
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      labelPosition:"top",
      label: "项目名称",
      prop: "projectName",
      type: "input",
      search: true,
    },
    {
      labelPosition:"top",
      label: "项目简称",
      prop: "projectShortName",
      type: "input",
    },
    {
      labelPosition:"top",
      label: "项目状态",
      prop: "projectState",
      type: "select",
    
      solt:true,
      dicData:[{
        label:'未开始',
        value:0
      },{
        label:'进行中',
        value:1
      },{
        label:'进度延迟',
        value:2
      },{
        label:'延迟完成',
        value:3
      },{
        label:'完成',
        value:4
      }]
     },
    
   
    {
      labelPosition:"top",
      label: "项目经理",
      prop: "projectManager",
      type: "input",
    },
    {
      labelPosition:"top",
      label: "客户名称",
      prop: "customer",
      type: "input",
     
    },
    {
      labelPosition:"top",
      label: "计划开始日期",
      prop: "planStart",
      type: "date",
      format:'yyyy-MM-dd HH:mm:ss',
      valueFormat:'yyyy-MM-dd HH:mm:ss',
    },
    {
      labelPosition:"top",
      label: "计划结束日期",
      prop: "planEnd",
      type: "date",
      format:'yyyy-MM-dd HH:mm:ss',
      valueFormat:'yyyy-MM-dd HH:mm:ss',
    },
    {
      labelPosition:"top",
      label: "备注",
      prop: "remark",
      type: "input",
      hide:true,
      span:16,
    },
    {
      labelPosition:"top",
      label: "项目介绍",
      prop: "projectIntroduce",
      type: "textarea",
      overHidden:true,
      span:24,
    },

    // {
    //   label: '开发语言',
    //   prop: 'developLanguage',
    //   type: 'select',
    //   multiple:true,
    //   allowCreate:true,
    //   filterable:true,
    //   props:{
    //         value:"label"
    //       }
    // },
   
    {
      labelPosition:"top",
      label:'开发语言',
      prop:'developLanguage',
      type:'checkbox',
      span:16,
      dicData:[{
        label:'C/C++',
        // value:'0'
      },{
        label:'Java',
        // value:1
      },{
        label:'PHP',
        // value:2
      },{
        label:'Python',
        // value:3
      },{
        label:'Go',
        // value:4
      },{
        label:'Node.js',
        // value:5
      }],
      props:{
        value:"label"
      }
    },
    // {
    //   label:"其他",
    //   prop:'developLanguage',
    //   type:"input",
    //   span:8,
    //   hide:true,
    // },
    {
      label: "上传附件",
      prop: "report",
      type: 'upload',
      hide:true,
      span: 24,
      loadText: '附件上传中，请稍等',
      // listType: 'picture-card',
      tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
      propsHttp: {
        res: 'data',
        // home: url,
        url: 'link',
        name: "originalName"
      },
      action: "/api/blade-resource/oss/endpoint/put-file-attach",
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
