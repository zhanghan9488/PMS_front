<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :table-loading="loading"
      :data="data"
      :page.sync="pageDelayTask"
      :cell-style="cellStyle"
      :before-open="beforeOpen"
      @cell-click="cellClick"
      @row-update="rowUpdate"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad">
      <template slot="logForm" slot-scope="scope">
        <avue-crud
          :option="dynamicOption"
          :data="dynamicData"
          :page.sync="dynamicPage"
          @current-change="myCurrentChange"
          @size-change="mySizeChange"
        />
      </template>
    </avue-crud>

  </basic-container>
</template>

<script>
import TaskLog from '../../../projectProgressManage/componets/tasklog'
import { homepageProjectTask } from '../../../../api/taskPanel/personal'
import { update, taskOperationLog } from '../../../../api/projectProgress/myTask'
import { mapGetters } from 'vuex'

export default {
  name: 'MyTask',
  components: { TaskLog },
  data() {
    return {
      msg: '个人主页-我的任务',
      form: {}, // 我的任务
      loading: false,
      data: [],
      option: {
        // menu: false,
        // height: '400',
        delBtn: false,
        selection: false,
        addBtn: false,
        dialogWidth: '70%',
        labelWidth: 120,

        menuWidth: 100,
        column: [
          { label: '任务名称', prop: 'taskName', disabled: true, order: 15, type: 'input', fixed: true, minWidth: 150 },
          // {label: "状态", prop: "taskStateName", disabled: true,type: "input", minWidth: 100,},
          {
            label: '状态',
            prop: 'taskState',
            type: 'select',
            addDisabled: true,
            disabled: true,
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            minWidth: 100,
            order: 2,
            rules: [{
              required: true,
              message: '状态不能为空',
              trigger: '[change, blur]'
            }]
          },
          // {label: "优先级", prop: "priorityLevelName", disabled: true,type: "input", minWidth: 100,},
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
            minWidth: 100,
            order: 13,
            disabled: true
          },
          { label: '计划工数', prop: 'planDays', disabled: true, order: 9, type: 'input', minWidth: 100 },
          // {label: "计划开始时间", prop: "planBeginTimeYMD", disabled: true,order: 11,type: "input", minWidth: 120,},
          // {label: "计划完成时间", prop: "planEndTimeYMD", disabled: true,order: 11,type: "input", minWidth: 120,},
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            minWidth: 120,
            order: 6
          },
          {
            label: '计划完成时间',
            prop: 'planEndTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            minWidth: 150,
            order: 5
          },
          // {label: "实际工数", prop: "actualDays", type: "input", minWidth: 120,},
          {
            label: '实际工数',
            prop: 'actualDays',
            minWidth: 120,
            order: 7,
            formslot: true,
            hide: true,
            rules: [{
              pattern: /^\d+$/,
              message: '实际工数为非负整数',
              trigger: 'blur'
            },
              { validator: this.validateActualDays, trigger: 'blur' }]
          },
          // {label: "实际开始时间1", editDisplay: true, prop: "actualBeginTimeYMD", type: "input", minWidth: 120,},
          {
            label: '实际开始时间',
            prop: 'actualBeginTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            minWidth: 150,
            order: 6
          },
          // {label: "实际完成时间1", prop: "actualEndTimeYMD", type: "input", minWidth: 120,},
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            minWidth: 150,
            order: 5,
            pickerOptions: {
              disabledDate(time) {
                return time.getTime() > Date.now() // 结束时间选择今天之前
              }
            }
          },
          {
            label: '实际进度率',
            prop: 'actualProgressRate',
            append: '%',
            overHidden: true,
            hide: true,
            width: 100,
            order: 5,
            rules: [{
              pattern: /^100$|^(\d|[1-9]\d)$/,
              message: '实际进度率为0-100整数',
              trigger: 'blur'
            }]

          },
          { label: '备注', prop: 'explain', disabled: true, type: 'textarea', minWidth: 120, span: 24, placeholder:'延期备注，不需要输入' },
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
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      // 操作日志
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
            minWidth: 500,
            label: '处理状况',
            prop: 'remark'
          },
          {
            minWidth: 300,
            label: '操作内容',
            prop: 'content',
            html: true,
            formatter: (val) => {
              return '<span style="white-space: pre-wrap">' + val.content + '</span>'
            },
            formslot: true
          },
          {
            minWidth: 120,
            label: '时间',
            prop: 'createTime',
            type: 'dateTime',
            format: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true
          }
        ]
      }
    }
  },
  computed: {
    ...mapGetters(['projectId', 'projectName', 'userInfo'])
  },
  watch: {
    projectId(val) {
      this.onLoad(this.page)
    }
  },
  methods: {
    // 获取我的任务列表
    onLoad(pageDelayTask, params = {}) {
      this.loading = true
      const obj = { id: this.projectId }
      homepageProjectTask(pageDelayTask.currentPage, pageDelayTask.pageSize, obj).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.data.forEach(item => {
          item.actualProgressRate = this.NumberMu(item.actualProgressRate, 100)
        })
        this.loading = false
      })
    },
    currentChange() {
      this.onLoad(this.page)
    },
    sizeChange() {
      this.onLoad(this.page)
    },
    refreshChange() {
      this.onLoad(this.page)
    },
    beforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 切换tab时，重置分页
        this.getLogList(this.dynamicPage, this.form.id)
      }
      done()
    },
    getLogList(dynamicPage, id) {
      taskOperationLog(dynamicPage.currentPage, dynamicPage.pageSize, dynamicPage.descs, id).then(res => {
        const data = res.data.data
        this.dynamicData = data.records
        this.dynamicPage.total = data.total
      })
    },
    validateActualDays(rule, value, callback) {
      if (this.form.actualBeginTime != '' && this.form.actualBeginTime != null) {
        if (value <= 0) {
          callback(new Error('实际开始时间不为空时，实际工数必须大于0'));
        } else {
          callback();
        }
      } else {
        callback();
      }
    },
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
      update(row).then((res) => {
        this.onLoad(this.pageDelayTask)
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
    // 任务查看
    cellClick(row, column) {
      if (column.property === 'taskName') {
        this.$refs.crud.rowView(row)
      }
    },
    // 行样式 备注
    cellStyle({ column, columnIndex }) {
      if (column.property === 'explain') {
        return {
          color: 'rgb(227, 63, 23)'
        }
      }
      if (columnIndex === 0) {
        return {
          color: '#409EFF'
          // cursor: 'pointer'
        }
      }
    },

    /*
* 我的任务-操作日志分页
* */
    myCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage, this.formDelayTask.id)
    },
    mySizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage, this.formDelayTask.id)
    }
  }
}
</script>

<style scoped>

</style>
