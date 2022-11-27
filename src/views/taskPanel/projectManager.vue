<template>
  <basic-container>
    <div class="all">
      <div class="page-up">
        <div class="page-up-left">
          <div class="up-left-head">基本信息</div>
          <div class="up-left-info">
            <div class="left-info">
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
                <div style="width:48%;display: inline-block;">
                  <span>开始时间： {{ upleft.planStart }}</span>
                </div>
                <div style="width: 48%;display: inline-block;">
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
        <div class="page-up-right">
          <div>任务跟踪统计</div>
          <div>
            <div id="chartLineBox" style="width: 100%;height:200px;"/>
          </div>
        </div>
      </div>
      <div class="page-down">
        <el-card>
          <el-tabs v-model="activeName" style="margin-top:-23px" @tab-click="handleTabsClick">
            <el-tab-pane label="已延迟任务" name="first">
              <span slot="label">
                <span class="span-box">
                  <icon class="el-icon-tableware" style="margin-right:5px;"/>
                  <span>已延迟任务</span>
                </span>
              </span>
              <template>
                <avue-crud
                  ref="crudDelayTaskList"
                  v-model="formDelayTask"
                  :option="optionDelayTaskList"
                  :table-loading="loadingDelayTaskList"
                  :data="DelayTaskList"
                  :page.sync="pageDelayTask"
                  :cell-style="cellStyle"
                  @cell-click="cellClick"
                  :before-open="delayTaskBeforeOpen"
                  @current-change="currentChangeDelayTask"
                  @size-change="sizeChangeDelayTask"
                  @refresh-change="refreshChangeDelayTask"
                  @on-load="onLoadDelayTaskList">
                  <template slot="logForm" slot-scope="scope">
                    <avue-crud :option="dynamicOption" :data="dynamicData"/>
                  </template>
                </avue-crud>
              </template>
            </el-tab-pane>
            <el-tab-pane label="已延迟里程碑" name="second">
              <template>
                <avue-crud
                  ref="crudDelayList"
                  v-model="formDelay"
                  :option="optionDelayList"
                  :table-loading="loadingDelayList"
                  :data="DelayList"
                  :page.sync="pageDelay"
                  :cell-style="cellStyle"
                  @cell-click="cellClick"
                  @current-change="currentChangeDelay"
                  @size-change="sizeChangeDelay"
                  @refresh-change="refreshChangeDelay"
                  @on-load="onLoadDelayList"/>
              </template>
            </el-tab-pane>
            <el-tab-pane label="所有任务" name="third">
              <span slot="label">
                <span class="span-box">
                  <span>所有任务</span>
                </span>
              </span>
              <template>
                <avue-crud
                  ref="crudAllList"
                  v-model="formAllTask"
                  :option="optionAllTaskList"
                  :table-loading="loadingAllTaskList"
                  :data="AllTaskList"
                  :page.sync="pageAllTask"
                  :cell-style="cellStyle"
                  @cell-click="cellAllClick"
                  :before-open="allBeforeOpen"
                  @current-change="currentChangeAllTask"
                  @size-change="sizeChangeAllTask"
                  @refresh-change="refreshChangeAllTask"
                  @on-load="onLoadAllTaskList">
                  <template slot="logForm" slot-scope="scope">
                    <avue-crud :option="dynamicOption" :data="dynamicData"/>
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
import * as echarts from 'echarts'
import { queryProjectBasicInfo, queryCurrentDelayTaskList, queryCurrentDelayList, queryAlProjectProgress, queryAllTaskList } from '@/api/taskPanel/projectManager'
import { mapGetters } from 'vuex'
import { update } from '../../api/projectProgress/myTask'
import { getEndDate } from '../../api/projectProgress/projectTaskMaintain'
import { taskOperationLog } from "../../api/projectProgress/myTask"

