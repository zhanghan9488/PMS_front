<template>
  <el-row>
    <el-col>
      <group-tag label="基本信息"/>
      <el-descriptions :label-style="labelStyle" :column="3" class="margin-top">
        <el-descriptions-item label="任务名称">{{ form.taskName }}</el-descriptions-item>
        <el-descriptions-item label="编号">{{ form.taskNo }}</el-descriptions-item>
        <el-descriptions-item label="任务类型">{{ form.taskTypeName }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ form.taskStateName }}</el-descriptions-item>
        <el-descriptions-item label="优先级">{{ form.priorityLevel }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ form.ownerName }}</el-descriptions-item>
        <el-descriptions-item label="所属地">{{ form.cityValue }}</el-descriptions-item>
        <el-descriptions-item label="父节点任务名称">{{ form.parentTaskName }}</el-descriptions-item>
        <el-descriptions-item label="前置任务">{{ form.preTaskName }}</el-descriptions-item>
        <el-descriptions-item label="关联需求">{{ form.demandIdName }}</el-descriptions-item>
        <el-descriptions-item label="关联里程碑">{{ form.milepostName }}</el-descriptions-item>
      </el-descriptions>
      <el-descriptions :label-style="{'font-weight': 'bold','padding-left': '40px' }" :column="1" class="margin-top" direction="vertical">
        <el-descriptions-item label="内容描述">
          <el-col>
            <AvueUeditor v-model="form.remark" :disabled="true"/>
          </el-col>
        </el-descriptions-item>
      </el-descriptions>
    </el-col>

    <el-col>
      <group-tag label="进度信息"/>
      <el-descriptions :label-style="labelStyle" :column="3" class="margin-top">
        <el-descriptions-item label="计划开始时间">{{ form.planBeginTime }}</el-descriptions-item>
        <el-descriptions-item label="计划结束时间">{{ form.planEndTime }}</el-descriptions-item>
        <el-descriptions-item label="计划工数">{{ form.planDays }}</el-descriptions-item>
        <el-descriptions-item label="实际开始时间">{{ form.actualBeginTime }}</el-descriptions-item>
        <el-descriptions-item label="实际结束时间">{{ form.actualEndTime }}</el-descriptions-item>
        <el-descriptions-item label="实际工数">{{ form.actualDays }}</el-descriptions-item>
        <el-descriptions-item label="实际进度率">
          <el-input v-model="form.actualProgressRate" size="mini" type="text" @change="changeForm">
            <template slot="append">%</template>
          </el-input>
        </el-descriptions-item>
      </el-descriptions>
    </el-col>
    <el-col>
      <group-tag label="操作记录" style="padding-bottom: 10px"/>
      <avue-crud
        :data="logData"
        :option="logOption"
        :page.sync="logPage"
        @current-change="allCurrentChange"
        @size-change="allSizeChange" />
    </el-col>

    <el-col>
      <group-tag label="审核意见"/>
      <!-- <el-descriptions class="margin-top" :labelStyle="{'font-weight': 'bold','padding-left': '40px' }" :column="1" direction="vertical">
          <el-descriptions-item label="审核备注">
            <el-col>
              <el-input type="textarea" :rows="2"  placeholder="请输入内容"  v-model="textarea"></el-input>
            </el-col>
          </el-descriptions-item>
        </el-descriptions> -->
      <avue-form v-model="examineForm" :option="examineOption"/>
      <!-- <el-descriptions class="margin-top" :labelStyle="labelStyle" :column="3">
          <el-descriptions-item label="审核人">{{ form.auditUserId }}</el-descriptions-item>
          <el-descriptions-item label="驳回时间">{{ form.auditTime }}</el-descriptions-item>
          <el-descriptions-item label="驳回类型">{{ form.rejectType }}</el-descriptions-item>
          <el-descriptions-item label="审核状态">{{ form.auditState }}</el-descriptions-item>
          </el-descriptions> -->
    </el-col>
  </el-row>
</template>

<script>
import GroupTag from './group-tag'
import { getTaskDetail } from '../../../api/projectProgress/ProjectTaskView'
import { taskOperationLog } from '../../../api/projectProgress/myTask'
import { mapGetters } from 'vuex'

