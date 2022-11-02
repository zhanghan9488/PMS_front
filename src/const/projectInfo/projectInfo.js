export default {
  dialogWidth: '80%',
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
  emptyBtnText: '重置',
  emptyBtnIcon: 'el-icon-refresh-left',
  span: 8,
  gutter:30,
  menuWidth: 160,
  delBtn:true,
  editBtn:true,
  labelPosition:"top",
  overHidden: true,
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
      minWidth: 140,
      overHidden: true,
    },
    {
      label: "项目名称",
      prop: "projectName",
      type: "input",
      search: true,
      minWidth: 150,
      maxlength: 50,
      overHidden: true,
      order: 12,
      span: 12,
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'项目名称',
      rules: [{
        required: true,
        message: "请输入项目名称",
        trigger: "blur"
      }],
      slot: true,
    },
    {
      label: "项目简称",
      prop: "projectShortName",
      type: "input",
      minWidth: 120,
      maxlength: 50,
      order: 11,
      span: 12,
      rules: [{
        required: true,
        message: "请输入项目简称",
        trigger: "blur"
      }],
    },


    {
      label: "是否星标",
      prop: "starTarget",
      // type: "select",
      type: 'radio',
      solt:true,
      minWidth: 70,
      span: 12,
      value: 1,
      dicData:[{
        label:'是',
        value: 0
      },{
        label:'否',
        value: 1
      }],
      dataType: "number",
      order: 6,
      formatter:(val,value,label)=>{
        return value == 0 ?'是':'否'
      }
    },
    {
      label: "客户名称",
      prop: "customer",
      type: "input",
      minWidth: 180,
      maxlength: 50,
      order: 9,
      span: 12,
    },
    {
      label: "项目经理",
      prop: "projectManager",
      type: "select",
      minWidth: 100,
      order: 10,
      span: 12,
      dicUrl: "/api/blade-projectInfo/projectInfo/roleUserId",
      dicMethod: 'get',
      props: {
        label: "realName",
        value: "id"
      },
      // dataType: "number",
      rules: [{
        required: true,
        message: "请选择项目经理",
        trigger: "change"
      }],
    },

    {
      label: "计划开始日期",
      prop: "planStart",
      type: "date",
      format:'yyyy-MM-dd',
      valueFormat:'yyyy-MM-dd',
      minWidth: 100,
      order: 8,
      span: 12,
      rules: [{
        required: true,
        message: "请选择计划开始日期",
        trigger: "change"
      }],
    },
    {

      label: "计划结束日期",
      prop: "planEnd",
      type: "date",
      format:'yyyy-MM-dd',
      valueFormat:'yyyy-MM-dd',
      minWidth: 100,
      order: 7,
      span: 12,
      rules: [{
        required: true,
        message: "请选择计划结束日期",
        trigger: "change"
      }],
    },
    {
      label: "项目状态",
      prop: "projectState",
      type: "select",
      // solt:true,
      minWidth: 100,
      span: 12,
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
      }],
      order: 6,
    },
    {

      label: "备注",
      prop: "remark",
      type: "textarea",
      minRows: 5,
      maxlength:200,
      showWordLimit:true,
      hide:true,
      span:24,
      order: 5,
      row: true,
    },
    {

      label: "项目介绍",
      prop: "projectIntroduce",
      // type: "textarea",
      minRows: 5,
      // maxlength:500,
      overHidden:true,
      hide: true,
      span:24,
      order: 4,
      row: true,
      formslot: true,//自定义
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
      label:'开发语言',
      prop:'developLanguage',
      // type:'select',
      type:'checkbox',
      span:24,
      hide: true,

      // multiple: true,
      // allowCreate:true,
      // filterable:true,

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
      },
      order: 3,
      row: true,
      clearable: false,
    },
    {
      label:"其他语言",
      prop:'elseDevelopLanguage',
      type:"input",
      span:24,
      maxlength: 50,
      hide:true,
      order: 2,
      placeholder:'请输入其他语言，用","隔开',
    },
    {
      label: "上传附件",
      prop: "fileList",
      type: 'upload',
      limit: 1,
      fileSize: 20000,
      accept:'.rar,.zip,.doc,.docx,.pdf',
      loadText: '附件上传中，请稍等',
      // listType: 'picture-card',
      tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
      propsHttp: {
        res: 'data',
        url: 'link',
        name: 'originalName',
      },
      action: "/api/blade-resource/oss/endpoint/put-file-attach",
      hide:true,
      span: 24,
      order: 1,
      row: true,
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