export default {
  data() { // 项目经理面板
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
      /*
      * 已延迟任务
      * */
      DelayTaskList: [],
      pageDelayTask: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      loadingDelayTaskList: true,
      formDelayTask: {},
      optionDelayTaskList: {
        menu: false,
        // height: '400',
        selection: false,
        addBtn: false,
        labelWidth: 120,
        delBtn: false,
        editBtn: false,
        menuWidth: 100,
        dialogWidth: '80%',
        column: [
          /* {label: "任务名称", prop: "taskName", type: "input",fixed: true, minWidth: 150,},
            {label: "状态", prop: "taskStateName", type: "input", minWidth: 100,},
            {label: "优先级", prop: "priorityLevelName", type: "input", minWidth: 100,},
            {label: "计划工数", prop: "planDays", type: "input", minWidth: 100,},
            {label: "计划开始时间", prop: "planBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "计划完成时间", prop: "planEndTimeYMD", type: "input", minWidth: 120,},
            {label: "实际工数", prop: "actualDays", type: "input", minWidth: 120,},
            {label: "实际开始时间", prop: "actualBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "实际完成时间", prop: "actualEndTimeYMD", type: "input", minWidth: 120,},
            {label: "备注", prop: "remark", type: "input", minWidth: 120,},*/
          {
            label: '任务名称',
            prop: 'taskName',
            minWidth: 150,
            searchPlaceholder: '请输入任务名称',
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
            label: '状态',
            prop: 'taskState',
            type: 'select',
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
            minWidth: 80,
            order: 14,
            rules: [{
              required: true,
              message: '优先级不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '负责人',
            prop: 'ownerName',
            minWidth: 100
          },
          {
            label: '计划工数',
            prop: 'planDays',
            minWidth: 100,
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
            },
            {
              pattern: /^\d+(\.\d+)?$/,
              message: '计划工数大于等于0',
              trigger: 'blur'
            }
            ]
          },
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'date',
            cell: true,
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            minWidth: 120,
            order: 9,
            // pickerOptions: {
            //   disabledDate(time) {
            //     return time.getTime() < Date.now() - 8.64e7
            //   }
            // },
            blur: ({ value, column }) => {
              if (this.formDelayTask.planBeginTime !== '' &&
                  this.formDelayTask.planBeginTime !== null &&
                  this.formDelayTask.planDays !== '' &&
                  this.formDelayTask.planDays !== null) {
                getEndDate(this.formDelayTask.planBeginTime, this.formDelayTask.planDays).then(res => {
                  this.formDelayTask.planEndTime = res.data.data
                  const planEndTimecolumn = this.findObject(this.option.column, 'planEndTime')
                  planEndTimecolumn.value = res.data.data
                })
              }
            }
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
            minWidth: 150,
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
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            minWidth: 150,
            order: 6
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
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
          {
            label: '实际进度率%',
            prop: 'actualProgressRate',
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            minWidth: 100,
            order: 5,
            formatter: (val, value, label) => {
              return parseInt(value * 100)
            }
          },
          { label: '备注', prop: 'remark', type: 'textarea', minWidth: 120, span: 24 },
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
      /*
      * 已延迟里程碑
      * */
      DelayList: [],
      pageDelay: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      loadingDelayList: true,
      formDelay: {},
      optionDelayList: {
        menu: false,
        selection: false,
        addBtn: false,
        column: [
          { label: '里程碑名称', prop: 'milepostName', fixed: true, type: 'input', minWidth: 150 },
          // {label: "状态", prop: "milepostStateName", type: "input", minWidth: 100,},
          {
            label: '状态',
            prop: 'milepostState',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=milepost_state',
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
          {
            label: '负责人',
            prop: 'ownerName',
            minWidth: 100,
            hide: true
          },
          // {label: "计划开始时间", prop: "planStartYMD", type: "input", minWidth: 120,},
          // {label: "计划完成时间", prop: "planEndYMD", type: "input", minWidth: 120,},
          {
            label: '计划开始时间',
            prop: 'planStart',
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
            prop: 'planEnd',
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
          { label: '备注', prop: 'remark', type: 'input', minWidth: 120 }
        ]
      },
      alProjectProgressData: [], // 任务追踪
      /*
      * 所有任务配置
      * */
      AllTaskList: [],
      pageAllTask: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      loadingAllTaskList: false,
      formAllTask: {},
      optionAllTaskList: {
        menu: false,
        // height: '400',
        selection: false,
        addBtn: false,
        labelWidth: 120,
        delBtn: false,
        editBtn: false,
        menuWidth: 100,
        dialogWidth: '80%',
        column: [
          /* {label: "任务名称", prop: "taskName", type: "input",fixed: true, minWidth: 150,},
            {label: "状态", prop: "taskStateName", type: "input", minWidth: 100,},
            {label: "优先级", prop: "priorityLevelName", type: "input", minWidth: 100,},
            {label: "计划工数", prop: "planDays", type: "input", minWidth: 100,},
            {label: "计划开始时间", prop: "planBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "计划完成时间", prop: "planEndTimeYMD", type: "input", minWidth: 120,},
            {label: "实际工数", prop: "actualDays", type: "input", minWidth: 120,},
            {label: "实际开始时间", prop: "actualBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "实际完成时间", prop: "actualEndTimeYMD", type: "input", minWidth: 120,},
            {label: "备注", prop: "remark", type: "input", minWidth: 120,},*/
          {
            label: '任务名称',
            prop: 'taskName',
            minWidth: 150,
            searchPlaceholder: '请输入任务名称',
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
            label: '状态',
            prop: 'taskState',
            type: 'select',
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
            minWidth: 80,
            order: 14,
            rules: [{
              required: true,
              message: '优先级不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '负责人',
            prop: 'ownerName',
            minWidth: 100
          },
          {
            label: '计划工数',
            prop: 'planDays',
            minWidth: 100,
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
            },
            {
              pattern: /^\d+(\.\d+)?$/,
              message: '计划工数大于等于0',
              trigger: 'blur'
            }
            ]
          },
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'date',
            cell: true,
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            minWidth: 120,
            order: 9,
            // pickerOptions: {
            //   disabledDate(time) {
            //     return time.getTime() < Date.now() - 8.64e7
            //   }
            // },
            blur: ({ value, column }) => {
              if (this.formDelayTask.planBeginTime !== '' &&
                  this.formDelayTask.planBeginTime !== null &&
                  this.formDelayTask.planDays !== '' &&
                  this.formDelayTask.planDays !== null) {
                getEndDate(this.formDelayTask.planBeginTime, this.formDelayTask.planDays).then(res => {
                  this.formDelayTask.planEndTime = res.data.data
                  const planEndTimeColumn = this.findObject(this.option.column, 'planEndTime')
                  planEndTimeColumn.value = res.data.data
                })
              }
            }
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
            minWidth: 150,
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
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            minWidth: 150,
            order: 6
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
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
          {
            label: '实际进度率%',
            prop: 'actualProgressRate',
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            minWidth: 100,
            order: 5,
            formatter: (val, value, label) => {
              return parseInt(((value) * 100))
            }
          },
          // { label: '备注', prop: 'remark', type: 'textarea', minWidth: 120, minRow: 2, span: 24 }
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
      this.queryProjectBasicInfo()// 获取基本信息
      this.queryAlProjectProgress()// 任务跟踪统计
      this.onLoadDelayTaskList(this.pageDelayTask)// 已延迟任务加分页
      this.onLoadDelayList(this.pageDelay)// 已延迟里程碑加分页
      this.onLoadAllTaskList(this.pageAllTask) // 所有任务
    },
    '$route'() {
      console.log('route')
    }
  },
  mounted() {
    console.log('this.projectId==>', this.projectId)
    if (this.projectId) {
      this.queryProjectBasicInfo()// 获取基本信息
      this.queryAlProjectProgress()// 任务跟踪统计
    }
  },
  methods: {
    // 行样式 备注
    cellStyle({ column, columnIndex }) {
      if (column.property === 'remark') {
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
    // 已延迟任务
    cellClick(row, column) {
      if (column.property === 'taskName') {
        this.$refs.crudDelayTaskList.rowView(row)
      }
    },
    // 已延迟里程碑
    cellDelayClick(row, column) {
      if (column.property === 'taskName') {
        this.$refs.crudDelayList.rowView(row)
      }
    },
    // 所有任务
    cellAllClick(row, column) {
      if (column.property === 'taskName') {
        this.$refs.crudAllList.rowView(row)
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
        this.upleft.progressRate = resData.progressRate && parseInt(resData.progressRate) // 项目进度
      })
    },
    // 任务跟踪统计
    queryAlProjectProgress() {
      queryAlProjectProgress(this.projectId).then(res => {
        const resData = res.data.data
        this.alProjectProgressData = resData
        const xData = []
        const seriesDataPlan = []
        const seriesDataActual = []
        const legendData = ['实际完成总工数', '计划完成总工数']
        let rotate = 0
        this.alProjectProgressData.map(item => {
          xData.push(item.progressDate)
          seriesDataPlan.push(item.planComplete)
          seriesDataActual.push(item.actualComplete)
        })
        if (xData.length>5) {
          rotate = 30
        }
        this.setData(xData, legendData, seriesDataPlan, seriesDataActual, rotate)
      })
    },
    // 任务完成统计
    setData(xData, legendData, seriesDataPlan, seriesDataActual, rotate) {
      const echartData = document.getElementById('chartLineBox')
      const myEchart = echarts.init(echartData)
      let myEchartoption
      myEchartoption = {
        color: ['#0093FF', '#58a55c'],
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          show: true,
          data: legendData,
          textStyle: {
            // color: '#ffffff',
            fontSize: 10
          },
          x: 'center',
          y: 'top'
        },
        grid: {
          left: '4%',
          right: '4%',
          // top: '30%',
          bottom: '2%',
          // height: '80%',
          containLabel: true
        },
        xAxis: {
          show: true,
          type: 'category',
          boundaryGap: false,
          data: xData,
          axisLabel: { // x轴文字的配置
            show: true,
            interval: 0, // 使x轴坐标全都显示
            rotate: rotate, // x轴文字倾斜角度
            textStyle: {
              // color: '#fff'
            }
          },
          nameTextStyle: { // 坐标轴名称的文字样式
            color: '#0093FF'
          },
          axisLine: { // 坐标轴轴线相关设置。
            lineStyle: {
              color: '#0093FF'
            }
          }
        },

        yAxis: {
          type: 'value',
          smooth: true, //
          axisLabel: { // y轴文字的配置
            show: true,
            textStyle: {
              // color: '#fff'
            }
          }
        },
        lineStyle: {
          // color: '#0093FF'
        },
        series: [
          {
            name: '计划完成总工数',
            type: 'line',
            smooth: true,
            data: seriesDataPlan
          },
          {
            name: '实际完成总工数',
            type: 'line',
            smooth: true,
            data: seriesDataActual
          }
        ]
      }
      setTimeout(function() {
        myEchartoption && myEchart.setOption(myEchartoption)
      }, 400)
    },
    // 更新1
    rowUpdateTask(row, index, done, loading) {
      row.projectId = this.projectId // 项目id
      update(row).then((res) => {
        this.onLoadDelayTaskList(this.pageDelayTask)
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
      this.onLoadDelayTaskList(this.pageDelayTask)
    },
    // 已延迟任务加分页
    onLoadDelayTaskList(pageDelayTask, params = {}) {
      this.loadingDelayTaskList = true
      const obj = { projectId: this.projectId }
      queryCurrentDelayTaskList(pageDelayTask.currentPage, pageDelayTask.pageSize, obj).then(res => {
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
      update(row).then((res) => {
        this.onLoadDelayList(this.pageDelay)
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
      this.onLoadDelayList(this.pageDelay)
    },
    // 已延迟里程碑加分页
    onLoadDelayList(pageDelay, params = {}) {
      this.loadingDelayList = true
      const obj = { projectId: this.projectId }
      queryCurrentDelayList(pageDelay.currentPage, pageDelay.pageSize, obj).then(res => {
        const data = res.data.data
        this.pageDelay.total = data.total
        this.DelayList = data.records
        this.loadingDelayList = false
      })
    },

    // elem
    filterHandler(value, row, column) {
      const property = column['property']
      return row[property] === value
    },
    filterHandlerOne(value, row, column) {
      const property = column['property']
      return row[property] === value
    },
    /* 所有任务方法--zhanghan
    * */
    onLoadAllTaskList(pageDelay, params = {}) {
      this.loadingAllTaskList = true
      const obj = { projectId: this.projectId }
      queryAllTaskList(pageDelay.currentPage, pageDelay.pageSize, obj).then(res => {
        const data = res.data.data
        this.pageAllTask.total = data.total
        this.AllTaskList = data.records
        this.AllTaskList.forEach(item => {
          item.actualProgressRate = parseInt(((item.actualProgressRate) * 100))
        })
        this.loadingAllTaskList = false
      })
    },
    currentChangeAllTask(currentPage) {
      this.pageAllTask.currentPage = currentPage
    },
    sizeChangeAllTask(pageSize) {
      this.pageAllTask.pageSize = pageSize
    },
    refreshChangeAllTask() {
      this.onLoadAllTaskList(this.pageAllTask)
    },
    // 点击tabs出发
    handleTabsClick(tab, event) {
      console.log(tab)
      if(tab.name == 'first') {
        this.onLoadDelayTaskList(this.pageDelayTask)
      } else if (tab.name == 'second') {
        this.onLoadDelayList(this.pageDelay)
      } else {
        this.onLoadAllTaskList(this.pageAllTask)
      }

    },
    // 已延迟任务编辑框打开
    delayTaskBeforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 切换tab时，重置分页
        this.getLogList(this.dynamicPage, this.formDelayTask.id)
      }
      done()
    },
    // 所有任务编辑框打开
    allBeforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 切换tab时，重置分页
        this.getLogList(this.dynamicPage, this.formAllTask.id)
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
    * 所有任务-操作日志分页
    * */
    myCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage, this.formAllTask.id)
    },
    mySizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage, this.formAllTask.id)
    },
    /*
    * 已延迟-操作日志分页
    * */
    delayCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage, this.formDelayTask.id)
    },
    delaySizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage, this.formDelayTask.id)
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
    /*text-align: right;*/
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
