<template>
  <basic-container>
    <div class="all">
      <div class="page-up">
        <div class="page-up-left">
          <div class="up-left-head">基本信息</div>
          <div class="up-left-info">
            <div class="left-info">
              <div class="info-div grid-content bg-purple">
                <span class="info-label">项目名称：</span>
                <span>{{ upleft.projectName }}</span>
              </div>
              <div class="info-div grid-content bg-purple">
                <span class="info-label">状态：</span>
                <span v-if="upleft.projectStateName" :style="setProjectStateStyle(upleft.projectStateName)" class="setProjectStateClass">{{ upleft.projectStateName }}</span>
              </div>
              <div class="info-div grid-content bg-purple" style="display:flex; flex-direction:row; align-items:center;">
                <span class="info-label">负责人：</span>
                <el-image
                  v-if="upleft.avatar"
                  :src="upleft.avatar"
                  style="width: 50px; height: 50px;border-radius: 25px;"
                  fit="cover"/>
                <span style="margin-left: 20px;">{{ upleft.projectManagerName }}</span>
              </div>
              <div class="info-div">
                <div style="width: 48%;display: inline-block">
                  <span>开始时间： {{ upleft.planStart }}</span>
                </div>
                <div style="width: 48%;display: inline-block">
                  <span>结束时间： {{ upleft.planEnd }}</span>
                </div>
              </div>
              <div class="info-div">
                <span class="info-label" style="margin-bottom: 10px;">项目进度：</span>
                <el-progress :text-inside="true" :percentage="upleft.progressRate" :stroke-width="18" color="#67c23a"/>
              </div>
            </div>
          </div>
        </div>
        <div class="page-up-right"/>
      </div>
      <div class="page-down">
        <el-card>
          <el-tabs v-model="activeName" style="margin-top:-23px" @tab-click="handleTabsClick">
            <el-tab-pane label="我的任务" name="first">
              <span slot="label">
                <span class="span-box">
                  <icon class="el-icon-tableware" style="margin-right:5px;"/>
                  <span>我的任务</span>
                </span>
              </span>
              <template>
                <avue-crud
                  v-model="formDelayTask"
                  :option="optionDelayTaskList"
                  :table-loading="loadingDelayTaskList"
                  :data="DelayTaskList"
                  ref="crudDelayList"
                  :page.sync="pageDelayTask"
                  :cell-style="cellStyle"
                  @cell-click="cellClick"
                  :before-open="delayTaskBeforeOpen"
                  @row-update="rowUpdateTask"
                  @current-change="currentChangeDelayTask"
                  @size-change="sizeChangeDelayTask"
                  @refresh-change="refreshChangeDelayTask"
                  @on-load="onLoadHomepageProjectTask">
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
              </template>
            </el-tab-pane>
            <el-tab-pane label="已延迟任务" name="second">
              <template>
                <avue-crud
                  v-model="formDelay"
                  :option="optionDelayList"
                  :table-loading="loadingDelayList"
                  :data="DelayList"
                  ref="crudDelayList"
                  :page.sync="pageDelay"
                  :cell-style="cellStyle"
                  @cell-click="cellDelayClick"
                  :before-open="beforeOpen"
                  @row-update="rowUpdateDelay"
                  @current-change="currentChangeDelay"
                  @size-change="sizeChangeDelay"
                  @refresh-change="refreshChangeDelay"
                  @on-load="onLoadHomepageProjectTaskDefer">
                  <template slot="logForm" slot-scope="scope">
                    <avue-crud
                      :option="dynamicOption"
                      :data="dynamicData"
                      :page.sync="dynamicPage"
                      @current-change="delayCurrentChange"
                      @size-change="delaySizeChange"
                    />
                  </template>
                </avue-crud>
              </template>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </div>
    </div>
  </basic-container>
</template>

