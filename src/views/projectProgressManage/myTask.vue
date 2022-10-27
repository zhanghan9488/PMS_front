<template>
    <basic-container>
      <avue-crud
        ref="crud"
        v-model="form"
        :option="option"
        :data="data"
        :table-loading="loading"
        :page.sync="page"
        @search-change="searchChange"
        @search-reset="searchReset"
        @current-change="currentChange"
        @size-change="sizeChange"
        @refresh-change="refreshChange"
        @on-load="onLoad"
      >
      </avue-crud>
    </basic-container>
</template>

<script>
  import { getTreeList } from "../../api/projectProgress/myTask";
  import { mapGetters } from 'vuex'

  export default {
        name: "myTask",
      data() {
          return {
            msg: '我的任务',
            loading: false,
            search: {},
            form: {},
            formOption: {
              submitBtn: false,
              emptyBtn: false,
              column: [{
                prop: 'actualDays',
                type: 'datetime'
              }]
            },
            page: {
              pageSize: 10,
              currentPage: 1
            },
            query: {
              projectId: this.$store.getters.projectId
            },
            data: [],
            option: {
              height: 'calc(70vh)',
              tip: false,
              tree: true,
              border: true,
              index: false,
              selection: true,
              rowKey: 'id',
              rowParentKey: 'parentId',
              defaultExpandAll:true,
              searchBtnText: '查询',
              searchBtnIcon: 'el-icon-search',
              emptyBtnText: '重置',
              emptyBtnIcon: 'el-icon-refresh-left',
              searchSize: 'mini',
              searchShow: true,
              searchMenuSpan: 10,
              addBtn: false,
              editBtn: false,
              delBtn: false,
              cellBtn: false,
              menuWidth: 300,
              column: [
                {
                  label: '编号',
                  prop: 'taskNo',
                  sortable: true,
                  addDisplay: false,
                  display: false,
                  fixed: true,
                  width: 80
                },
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
                  width: 70,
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
                  width: 60,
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
                  width: 60,
                  order: 14,
                  rules: [{
                    required: true,
                    message: '优先级不能为空',
                    trigger: 'blur'
                  }]
                },
                {
                  label: '父节点任务名称',
                  prop: 'parentTaskId',
                  type: 'tree',
                  props: {
                    label: 'taskName',
                    value: 'taskNo'
                  },
                  dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
                  labelWidth: 120,
                  order: 13,
                  hide: true,
                  formslot: true,
                  fixed: true,
                  overHidden: true

                },
                // {
                //   label: '负责人',
                //   prop: 'ownerId',
                //   labelWidth: 120,
                //   width: 110,
                //   order: 12,
                //   search: true,
                //   type: 'select',
                //   cell: true,
                //   filterable: true,
                //   dicUrl: '/api/blade-projectMember/projectMember/allMemberList?projectId=' + this.$store.getters.projectId,
                //   dicFormatter: (res) => {
                //     return res.data
                //   },
                //   props: {
                //     label: 'realName',
                //     value: 'userId'
                //   }
                // },
                {
                  label: '计划工数',
                  prop: 'planDays',
                  labelWidth: 120,
                  order: 11,
                  cell: true,
                  blur: ({ value, column }) => {
                    if (this.form.planBeginTime !== '' &&
                      this.form.planBeginTime !== null &&
                      this.form.planDays !== '' &&
                      this.form.planDays !== null) {
                      getEndDate(this.form.planBeginTime, this.form.planDays).then(res => {
                        this.form.planEndTime = res.data.data
                      })
                    }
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
                    label: 'taskNo',
                    value: 'taskNo',
                    desc: 'taskName'
                  },
                  dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
                  nodeClick:(data, node, nodeComp)=> {
                    if(this.form.taskNo ===  node.data.taskNo) {
                      this.$message({
                        type: 'warning',
                        message: '不能选择自己作为前置任务!'
                      })
                      data.preTaskId = undefined
                      this.form.preTaskId = undefined
                    }
                  },
                  // change: ({value,column}) => {
                  //   if(this.form.taskNo ===  value) {
                  //     this.$message({
                  //       type: 'warning',
                  //       message: '不能选择自己作为前置任务!'
                  //     })
                  //     this.form.preTaskId = undefined
                  //   }
                  // },
                  cell: true,
                  labelWidth: 120,
                  width: 130,
                  order: 10
                },
                {
                  label: '计划开始时间',
                  prop: 'planBeginTime',
                  type: 'datetime',
                  dataType: 'string',
                  format: 'yyyy-MM-dd',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true,
                  labelWidth: 120,
                  width: 150,
                  order: 9,
                },
                {
                  label: '计划完成时间',
                  prop: 'planEndTime',
                  type: 'datetime',
                  format: 'yyyy-MM-dd',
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
                  label: '顺序号',
                  prop: 'sortIndex',
                  labelWidth: 120,
                  order: 7,
                  formslot: true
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
                  order: 6,
                  cell: true,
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
                  order: 5,
                  cell: true,

                },
                {
                  label: '实际进度率',
                  prop: 'actualEndTime',
                  type: 'datetime',
                  format: 'yyyy-MM-dd HH:mm:ss',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true,
                  disabled: true,
                  hide: true,
                  labelWidth: 120,
                  width: 150,
                  order: 5,
                  cell: true,

                },
                {
                  label: '关联需求',
                  prop: 'demandId',
                  labelWidth: 120,
                  order: 4,
                  hide: true,
                  type: 'select',
                  filterable: true,
                  dicUrl: '/api/blade-projectDemand/projectDemand/page?projectId=' + this.$store.getters.projectId,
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
                  dicUrl: '/api/blade-projectMilepost/projectMilepost/list?projectId=' + this.$store.getters.projectId,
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
                  // type:'textarea',
                  labelWidth: 120,
                  order: 1,
                  hide: true,
                  maxlength: 200,
                  minRows:3,
                  span: 24,
                  showWordLimit: true,
                  formslot: true
                }
              ]
            },
          }
      },
    computed: {
      ...mapGetters(['projectId'])
    },
    watch: {
      projectId(val) {
        this.query.projectId = val
        this.onLoad(this.page, this.query)
      }
    },
      methods:{
        searchReset() {
          this.query = {
            projectId: this.projectId
          }
          this.onLoad(this.page)
        },
        searchChange(params, done) {
          this.query = params
          this.query.projectId = this.projectId
          this.page.currentPage = 1
          this.onLoad(this.page, params)
          done()
        },
        currentChange(currentPage) {
          this.page.currentPage = currentPage
        },
        sizeChange(pageSize) {
          this.page.pageSize = pageSize
        },
        refreshChange() {
          this.onLoad(this.page, this.query)
        },
        onLoad(page, params = {}) {
          this.loading = true
          getTreeList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data
            // this.page.total = data.total
            this.data = data
            this.loading = false
          })
        },
      }
    }
</script>

<style scoped>

</style>
