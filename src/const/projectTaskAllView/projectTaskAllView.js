import { getEndDate } from '../../api/projectProgress/projectTaskMaintain'

export default {
  height: 'calc(70vh)',
  tip: false,
  tree: true,
  border: true,
  index: false,
  selection: true,
  rowKey: 'id',
  rowParentKey: 'parentId',
  // defaultExpandAll:true,
  searchBtnText: '查询',
  searchBtnIcon: 'el-icon-search',
  emptyBtnText: '重置',
  emptyBtnIcon: 'el-icon-refresh-left',
  searchSize: 'mini',
  searchShow: true,
  searchMenuSpan: 10,
  addBtn: true,
  delBtn:false,
  addTitle: '新增任务',
  editTitle: '编辑任务',
  cellBtn: false,
  menuWidth: 300,
  column: [
    {
      label: '任务名称',
      prop: 'taskName',
      labelWidth: 120,
      width: 150,
      searchPlaceholder: '请输入任务名称',
      search: true,
      order: 15,
      fixed: true,
      overHidden: true,
      rules: [{
        required: true,
        message: '任务名称不能为空',
        trigger: 'blur'
      }]
    },
    {
      label: '任务类型',
      prop: 'taskType',
      type: 'select',
      dicUrl: '/api/blade-system/dict/dictionary?code=task_type',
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
        message: '任务类型不能为空',
        trigger: '[change, blur]'
      }]
    },
    {
      label: '状态',
      prop: 'status',
      type: 'select',
      addDisabled: true,
      dicUrl: '/api/blade-system/dict/dictionary?code=project_task_state',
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
    },
    {
      label: '优先级',
      prop: 'priorityLevel',
      type: 'select',
      dicUrl: '/api/blade-system/dict/dictionary?code=project_task_priority',
      props: {
        label: 'dictValue',
        value: 'dictKey'
      },
      dataType: 'number',
      labelWidth: 120,
      width: 80,
      order: 14,
      rules: [{
        required: true,
        message: '优先级不能为空',
        trigger: 'blur'
      }]
    },
    {
      label: '父节点任务名称',
      prop: 'parentTaskName',
      placeholder: '无',
      labelWidth: 120,
      order: 13,
      hide: true,
      formslot: true,
      disabled: true,
      fixed: true,
      overHidden: true
    },
    {
      label: '负责人',
      prop: 'ownerId',
      labelWidth: 120,
      width: 130,
      order: 12,
      search: true,
      type: 'select',
      cell: true,
      filterable: true,
      dicUrl: '/api/blade-user/pageNewEntity',
      dicFormatter: (res) => {
        return res.data.records
      },
      props: {
        label: 'realName',
        value: 'id'
      }
    },
    {
      label: '计划工数',
      prop: 'planDays',
      labelWidth: 120,
      order: 11,
      cell: true,
      blur: ({ value, column }) => {
        console.log(this.$refs.crud.getPropRef('planDays'))
        getEndDate().then(res => {

        })
      },
      rules: [{
        required: true,
        message: '计划工数不能为空',
        trigger: 'blur'
      }]
    },
    {
      label: '前置任务',
      prop: 'preTaskId',
      type: 'tree',
      props: {
        label: 'taskName',
        value: 'taskNo'
      },
      dicUrl: '/api/projectTask/projectTask/getTask',
      cell: true,
      labelWidth: 120,
      width: 130,
      order: 10
    },
    {
      label: '计划开始时间',
      prop: 'planBeginTime',
      type: 'datetime',
      cell: true,
      dataType: 'string',
      format: 'yyyy-MM-dd',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      overHidden: true,
      labelWidth: 120,
      width: 150,
      order: 9,
      blur: ({ value, column }) => {
        console.log('值改变', value, column)
      }
    },
    {
      label: '计划完成时间',
      prop: 'planEndTime',
      type: 'datetime',
      format: 'yyyy-MM-dd HH:mm:ss',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      // formatter: (val, value, label) => {
      //   return val.planEndTime.substring(0, 11)
      // },
      overHidden: true,
      disabled: true,
      labelWidth: 120,
      width: 150,
      order: 8
    },
    {
      label: '实际工数',
      prop: 'actualDays',
      labelWidth: 120,
      order: 7,
      formslot: true,
      disabled: true
    },
    {
      label: '实际开始时间',
      prop: 'actualBeginTime',
      type: 'datetime',
      format: 'yyyy-MM-dd HH:mm:ss',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      overHidden: true,
      disabled: true,
      hide: true,
      labelWidth: 120,
      width: 150,
      order: 6
    },
    {
      label: '实际结束时间',
      prop: 'actualEndTime',
      type: 'datetime',
      format: 'yyyy-MM-dd HH:mm:ss',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      overHidden: true,
      disabled: true,
      hide: true,
      labelWidth: 120,
      width: 150,
      order: 5

    },
    {
      label: '关联需求',
      prop: 'demandId',
      labelWidth: 120,
      order: 4,
      hide: true,
      type: 'select',
      filterable: true,
      dicUrl: '/api/blade-projectDemand/projectDemand/page',
      dicFormatter: (res) => {
        return res.data.records
      },
      props: {
        label: 'demandName',
        value: 'id'
      }
    },
    {
      label: '关联里程碑',
      prop: 'milepostName',
      labelWidth: 120,
      order: 3,
      hide: true,
      type: 'select',
      filterable: true,
      // dicUrl: '/api/blade-user/pageNewEntity',
      dicFormatter: (res) => {
        return res.data.records
      },
      props: {
        label: 'realName',
        value: 'id'
      }
    },
    {
      label: '内容描述',
      prop: 'remark',
      labelWidth: 120,
      order: 1,
      hide: true,
      maxlength: 50,
      span: 24,
      showWordLimit: true
    },
    {
      label:"驳回",
      prop:"rejectCount",
      type:"input"
    }
  ]
}
