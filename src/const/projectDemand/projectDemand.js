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
      searchLabel:'',
      searchLabelWidth:5,
      searchPlaceholder:'需求名称',
      order: 2,
      rules: [{
        required: true,
        message: '需求名称不能为空',
        trigger: 'change'
      }],
    }, {
      label: "状态",
      prop: "status",
      type: "select",
      solt: true,
      dicUrl: '/api/blade-system/dict/dictionary?code=project_demand_state',
      props: {
        label: 'dictValue',
        value: 'dictKey'
      },
      dataType: 'number',
      labelWidth: 120,
      width: 80,
      order: 2,
      rules: [{
        required: true,
        message: '状态不能为空',
        trigger: '[change, blur]'
      }]
    }, {
      label: "优先级",
      prop: "priorityLevel",
      type: "select",
      order: 2,
      solt: true,
      dicUrl: '/api/blade-system/dict/dictionary?code=priority',
      props: {
        label: 'dictValue',
        value: 'dictKey'
      },
      dataType: 'number',
      labelWidth: 120,
      width: 80,
      order: 1,
      rules: [{
        required: true,
        message: '优先级不能为空',
        trigger: 'blur'
      }]
    },

    {
      label: "需求来源",
      prop: "demander",
      type: "input",
    },
    {
      label: "开始时间",
      prop: "proposeDate",
      type: "date",
      order: 2,
      format: "yyyy-MM-dd",
      valueFormat: 'yyyy-MM-dd',
    },

    {
      label: "验收标准",
      prop: "acceptanceCriteria",
      type: "textarea",
      minRows: 5,
      maxlength: 500,
      showWordLimit: true,
      overHidden: true,
      span: 24,
    },
    {
      label: '内容描述',
      prop: 'demandDesc',
      span: 24,
      component: 'AvueUeditor',
      params: {
        options: {
          action: '/api/blade-resource/oss/endpoint/put-file-attach',
          customConfig: {
            // 编辑器不自动被内容撑高
            autoHeightEnabled: true,
            // 初始容器高度
            initialFrameHeight: 240,
            elementPathEnabled: false,
            wordCount: false,
            enableAutoSave: false,
            // 初始容器宽度
            initialFrameWidth: '100%',
          },//wangEditor编辑的配置
          props: {
            res: 'data',
            url: 'link',
            name: 'originalName',
          },
        }
      },
      hide: true,
      minRows: 3,

    }
  ]
}

