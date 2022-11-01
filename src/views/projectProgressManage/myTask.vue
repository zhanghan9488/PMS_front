<template>
    <basic-container>
      <avue-tabs :option="tabOption" @change="handleTabChange"></avue-tabs>
      <span v-if="type.prop==='tab1'">
      <el-row>
        <el-col>
          <avue-crud
            ref="crud"
            v-model="form"
            :option="option"
            :data="data"
            :table-loading="loading"
            :page.sync="page"
            :permission="permissionList"
            @row-update="rowUpdate"
            @row-save="rowSave"
            @search-change="searchChange"
            @search-reset="searchReset"
            @current-change="currentChange"
            @size-change="sizeChange"
            @refresh-change="refreshChange"
            @on-load="onLoad"
          >
      </avue-crud>
        </el-col>
      </el-row>
    </span>
      <span v-else-if="type.prop==='tab2'">
        <avue-crud
        ref="crud"
        v-model="form"
        :option="option"
        :data="data"
        :table-loading="loading"
        :page.sync="page"
        @row-update="rowUpdate"
        @row-save="rowSave"
        @search-change="searchChange"
        @search-reset="searchReset"
        @current-change="currentChange"
        @size-change="sizeChange"
        @refresh-change="refreshChange"
        @on-load="onLoad"
      >
      </avue-crud>
      </span>
    </basic-container>
</template>