export default {
  name: 'TaskViewSh',
  components: { GroupTag },
 
  props: {
    taskId: {
      type: [String, Number],
      require: true,
      default: () => ''
    }
  },
  data() {
    return {

      form: { auditState: '',
        auditContent: '',
        auditUserId: '',
        auditTime: '',
        actualProgressRate: '',
        rejectType: ''
      },
      textarea: '',
      msg: '任务查看详情',
      labelStyle: {
        'font-weight': 'bold',
        'min-width': '100px',
        'text-align': 'right'

      },
      logPage: {
        pageSize: 10,
        currentPage: 1,
        descs: 'id'
      },
      examineForm: {},
      examineOption: {
        submitBtn: false,
        emptyBtn: false,
        menuPosition: 'right',
        span: 8,
        column: [
          {
            label: '审核备注',
            prop: 'auditContent',
            type: 'textarea',
            span: 24,
            minRows: 3,
            maxRows: 5,
            change: () => {
              this.$emit('examineForm', this.examineForm)
            }
          },
          {
            label: '审核人',
            prop: 'auditUserName',
            type: 'input',
            span: 8,
            disabled: true,
            change: () => {
              this.$emit('examineForm', this.examineForm)
            }
          },
          // {
          //   label: "日期",
          //     prop: "auditTime",
          //     type: "date",
          // },
          {
            label: '驳回时间',
            prop: 'auditTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            span: 8,
            rules: [
              {
                required: true,
                message: '驳回类型不能为空',
                trigger: '[change, blur]'
              }
            ]
            // change: () => {
            //   this.$emit('examineForm', this.examineForm)
            // },
            // pickerOptions: {
            //   disabledDate(time) {
            //     return time.getTime() < Date.now()
            //   }
            // }
          },
          {
            label: '驳回类型',
            prop: 'rejectType',
            type: 'select',
            span: 8,
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_reject_type',
            // dicMethod: 'post',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            rules: [
              {
                required: true,
                message: '驳回类型不能为空',
                trigger: '[change, blur]'
              }
            ],
            change: () => {
              this.$emit('examineForm', this.examineForm)
            }
          },
          {
            label: '审核状态',
            prop: 'auditStatus',
            span: 8,
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_audit_state',
            // dicMethod: 'post',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            value: 3, // 暂时写死为审核
            hide: true,
            display: false,
            change: () => {
              this.$emit('examineForm', this.examineForm)
            }
          }
        ]
      },
      logData: [],
      logOption: {
        height: 'calc(40vh)',
        tip: false,
        border: true,
        index: true,
        indexLabel: '序号',
        selection: false,
        searchShow: false,
        addBtn: false,
        delBtn: false,
        cellBtn: false,
        menu: false,
        column: [
          {
            label: '操作类型',
            prop: 'type',
            dataType: 'number',
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_log_type',
            // dicMethod: 'post',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            }
          },
          {
            minWidth: 400,
            label: '处理状况/审核意见',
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
            label: '操作人',
            prop: 'createUserName'
          },
          {
            label: '时间',
            prop: 'createTime',
            type: 'date',
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true
          }
        ]
      }
    }
  },
  computed: {
    ...mapGetters(['userInfo'])
  },
  methods: {
    changeForm() {
      this.examineForm.actualProgressRate = this.form.actualProgressRate
      this.$emit('examineForm', this.examineForm)
    },
    // handleSubmit() {
    //   const formName = {
    //     auditState: this.form.auditState,
    //     auditContent: this.form.auditContent,
    //     auditUserId: this.form.createUserName,
    //     auditTime: this.form.auditTime,
    //     actualProgressRate: this.form.actualProgressRate,
    //     rejectType: this.form.rejectType
    //   }
    //   getToExamine(formName).then(() => {
    //     this.$message({
    //       type: 'success',
    //       message: '操作成功!'
    //     })
    //     this.dialogFormInitItem = false
    //   }, error => {
    //     window.console.log(error)
    //   })
    // },

    // saveProjectApproval(formObj).then(() => {
    //     this.$message({
    //       type: 'success',
    //       message: '操作成功!'
    //     })
    //     this.dialogFormInitItem = false
    //   }, error => {
    //     window.console.log(error)
    //   })
    // } else {
    //   return false
    // }

    getTaskViewSh() {
      getTaskDetail(this.taskId).then(res => {
        this.form = res.data.data
        this.form.actualProgressRate = this.NumberMu(this.form.actualProgressRate, 100)
        this.examineForm.auditUserName = this.userInfo.user_name // 前端展示
        this.examineForm.auditUserId = this.userInfo.user_id // 后端传值
        this.examineForm.actualProgressRate = this.form.actualProgressRate
        this.examineForm.id = this.taskId
        this.examineForm.actualProgressRate = this.NumberDiv(this.examineForm.actualProgressRate, 100, 2) // 进度率传值为小数0-1
        this.$emit('examineForm', this.examineForm)
      })
    },
    getLogData() {
      taskOperationLog(this.logPage.currentPage, this.logPage.pageSize, this.logPage.descs, this.taskId).then(res => {
        const data = res.data.data

        this.logData = data.records
        this.logPage.total = data.total
      })
    },
    // getTojlExamine(){
    //   getToExamine(this.taskId).then(res=>{
    //     this.form = res.data.data
    //   })
    // },
    allcurrentChange(currentPage) {
      this.logPage.currentPage = currentPage
      this.getLogList(this.logPage)
    },
    allsizeChange(pageSize) {
      this.logPage.pageSize = pageSize
      this.getLogList(this.logPage)
    }
  }
}
</script>
<style lang="scss">
.margin-top {
  padding-top: 10px;
}
  .margin-remark {
    padding-left: 10px;
  }
</style>
