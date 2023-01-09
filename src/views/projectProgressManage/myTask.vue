<template>
  <basic-container>
    <avue-tabs :option="tabOption" @change="handleTabChange"/>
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
            :cell-style="cellStyle"
            @cell-click="cellClick"
            :permission="permissionList"
            :before-open="beforeOpen"
            @row-update="rowUpdate"
            @search-change="searchChange"
            @search-reset="searchReset"
            @current-change="currentChange"
            @size-change="sizeChange"
            @refresh-change="refreshChange"
            @on-load="onLoad"
          >
            <template slot="logForm" slot-scope="scope">
              <avue-crud
                :option="dynamicOption"
                :data="dynamicData"
                :page.sync="dynamicPage"
                @current-change="unFinishCurrentChange"
                @size-change="unFinishSizeChange"
              />
            </template>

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
        :page.sync="allPage"
        :cell-style="cellStyle"
        @cell-click="cellClick"
        :permission="permissionList"
        :before-open="beforeOpen"
        @row-update="rowUpdate"
        @search-change="searchChange"
        @search-reset="searchReset"
        @current-change="currentChange"
        @size-change="sizeChange"
        @refresh-change="refreshChange"
        @on-load="onLoad"

      >
        <template slot="logForm" slot-scope="scope">
          <avue-crud
            :option="dynamicOption"
            :data="dynamicData"
            :page.sync="dynamicPage"
            @current-change="allCurrentChange"
            @size-change="allSizeChange"
          />
        </template>
      </avue-crud>
    </span>
    <!--任务查看详情-->
    <el-dialog
      v-dialogDrag
      :visible.sync="viewVisible"
      title="任务详情"
      width="75%"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
      class="avue-dialog"
      @opened="taskViewOpened"
    >
      <task-view ref="taskView" :task-id="taskId" />
    </el-dialog>
  </basic-container>
</template>

<script>
import { getTreeList, update, taskOperationLog } from '@/api/projectProgress/myTask'
import { mapGetters } from 'vuex'
import TaskView from "./componets/taskview";