<script>
  import { getTreeList, update } from "@/api/projectProgress/myTask";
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
              taskState: 0, // 默认未完成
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
              defaultExpandAll:true,
              searchBtnText: '查询',
              searchBtnIcon: 'el-icon-search',
              emptyBtnText: '重置',
              emptyBtnIcon: 'el-icon-refresh-left',
              searchSize: 'mini',
              searchShow: true,
              searchMenuSpan: 10,
              addBtn: false,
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
                  disabled: true,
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
                  disabled: true,

                },
                {
                  label: '状态',
                  prop: 'taskState',
                  type: 'select',
                  addDisabled: true,
                  dicUrl: '/api/blade-system/dict/dictionary?code=project_task_state',
                  props: {
                    label: 'dictValue',
                    value: 'dictKey'
                  },
                  dataType: 'number',
                  labelWidth: 120,
                  width: 100,
                  order: 2,
                  disabled: true,
                  rules: [{
                    required: true,
                    message: '状态不能为空',
                    trigger: '[change, blur]'
                  }]
                },
                {
                  label: '优先级',
                  prop: 'priorityLevel',
                  dataType: 'number',
                  labelWidth: 120,
                  width: 60,
                  order: 13,
                  disabled: true,
                },
                // {
                //   label: '父节点任务名称',
                //   prop: 'parentTaskId',
                //   type: 'tree',
                //   props: {
                //     label: 'taskName',
                //     value: 'taskNo'
                //   },
                //   dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
                //   labelWidth: 120,
                //   order: 12,
                //   hide: true,
                //   formslot: true,
                //   fixed: true,
                //   overHidden: true,
                //   disabled: true,
                //
                // },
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
                  append:'天',
                  order: 11,
                  disabled: true,
                  hide: true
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
                  disabled: true,
                  labelWidth: 120,
                  width: 100,
                  order: 10
                },
                {
                  label: '计划开始时间',
                  prop: 'planBeginTime',
                  type: 'date',
                  dataType: 'string',
                  format: 'yyyy-MM-dd',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true,
                  labelWidth: 120,
                  width: 150,
                  order: 9,
                  disabled: true
                },
                {
                  label: '计划完成时间',
                  prop: 'planEndTime',
                  type: 'date',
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
                  label: '实际工数',
                  prop: 'actualDays',
                  labelWidth: 120,
                  append:'天',
                  order: 7,
                  formslot: true,
                  hide: true,
                  rules: [{
                    pattern: /^^\d+(\.\d+)?$/,
                    message: '实际工数大于等于0',
                    trigger: 'blur'
                  }]
                },
                {
                  label: '实际开始时间',
                  prop: 'actualBeginTime',
                  type: 'date',
                  format: 'yyyy-MM-dd',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true,
                  labelWidth: 120,
                  width: 150,
                  order: 6,
                },
                {
                  label: '实际结束时间',
                  prop: 'actualEndTime',
                  type: 'date',
                  format: 'yyyy-MM-dd',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true,
                  labelWidth: 120,
                  width: 150,
                  order: 5,

                },
                {
                  label: '实际进度率',
                  prop: 'actualProgressRate',
                  type: 'number',
                  formatter:(val,value,label)=>{
                    console.log(val,value, label )
                    return Number(val.planProgressRate) * 100
                  },
                  overHidden: true,
                  labelWidth: 120,
                  width: 100,
                  order: 5,
                  rules: [{
                      pattern: /^(0\.\d+|[1-9][0-9]|1|0)$/,
                      message: '实际进度率大于0小于等于1',
                      trigger: 'blur'
                    }]

                },
                {
                  label: '顺序号',
                  prop: 'sortIndex',
                  labelWidth: 120,
                  order: 7,
                  formslot: true,
                  disabled: true,
                },
                // {
                //   label: '关联需求',
                //   prop: 'demandId',
                //   labelWidth: 120,
                //   order: 4,
                //   hide: true,
                //   type: 'select',
                //   filterable: true,
                //   dicUrl: '/api/blade-projectDemand/projectDemand/page?projectId=' + this.$store.getters.projectId,
                //   dicFormatter: (res) => {
                //     return res.data.records
                //   },
                //   props: {
                //     label: 'demandName',
                //     value: 'id'
                //   },
                //   disabled: true,
                // },
                // {
                //   label: '关联里程碑',
                //   prop: 'milepostName',
                //   labelWidth: 120,
                //   order: 3,
                //   hide: true,
                //   type: 'select',
                //   filterable: true,
                //   dicUrl: '/api/blade-projectMilepost/projectMilepost/list?projectId=' + this.$store.getters.projectId,
                //   dicFormatter: (res) => {
                //     return res.data.records
                //   },
                //   props: {
                //     label: 'realName',
                //     value: 'id'
                //   },
                //   disabled: true,
                // },
                {
                  label: '内容描述',
                  prop: 'remark',
                  // type:'textarea',
                  labelWidth: 120,
                  order: 1,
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
                  span: 24,
                }
              ]
            },
            type: {},
            tabOption: {
              column: [{
                label: '未完成',
                prop: 'tab1'
              }, {
                label: '所有',
                prop: 'tab2'
              }]
            },
            optionsAvueUeditor: {
              //普通图片上传
              action: process.env.VUE_APP_UPLOAD_API + '/minio/upload?bucketName=opendown',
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
              }, //wangEditor编辑的配置
            }
          }
      },
    computed: {
      ...mapGetters(['permission','projectId']),
      permissionList() {
        return {
          addBtn: this.vaildData(this.permission.myTask_add, false),
          viewBtn: this.vaildData(this.permission.myTask_view, false),
          delBtn: this.vaildData(this.permission.myTask_delete, false),
          editBtn: this.vaildData(this.permission.myTask_edit, false)
        };
      },
      $route: function () {
        this.$store.dispatch('SetHide', true)
      },
    },
    watch: {
      projectId(val) {
        this.query.projectId = val
        this.onLoad(this.page, this.query)
      },
      '$route'() {
        console.log('route')
      }
    },
    created(){
      this.type = this.tabOption.column[0];
    },
      methods:{
        // 保存
        rowSave(row, done, loading) {
          row.projectId =  this.projectId
          update(row).then(() => {
            this.onLoad(this.page)
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            done()
          }, error => {
            window.console.log(error)
            loading()
          })
        },
        // 更新
        rowUpdate(row, index, done, loading) {
          row.projectId = this.projectId // 项目id
          update(row).then((res) => {
            this.onLoad(this.page)
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            done()
          }, error => {
            window.console.log(error)
            loading()
          })
        },
        searchReset() {
          let taskState
          if(this.type.prop === 'tab1') {
            taskState = 0
          } else {
            taskState = ''
          }
          this.query = {
            taskState: taskState,
            projectId: this.projectId
          }
          this.onLoad(this.page, this.query)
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
          if(this.type.prop === 'tab1') {
            this.query.taskState = 0 // 未完成
          } else {
            this.query.taskState = undefined // 全部
          }
          getTreeList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data
            this.page.total = data.total
            this.data = data.records
            this.loading = false
          })
        },
        // tab切换时触发
        handleTabChange(column) {
          this.type = column
        }
      },
    beforeRouteLeave(to, form, next) {
      this.$store.dispatch('SetHide', false)
      next()
    }
    }
</script>

<style scoped>

</style>