<script>
import { queryProjectBasicInfo, homepageProjectTask, homepageProjectTaskDefer } from '@/api/taskPanel/personal'
import { update, taskOperationLog } from '../../api/projectProgress/myTask'
import { mapGetters } from 'vuex'
export default {
  data() { // 个人主页面板
    return {
      upleft: {
        projectName: '', // 项目名称
        projectManagerName: '', // 负责人
        avatar: '', // 头像
        projectStateName: '', // 状态
        planStart: '', // 开始时间
        planEnd: '', // 结束时间
        progressRate: ''// 项目进度
      },
      activeName: 'first',
      DelayTaskList: [],
      DelayList: [],
      pageDelayTask: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      formDelayTask: {}, // 我的任务
      loadingDelayTaskList: false,
      optionDelayTaskList: {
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
              pattern: /^^\d+(\.\d+)?$/,
              message: '实际工数大于等于0',
              trigger: 'blur'
            }]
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
            },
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
          { label: '备注', prop: 'explain', disabled: true, type: 'textarea', minWidth: 120, span: 24 },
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
      pageDelay: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      loadingDelayList: false,
      optionDelayList: {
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
          { label: '计划开始时间', prop: 'planBeginTimeYMD', disabled: true, order: 11, type: 'input', minWidth: 120 },
          { label: '计划完成时间', prop: 'planEndTimeYMD', disabled: true, order: 11, type: 'input', minWidth: 120 },
          // {label: "实际工数", prop: "actualDays", type: "input", minWidth: 120,},
          {
            label: '实际工数',
            prop: 'actualDays',
            minWidth: 120,
            order: 7,
            formslot: true,
            hide: true,
            rules: [{
              pattern: /^^\d+(\.\d+)?$/,
              message: '实际工数大于等于0',
              trigger: 'blur'
            }]
          },
          // {label: "实际开始时间", prop: "actualBeginTimeYMD", type: "input", minWidth: 120,},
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
          // {label: "实际完成时间", prop: "actualEndTimeYMD", type: "input", minWidth: 120,},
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
            },
          },
          {
            label: '实际进度率',
            prop: 'actualProgressRate',
            append: '%',
            overHidden: true,
            hide: true,
            width: 100,
            order: 5,
            rules: [
              {
              pattern: /^100$|^(\d|[1-9]\d)$/,
              message: '实际进度率为0-100整数',
              trigger: 'blur'
            }]

          },
          { label: '备注', prop: 'explain', disabled: true, type: 'textarea', minRow: 2, span: 24 },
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
      formDelay: {}, // 已延迟任务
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
      },
    }
  },
  computed: {
    ...mapGetters(['projectId', 'projectName', 'userInfo']),
    $route: function() {
      this.$store.dispatch('SetHide', true)
    },
    setProjectStateStyle() {
      return function(projectStateName) {
        if (projectStateName == '正常') {
          return 'background:#58a55c;'
        } else if (projectStateName == '进度延迟') {
          return 'background:rgb(227, 63, 23);'
        } else {
          return 'background:#409EFF;'
        }
      }
    }
  },
  watch: {
    projectId(val) {
      if (val) {
        this.queryProjectBasicInfo()// 获取基本信息
        this.onLoadHomepageProjectTask(this.pageDelayTask)// 获取我的任务列表
        this.onLoadHomepageProjectTaskDefer(this.pageDelay)// 获取已延迟任务列表
      }
    },
    '$route'() {
      console.log('route')
    }
  },
  mounted() {
    if (this.projectId) {
      this.queryProjectBasicInfo()
    }
  },
  methods: {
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
    // 任务查看
    cellClick(row, column) {
      if (column.property === 'taskName') {
        this.$refs.crudDelayList.rowView(row)
      }
    },
    cellDelayClick(row, column) {
      if (column.property === 'taskName') {
        this.$refs.crudDelayList.rowView(row)
      }
    },
    // 获取左上基本信息
    queryProjectBasicInfo() {
      queryProjectBasicInfo(this.projectId).then(res => {
        const resData = res.data.data
        this.upleft.avatar = resData.avatar // 头像
        this.upleft.projectManagerName = resData.projectManagerName // 人名
        this.upleft.projectName = resData.projectName// 项目名称
        this.upleft.projectStateName = resData.projectStateName // 状态
        this.upleft.planStart = resData.planStart // 项目开始时间
        this.upleft.planEnd = resData.planEnd // 项目结束时间
        this.upleft.progressRate = resData.progressRate && parseInt(resData.progressRate * 100) // 项目进度
      })
    },
    // 更新1
    rowUpdateTask(row, index, done, loading) {
      row.projectId = this.projectId // 项目id
      row.actualProgressRate = ((row.actualProgressRate) / 100).toFixed(2) // 进度率传值为小数0-1
      if (isNaN(row.actualProgressRate)) {
        row.actualProgressRate = 0
      }
      if (this.formDelayTask.actualProgressRate == 100 && (this.formDelayTask.actualEndTime === '' || this.formDelayTask.actualEndTime === null)) {
        this.$message.error('进度率为100%时，实际结束时间不能为空')
        loading()
        return
      }
      if (this.formDelayTask.actualEndTime !== '' && this.formDelayTask.actualEndTime !== null && this.formDelayTask.actualProgressRate != 100) {
        this.$message.error('实际结束时间不为空时，进度率必填且是100%')
        loading()
        return
      }
      update(row).then((res) => {
        this.onLoadHomepageProjectTask(this.pageDelayTask)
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
    // 1
    currentChangeDelayTask(currentPage) {
      this.pageDelayTask.currentPage = currentPage
    },
    sizeChangeDelayTask(pageSize) {
      this.pageDelayTask.pageSize = pageSize
    },
    refreshChangeDelayTask() {
      this.onLoadHomepageProjectTask(this.pageDelayTask)
    },
    // 获取我的任务列表
    onLoadHomepageProjectTask(pageDelayTask, params = {}) {
      this.loadingDelayTaskList = true
      const obj = { id: this.projectId }
      homepageProjectTask(pageDelayTask.currentPage, pageDelayTask.pageSize, obj).then(res => {
        const data = res.data.data
        this.pageDelayTask.total = data.total
        this.DelayTaskList = data.records
        this.DelayTaskList.forEach(item => {
          item.actualProgressRate = parseInt(((item.actualProgressRate) * 100))
        })
        this.loadingDelayTaskList = false
      })
    },

    // 更新2
    rowUpdateDelay(row, index, done, loading) {
      row.projectId = this.projectId // 项目id
      row.actualProgressRate = ((row.actualProgressRate) / 100).toFixed(2) // 进度率传值为小数0-1
      if (isNaN(row.actualProgressRate)) {
        row.actualProgressRate = 0
      }
      console.log(row.actualProgressRate, 'row.actualProgressRate')
      console.log(row.actualEndTime, 'row.actualEndTime')
      if (this.formDelay.actualProgressRate == 100 && (this.formDelay.actualEndTime === '' || this.formDelay.actualEndTime === null)) {
        this.$message.error('进度率为100%时，实际结束时间不能为空')
        loading()
        return
      }
      if (this.formDelay.actualEndTime !== '' && this.formDelay.actualEndTime !== null && this.formDelay.actualProgressRate != 100) {
        this.$message.error('实际结束时间不为空时，进度率必填且是100%')
        loading()
        return
      }
      update(row).then((res) => {
        this.onLoadHomepageProjectTaskDefer(this.pageDelay)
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
    // 2
    currentChangeDelay(currentPage) {
      this.pageDelay.currentPage = currentPage
    },
    sizeChangeDelay(pageSize) {
      this.pageDelay.pageSize = pageSize
    },
    refreshChangeDelay() {
      this.onLoadHomepageProjectTaskDefer(this.pageDelay)
    },
    // 获取已延迟任务列表
    onLoadHomepageProjectTaskDefer(pageDelay, params = {}) {
      this.loadingDelayList = true
      const obj = { id: this.projectId }
      homepageProjectTaskDefer(pageDelay.currentPage, pageDelay.pageSize, obj).then(res => {
        const data = res.data.data
        this.pageDelay.total = data.total
        this.DelayList = data.records
        this.DelayList.forEach(item => {
          item.actualProgressRate = parseInt(((item.actualProgressRate) * 100))
        })
        this.loadingDelayList = false
      })
    },

    filterHandler(value, row, column) {
      const property = column['property']
      return row[property] === value
    },
    // 点击tabs出发
    handleTabsClick(tab, event) {
      console.log(tab)
      if(tab.name == 'first') {
        this.onLoadHomepageProjectTask(this.pageDelayTask)
      } else {
        this.onLoadHomepageProjectTaskDefer(this.pageDelay)
      }

    },
    // 我的任务编辑框打开
    delayTaskBeforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 切换tab时，重置分页
        this.getLogList(this.dynamicPage, this.formDelayTask.id)
      }
      done()
    },
    // 已延迟任务编辑框打开
    beforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 切换tab时，重置分页
        this.getLogList(this.dynamicPage, this.formDelay.id)
      }
      done()
    },
    /*操作日志分页
    * id 弹窗id
    * */
    getLogList(dynamicPage, id) {
      taskOperationLog(dynamicPage.currentPage, dynamicPage.pageSize, dynamicPage.descs, id).then(res => {
        const data = res.data.data
        this.dynamicData = data.records
        this.dynamicPage.total = data.total
      })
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
    },
    /*
    * 已延迟-操作日志分页
    * */
    delayCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage, this.formDelay.id)
    },
    delaySizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage, this.formDelay.id)
    },
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
}
</script>