export default {
  name: 'MyTask',
  components: {TaskView},
  data() {
    return {
      msg: '我的任务',
      loading: false,
      search: {},
      form: {
        log: []
      },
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
      allPage: {
        pageSize: 10,
        currentPage: 1
      },
      query: {
        taskState: 0, // 默认未完成
        projectId: this.$store.getters.projectId
      },
      data: [],
      option: {
        height: 'calc(63vh - 50px)',
        tip: false,
        tree: true,
        border: true,
        index: false,
        selection: true,
        defaultExpandAll: true,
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
        menuWidth: 180,
        dialogWidth: '70%',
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
            order: 14,
            fixed: true,
            overHidden: true,
            disabled: true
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
            order: 8,
            disabled: true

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
            labelWidth: 120,
            width: 60,
            order: 13,
            disabled: true
          },
          {
            label: '计划工数',
            prop: 'planDays',
            labelWidth: 120,
            append: '天',
            order: 11,
            disabled: true,
            hide: true
          },
          {
            label: '前置任务',
            prop: 'preTaskId',
            type: 'tree',
            props: {
              label: 'taskName',
              value: 'taskNo',
              desc: 'taskName'
            },
            dicData: [],
            // dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
            disabled: true,
            labelWidth: 120,
            width: 100,
            order: 12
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
            order: 10,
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
            order: 9
          },
          {
            label: '实际工数',
            prop: 'actualDays',
            labelWidth: 120,
            append: '天',
            order: 3,
            formslot: true,
            hide: true,
            rules: [{
              pattern: /^\d+$/,
              message: '实际工数为非负整数',
              trigger: 'blur'
            },
              { validator: this.validateActualDays, trigger: 'blur' }
            ]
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
            pickerOptions: {
              disabledDate: this.disabledDate
            }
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
            pickerOptions: {
              disabledDate(time) {
                return time.getTime() > Date.now() // 结束时间选择今天之前
              }
            },
            change: ({column,value}) =>{
              if (Date.parse(this.form.actualBeginTime) > Date.parse(value)) {
                this.form.actualBeginTime = ''
              }
            }
          },
          {
            label: '实际进度率%',
            prop: 'actualProgressRate',
            append: '%',
            overHidden: true,
            labelWidth: 120,
            width: 100,
            order: 4,
            rules: [{
              pattern: /^100$|^(\d|[1-9]\d)$/,
              message: '实际进度率为0-100整数',
              trigger: 'blur'
            }]

          },
          {
            label: '顺序号',
            prop: 'sortIndex',
            labelWidth: 120,
            order: 7,
            formslot: true,
            disabled: true
          },
          {
            label: '内容描述',
            prop: 'remark',
            // type:'textarea',
            labelWidth: 120,
            order: 0,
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
                  initialFrameWidth: '100%'
                }, // wangEditor编辑的配置
                props: {
                  res: 'data',
                  url: 'link',
                  name: 'originalName'
                }
              }
            },
            disabled: true,
            hide: true,
            span: 24
          },
          {
            label: '处理状况',
            prop: 'myRemark',
            type: 'textarea',
            minRows: 3,
            maxRows: 5,
            maxlength: 200,
            showWordLimit: true,
            labelWidth: 120,
            span: 24,
            order: 1,
            hide: true
          },
          {
            labelWidth: 120,
            label: '操作日志',
            prop: 'log',
            span: 24,
            hide: true,
            formslot: true
          }
        ]
      },
      dynamicPage: {
        pageSize: 10,
        currentPage: 1,
        descs: 'id'
      },
      dynamicData: [],
      dynamicOption: {
        height: 'calc(40vh)',
        tip: false,
        border: true,
        index: true,
        selection: false,
        searchShow: false,
        addBtn: false,
        delBtn: false,
        cellBtn: false,
        menu: false,
        column: [
          {
            width: 500,
            label: '处理状况',
            prop: 'remark'
          },
          {
            width: 400,
            label: '操作内容',
            prop: 'content',
            html: true,
            formatter: (val) => {
              return '<span style="white-space: pre-wrap">' + val.content + '</span>'
            },
            formslot: true
          },
          {
            label: '时间',
            prop: 'createTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            overHidden: true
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
      // 任务详情
      viewVisible: false,
      taskId: "",
    }
  },
  computed: {
    ...mapGetters(['permission', 'projectId']),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.myTask_add, false),
        viewBtn: this.vaildData(this.permission.myTask_view, false),
        delBtn: this.vaildData(this.permission.myTask_delete, false),
        editBtn: this.vaildData(this.permission.myTask_edit, false)
      }
    },
    $route: function() {
      this.$store.dispatch('SetHide', true)
    }
  },
  watch: {
    projectId(val) {
      this.query.projectId = val
      if (this.type.prop === 'tab1') {
        this.onLoad(this.page, this.query)
      } else {
        this.onLoad(this.allPage, this.query)
      }
    },
    '$route'() {
      console.log('route')
    }
  },
  created() {
    this.type = this.tabOption.column[0]
  },
  methods: {
    beforeOpen(done, type) {
      if (['edit'].includes(type)) {
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 切换tab时，重置分页
        this.getLogList(this.dynamicPage)

      }
      done()
    },
    // 操作日志分页
    getLogList(dynamicPage) {
      taskOperationLog(dynamicPage.currentPage, dynamicPage.pageSize, dynamicPage.descs, this.form.id).then(res => {
        const data = res.data.data
        this.dynamicData = data.records
        this.dynamicPage.total = data.total
      })
    },
    validateActualDays(rule, value, callback) {
      if (this.form.actualBeginTime != '' && this.form.actualBeginTime != null) {
        console.log(value, 'value')

        if(value <= 0) {
          callback(new Error('实际开始时间不为空时，实际工数必须大于0'));
        } else {
          callback();
        }
      } else {
        callback();
      }
    },
    // 更新
    rowUpdate(row, index, done, loading) {
      row.projectId = this.projectId // 项目id
      row.actualProgressRate = this.NumberDiv(row.actualProgressRate, 100, 2) // 进度率传值为小数0-1
      if (isNaN(row.actualProgressRate)) {
        row.actualProgressRate = 0
      }
      if (this.form.actualProgressRate == 100 && (this.form.actualEndTime === '' || this.form.actualEndTime === null)) {
        this.$message.error('进度率为100%时，实际结束时间不能为空')
        loading()
        return
      }
      if (this.form.actualEndTime !== '' && this.form.actualEndTime !== null && this.form.actualProgressRate != 100) {
        this.$message.error('实际结束时间不为空时，进度率必填且是100%')
        loading()
        return
      }
      row.remark = null
      update(row).then((res) => {
        if (this.type.prop === 'tab1') {
          this.onLoad(this.page, this.query)
        } else {
          this.onLoad(this.allPage, this.query)
        }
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
      if (this.type.prop === 'tab1') {
        this.query = {
          taskState: 0,
          projectId: this.projectId
        }
        this.onLoad(this.page, this.query)
      } else {
        this.query = {
          taskState: '',
          projectId: this.projectId
        }
        this.onLoad(this.allPage, this.query)
      }
    },
    searchChange(params, done) {
      this.query = params
      this.query.projectId = this.projectId
      if (this.type.prop === 'tab1') {
        this.page.currentPage = 1 // 未完成
        this.onLoad(this.page, params)
      } else {
        this.allPage.currentPage = 1 // 全部
        this.onLoad(this.allPage, params)
      }
      done()
    },
    currentChange(currentPage) {
      if (this.type.prop === 'tab1') {
        this.page.currentPage = currentPage
        this.onLoad(this.page)
      } else {
        this.allPage.currentPage = currentPage
        this.onLoad(this.allPage)
      }
    },
    sizeChange(pageSize) {
      if (this.type.prop === 'tab1') {
        this.page.pageSize = pageSize
        this.onLoad(this.page)
      } else {
        this.allPage.pageSize = pageSize
        this.onLoad(this.allPage)
      }
    },
    refreshChange() {
      if (this.type.prop === 'tab1') {
        this.onLoad(this.page, this.query)
      } else {
        this.onLoad(this.allPage, this.query)
      }
    },
    async onLoad(page, params = {}) {
      if (!this.query.projectId) {
        return
      }
      if (this.type.prop === 'tab1') {
        this.query.taskState = 0 // 未完成
      } else {
        this.query.taskState = undefined // 全部
      }
      await this.getList(page, params)
      await this.loopListData(this.data)
    },
    // 获取数据
    getList(page, params = {}) {
      this.loading = true
      return new Promise((resolve) => {
        getTreeList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data
          if (this.type.prop === 'tab1') {
            this.page.total = data.total
          } else {
            this.allPage.total = data.total
          }
          this.data = data.records
          const column = this.findObject(this.option.column, 'preTaskId')
          column.dicData = JSON.parse(JSON.stringify(this.data)) // 序列化
          this.loading = false
          resolve()
          return
        })
      })
    },
    // 格式化数据
    loopListData(data) {
      data.forEach(item => {
        // if (item.children.length > 0) {
        //   this.loopListData(item.children)
        // }
        item.actualProgressRate = this.NumberMu(item.actualProgressRate, 100)
        if (item.preTaskId === 0) {
          item.preTaskId = ''
        }
        if (item.ownerId === 0) {
          item.ownerId = ''
        }
      })
    },
    // tab切换时触发
    handleTabChange(column) {
      this.type = column
    },
    // 开始时间限制
    disabledDate(time) {
      if (this.form.actualEndTime) {
        return time.getTime() > Date.parse(this.form.actualEndTime)
      }
    },
    /*
    * 未完成-操作日志分页
    * */
    unFinishCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage)
    },
    unFinishSizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage)
    },
    /*
    * 所有-操作日志分页
    * */
    allCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage)
    },
    allSizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage)
    },
    //行样式
    cellStyle({ column, columnIndex }) {
      if (column.property === "taskName") {
        return {
          color: "#409EFF",
        };
      }
    },
    cellClick(row, column) {
      if (column.property === "taskName") {
        // this.$refs.crud.rowView(row)
        this.viewVisible = true;
        this.taskId = row.id;
      }
    },
    taskViewOpened() {
      this.$refs.taskView.getTaskView();
      this.$refs.taskView.getLogData();
    },
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
}
</script>

<style scoped>
  .infinite-list-item {
    list-style-type: none;
    padding-top: 25px;
    padding-left: 0;
  }
</style>
