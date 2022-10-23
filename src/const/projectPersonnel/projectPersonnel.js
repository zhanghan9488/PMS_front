export default {
  height: 'auto',
  calcHeight: 80,
  tip: false,
  border: true,
  selection: true,
  dialogClickModal: false,
  addBtn: false,
  editBtn: false,
  defaultSort: {
    prop: 'deptName,affiliatingArea',
    order: 'descending'
  },
  column: [
    {
      label: '部门',
      prop: 'deptName',
      addDisplay: false,
      editDisplay: false,
      span: 24,
      sortable: true
    },
    {
      label: '头像',
      prop: 'avatar',
      addDisplay: false,
      editDisplay: false,
      span: 24,
      type: 'upload',
      listType: 'picture-img'
    },
    {
      label: '姓名',
      prop: 'name',
      addDisplay: false,
      editDisplay: false,
      span: 24
    },
    {
      label: '角色权限',
      prop: 'roleName',
      addDisplay: false,
      editDisplay: false,
      span: 24
    },
    {
      label: '所属地',
      prop: 'affiliatingArea',
      addDisplay: false,
      editDisplay: false,
      span: 24,
      sortable: true
    },
    {
      label: '手机',
      prop: 'phone',
      addDisplay: false,
      editDisplay: false,
      span: 24
    },
    {
      label: '本月完成工作项',
      prop: 'tenantId',
      type: 'tree',
      addDisplay: false,
      editDisplay: false,
      span: 24
    },
    {
      label: '状态',
      prop: 'status',
      addDisplay: false,
      editDisplay: false,
      span: 24
    }
  ]
}
