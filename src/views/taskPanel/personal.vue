<template>
  <basic-container>
    <div class="all">

      <div class="page-up">
        <div class="page-up-left">
          <div class="up-left-head">任务进度绩效统计
            <!-- <span>11</span> -->
          </div>
          <div class="up-left-info">
            <div class="left-info">
              <!-- <div class="info-div grid-content bg-purple">
                <span class="info-label">项目名称：</span>
                <span>{{ upleft.projectName }}</span>
              </div> -->
              <!-- <div class="info-div grid-content bg-purple">
                <span class="info-label">状态：</span>
                <span v-if="upleft.projectStateName" :style="setProjectStateStyle(upleft.projectStateName)" class="setProjectStateClass">{{ upleft.projectStateName }}</span>
              </div> -->
              <div class="info-div grid-content bg-purple" style="display:flex; flex-direction:row; align-items:center;">
                <span class="info-label">人员姓名：</span>
                <el-image
                  v-if="upleft.avatar"
                  :src="upleft.avatar"
                  style="width: 50px;margin-left: 10px; height: 50px;border-radius: 25px;"
                  fit="cover"/>
                <span style="margin-left: 20px;">{{ upleft.projectManagerName }}</span>
              </div>
              <div class="info-div">
                <div style="width: 100%;display: inline-block">
                  <span>统计周期： &nbsp;&nbsp;&nbsp;<i class="el-icon-date"/>&nbsp;{{ upleft.planStart }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ~ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class="el-icon-date"/>&nbsp;{{ upleft.planEnd }}</span>
                </div>
                <div style="width: 48%;display: inline-block">
                  <span/>
                </div>
              </div>
              <div class="info-div">
                <el-row :gutter="20">
                  <el-col :span="8"><div class="grid-content bg-purple" style="display:flex">
                    <span style="width:25px; height:25px; background:#24d2d3;border-radius:50%"/>
                    <span style="margin-left:5px;margin-top: 2px;">计划工作量：{{ upleft.projectNum }}</span>
                  </div></el-col>
                  <el-col :span="8"><div class="grid-content bg-purple" style="display:flex">
                    <span style="width:25px; height:25px; background:#fec03d;border-radius:50%"/>
                    <span style="margin-left:5px;margin-top: 2px;">实际工作量：{{ upleft.practicalNum }}</span>
                  </div></el-col>
                  <el-col :span="8"><div class="grid-content bg-purple" style="display:flex">
                    <span style="width:25px; height:25px; background:#52c1f5;border-radius:50%"/>
                    <span style="margin-left:5px;margin-top: 2px;">出勤时间：{{ upleft.attendanceTime }}</span>
                  </div></el-col>
                </el-row>
              </div>
            </div>
          </div>
        </div>
        <div class="page-up-right">
          <div class="up-left-head">任务驳回统计</div>
          <div class="up-left-info">
            <div class="left-info">

              <div class="info-div">
                <div style="width: 48%;display: inline-block">
                  <span style="position:absolute;top:80px;left: 20px;">统计周期： <i class="el-icon-date"/>&nbsp;{{ upleft.planStart }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ~ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class="el-icon-date"/>&nbsp;{{ upleft.planEnd }}</span>
                </div>
                <!-- <div style="width: 48%;display: inline-block">
                  <span> </span>
                </div> -->
              </div>

              <div style="margin-left:20px;margin-top: 70px;">
                <template>
                  <el-table
                    :header-cell-style="{background:'#d9ecff',color:'#252525'}"
                    :data="tableData"
                    style="width: 100%">
                    <el-table-column
                      prop="submitCount"
                      label="完成任务提交次数"
                      align="center"
                      width="150"/>
                    <el-table-column label="驳回统计" align="center">
                      <el-table-column
                        prop="rejectCount"
                        label="总计"
                        align="center"
                        width="120"/>
                      <el-table-column
                        prop="rejectAllCount"
                        label="全返工"
                        align="center"
                        width="120"/>
                      <el-table-column
                        prop="rejectHalfCount"
                        label="半返工"
                        align="center"
                        width="120"/>
                      <el-table-column
                        prop="fixCount"
                        label="部分修正"
                        align="center"
                        width="120"/>

                    </el-table-column>
                    <el-table-column
                      prop="rejectionRate"
                      align="center"
                      label="驳回率"
                      width="125"/>
                    </el-table-column>
                  </el-table>
                </template>
              </div>
            </div>
          </div>
        </div>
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
                <my-task ref="myTask"/>
              </template>
            </el-tab-pane>
            <el-tab-pane label="已延迟任务" name="second">
              <template>
                <delay-task ref="delayTask" />
              </template>
            </el-tab-pane>
            <el-tab-pane label="我的缺陷" name="third">
              <template>
                <my-defect ref="myDefect"/>
              </template>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </div>
    </div>
  </basic-container>
</template>

<script>
import { queryProjectBasicInfo, getPerformanceStatistics, getRejectList } from '@/api/taskPanel/personal'
import { mapGetters } from 'vuex'
import MyTask from './component/personal/mytask'
import DelayTask from './component/personal/delaytask'
import MyDefect from './component/personal/mydefect'
export default {
  components: { MyDefect, DelayTask, MyTask },
  data() { // 个人主页面板
    return {
      upleft: {
        projectName: '', // 项目名称
        projectManagerName: '', // 负责人
        avatar: '', // 头像
        projectStateName: '', // 状态
        planStart: '', // 开始时间
        planEnd: '', // 结束时间
        progressRate: '', // 项目进度
        projectNum: '', // 计划工作量
        practicalNum: '', // 实际工作量
        attendanceTime: ''// 出勤时间
      },
      page: {
        pageSize: 10,
        currentPage: 1
      },
      query: {
        projectId: this.$store.getters.projectId
        // defectState: 0
      },
      form: {},
      activeName: 'first',
      DelayList: [],
      tableData: [{
        submitCount: '', // 提交次数
        rejectCount: ' ', // 驳回数
        rejectAllCount: ' ', // 全返工数
        rejectHalfCount: ' ', // 半数返工
        fixCount: ' ', // 部分修改数
        rejectionRate: '' // 驳回率
      }],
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
      /*
       * 我的缺陷
       * */
      pageDefect: {
        pageSize: 10,
        currentPage: 1
      },
      defectData: [],
      option: {
        delBtn: false,
        selection: false,
        addBtn: false,
        editBtn: false,
        dialogWidth: '70%',
        labelWidth: 120,
        menuWidth: 100,
        column: [
          {
            label: '缺陷概要',
            prop: 'defectSummary',
            labelWidth: 120,
            minWidth: 120,
            overHidden: true,
            maxlength: 50,
            searchPlaceholder: '请输入缺陷概要',
            searchLabel: '',
            searchLabelWidth: '1px',
            disabled: true
          },
          {
            label: '缺陷状态',
            prop: 'defectState',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 70,
            dicFormatter: (res) => {
              res.data.map(e => {
                if (e.dictKey != 1 && e.dictKey != 2) {
                  e.disabled = true
                }
              })
              return res.data
            }
          },
          {
            label: '优先级',
            prop: 'priority',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=priority',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 70,
            disabled: true
            // dicFormatter: (res) => {
            //   return res.data.filter(e => e.dictKey == 1 || e.dictKey == 2)
            // }
          },
          {
            label: '关联任务名称',
            prop: 'taskName',
            labelWidth: 120,
            minWidth: 120,
            overHidden: true,
            disabled: true
          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            type: 'select',
            minWidth: 70,
            overHidden: true,
            dicData: [],
            // disabled: true,
            props: {
              label: 'realName',
              value: 'userId'
            }
          },
          {
            label: '测试阶段',
            prop: 'testPhase',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=test_phase',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 60,
            disabled: true
          },
          {
            label: '缺陷分类',
            prop: 'defectClassification',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_classification',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 70,
            disabled: true
          },
          {
            label: '缺陷级别',
            prop: 'defectLevel',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_level',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 100,
            disabled: true
          },
          {
            label: '检出人',
            prop: 'checkId',
            labelWidth: 120,
            minWidth: 150,
            type: 'select',
            dicData: [],
            props: {
              label: 'realName',
              value: 'userId'
            },
            clearable: false,
            disabled: true

          },
          {
            label: '检出日期',
            prop: 'checkTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            minWidth: 100,
            clearable: false,
            disabled: true
          },
          {
            label: '处理情况',
            prop: 'dealDesc',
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
            label: '缺陷详细描述',
            prop: 'defectDesc',
            labelWidth: 120,
            order: 0,
            disabled: true,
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
            hide: true,
            span: 24
          },
          {
            labelWidth: 120,
            label: '操作日志',
            prop: 'log',
            span: 24,
            hide: true,
            addDisplay: false,
            formslot: true
          }
        ]
      },
      row: {}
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
      console.log(val)
      this.query.projectId = val
      if (val) {
        this.queryProjectBasicInfo()// 获取基本信息
        this.getPerformanceStatistics() // 获取绩效
        this.getRejectList() // 驳回
      }
    },
    '$route'() {
      console.log('route')
    }
  },
  mounted() {
    this.upleft.planStart = this.timeThree()[0]
    this.upleft.planEnd = this.timeThree()[1]
    // this.$router.go(0);
    if (this.query.projectId) {
      this.queryProjectBasicInfo()
      this.getPerformanceStatistics()
      this.getRejectList()
    }
  },
  methods: {
    // 获取左上基本信息
    queryProjectBasicInfo() {
      console.log(this.timeThree())
      queryProjectBasicInfo(this.projectId).then(res => {
        // const resData = res.data.data

        // this.upleft.projectManagerName = resData.projectManagerName // 人名
        // this.upleft.projectName = resData.projectName// 项目名称
        // this.upleft.projectStateName = resData.projectStateName // 状态
        // this.upleft.progressRate = resData.progressRate && parseInt(resData.progressRate * 100) // 项目进度
      })
    },
    // 获取左上绩效统计信息
    getPerformanceStatistics() {
      const queryStartDate = this.timeThree()[0] + ' ' + '00:00:00'
      const queryEndDate = this.timeThree()[1] + ' ' + '00:00:00'
      // projectNum:'', //计划工作量
      //   practicalNum:'',//实际工作量
      //   attendanceTime:'',//出勤时间
      getPerformanceStatistics(queryStartDate, queryEndDate, this.projectId).then(res => {
        this.upleft.avatar = res.data.data.avatar // 头像
        this.upleft.projectManagerName = res.data.data.ownerName
        this.upleft.practicalNum = res.data.data.actualWorkload
        this.upleft.projectNum = res.data.data.planWorkload
        this.upleft.attendanceTime = res.data.data.actualManDay
        console.log('绩效信息', res)
      })
    },
    // 获取右上角的驳回
    getRejectList() {
      const queryStartDate = this.timeThree()[0] + ' ' + '00:00:00'
      const queryEndDate = this.timeThree()[1] + ' ' + '00:00:00'
      getRejectList(queryStartDate, queryEndDate, this.projectId).then(res => {
        // console.log('驳回',res)
        this.tableData[0].submitCount = res.data.data.submitCount
        this.tableData[0].rejectCount = res.data.data.rejectCount
        this.tableData[0].rejectAllCount = res.data.data.rejectAllCount
        this.tableData[0].rejectHalfCount = res.data.data.rejectHalfCount
        this.tableData[0].fixCount = res.data.data.fixCount
        this.tableData[0].rejectionRate = res.data.data.rejectionRate
      })
    },
    // 获取系统所在日期月份的开始和结束
    timeThree() {
      // 当天
      let thatDay = ''
      // 当月第一天
      let oneDayTime = ''
      // 当月最后一天
      let zDay = ''
      const date = new Date()
      let curr_date = date.getDate()
      let curr_month = date.getMonth() + 1
      let curr_year = date.getFullYear()
      String(curr_month).length < 2 ? (curr_month = '0' + curr_month) : curr_month
      String(curr_date).length < 2 ? (curr_date = '0' + curr_date) : curr_date
      thatDay = curr_year + '-' + curr_month + '-' + curr_date

      String(curr_year).length < 2 ? (curr_year = '0' + curr_year) : curr_year
      var m = date.getMonth() + 1
      String(m).length < 2
        ? (m = '0' + m)
        : m
      var d = '01'
      oneDayTime = curr_year + '-' + m + '-' + d
      // 结束时间
      var currentMonth = date.getMonth()
      var nextMonth = ++currentMonth
      var nextMonthFirstDay = new Date(date.getFullYear(), nextMonth, 1)
      var oneDay = 1000 * 60 * 60 * 24
      var date1 = new Date(nextMonthFirstDay - oneDay)
      var yy = date1.getFullYear()
      String(yy).length < 2
        ? (yy = '0' + yy)
        : yy
      var mm = date1.getMonth() + 1
      String(mm).length < 2
        ? (mm = '0' + mm)
        : mm
      var dd = date1.getDate()
      String(dd).length < 2
        ? (dd = '0' + dd)
        : dd
      zDay = yy + '-' + mm + '-' + dd

      return [oneDayTime, zDay]
    },
    filterHandler(value, row, column) {
      const property = column['property']
      return row[property] === value
    },
    // 点击tabs出发
    handleTabsClick(tab, event) {
      const page = {
        pageSize: 10,
        currentPage: 1,
        total: 0
      }
      if (tab.name == 'first') {
        this.$refs.myTask.onLoad(page)
      } else if (tab.name == 'second') {
        this.$refs.delayTask.onLoad(page)
      } else {
        this.$refs.myDefect.onLoad(page)
      }
    }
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
    margin: 28px 0;
  }
  .page-up-left .left-info .info-label {
    display: inline-block;
    width: 80px;
  }

  .page-up-right {
    position: relative;
    flex:1;
    border: 1px solid #ccc;
    margin-left: 20px;
  }
  .page-up-right .up-left-head {
    box-sizing: border-box;
    font-size: 18px;
    border-bottom: 1px solid #ccc;
    width: 100%;
    height: 40px;
    line-height: 40px;
    font-weight: bolder;
    padding-left: 20px;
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
