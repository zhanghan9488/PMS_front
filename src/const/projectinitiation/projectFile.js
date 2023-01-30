import { Input } from "element-ui";

export default {
  height:'auto',
  calcHeight: 30,
  tip: false,
  searchShow: true,
  searchMenuSpan: 6,
  border: true,
  index: true,
  viewBtn: false,
  editBtn:false,
  delBtn:false,
  selection: true,
  dialogClickModal: false,
  column: [
    {
      label:'主键ID',
      prop:'id',
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label:'文件ID',
      prop:'attachId',
      hide:true,
      addDisplay: false,
      editDisplay: false,
      viewDisplay: false,
    },
    {
      label:'文档类别',
      prop:'fileType',
      type: "select",
      order:1,
      searchLabel:'',
      searchLabelWidth:4,
      searchPlaceholder:'请选择文档类别',
      search:true,
      dicUrl:"/api/blade-system/dict/dictionary?code=file_type",
      props:{
        label: 'dictValue',
        value: 'dictKey'
      },
      rules: [{
        required: true,
        message: '文档类别不能为空',
        trigger: '[change, blur]'
      }]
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
      row: true,
      rules: [{
        required: true,
        message: '附件不能为空',
        trigger: '[change, blur]'
      }]
    },
    {
      label:'文档名称',
      prop:'fileName',
      order:2,
      search:true,
      searchLabel:'',
      searchLabelWidth:4,
      searchPlaceholder:'请选择文档名称',
      // type: input,
      addDisplay: false,

    },
    {
      label:'上传时间',
      prop:'createTime',
      // type: input,
      addDisplay: false,

    },
    {
      label:'上传人',
      prop:'createUserName',
      // type: input,
      addDisplay: false,

    },
  ]
}