<style>
  .page-down .avue-crud__menu {
    display: none!important;
  }
  @media screen and (max-width: 992px)
    .page-down .avue-crud__menu {
      display: none!important;
    }
</style>

<style scoped>
  .setProjectStateClass {
    display: inline-block;
    padding: 5px 10px;
    font-size: 12px;
    border-radius: 5px;
    color: #fff;
  }
  .all {
    display: flex;
    flex-wrap: wrap;
  }
  .page-up {
    width: 100%;
    overflow: hidden;
    display: flex;
  }
  .page-up-left {
    flex:1;
    border: 1px solid #ccc;
  }
  .page-up-left .up-left-head {
    box-sizing: border-box;
    font-size: 18px;
    border-bottom: 1px solid #ccc;
    width: 100%;
    height: 40px;
    line-height: 40px;
    font-weight: bolder;
    padding-left: 20px;
  }
  .page-up-left .up-left-info {
    padding: 20px;
  }
  .page-up-left .left-info .info-div{
    margin: 10px 0;
  }
  .page-up-left .left-info .info-label {
    display: inline-block;
    width: 80px;
  }

  .page-up-right {
    flex:1;
    margin-left: 20px;
  }

  .page-down {
    width: 100%;
    margin-top: 20px;
  }

  /deep/.el-table .warning-row {
    background: #f2f2f2;
  }

  /deep/.el-table .success-row {
    background: #ffffff;
  }
  .upleft .box-card {
    width: 800px;
    height: 350px;
    margin-right: 15px;
  }

  .upright .box-card {
    width: 800px;
    height: 350px;

  }

  .leftlower .box-card {
    width: 800px;
    height: 450px;
    margin-right: 15px;
    margin-top: 15px;
  }

  .rightlower .box-card {
    width: 800px;
    height: 450px;
    margin-top: 15px;
  }

  .text {
    font-size: 14px;
  }

  .item {
    margin-bottom: 18px;
  }

  .clearfix:before,
  .clearfix:after {
    display: table;
    content: "";
  }

  .clearfix:after {
    clear: both
  }

  .box-card {
    width: 480px;
  }
</style>
