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
                <span class="setProjectStateClass" :style="setProjectStateStyle(upleft.projectStateName)">{{ upleft.projectStateName }}</span>
<!--                <el-tag effect="dark" size="small" >{{ upleft.projectStateName }}</el-tag>-->
              </div>
              <div class="info-div grid-content bg-purple" style="display:flex; flex-direction:row; align-items:center;">
                <span  class="info-label">负责人：</span>
                <el-image
                  style="width: 50px; height: 50px;border-radius: 25px;"
                  :src="upleft.avatar"
                  :fit="cover"></el-image>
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
                <el-progress :text-inside="true" :percentage="upleft.progressRate" :stroke-width="18" color="#67c23a"></el-progress>
              </div>
            </div>
          </div>
        </div>
        <div class="page-up-right">

        </div>
      </div>
      <div class="page-down">
        <el-card>
          <el-tabs v-model="activeName" @tab-click="handleClick" style="margin-top:-23px">
            <el-tab-pane label="我的任务" name="first">
              <span slot="label">
                <span class="span-box">
                  <i class="el-icon-tableware" style="margin-right:5px;"></i>
                  <span>我的任务</span>
                </span>
              </span>
              <template>
                <avue-crud :option="optionDelayTaskList"
                           :table-loading="loadingDelayTaskList"
                           :data="DelayTaskList"
                           :page.sync="pageDelayTask"
                           :cell-style="cellStyle"
                           @cell-click="cellClick"
                           ref="crudDelayList"
                           @on-load="onLoadHomepageProjectTask">
                </avue-crud>
              </template>
            </el-tab-pane>
            <el-tab-pane label="已延迟任务" name="second">
              <template>
                <avue-crud :option="optionDelayList"
                           :table-loading="loadingDelayList"
                           :data="DelayList"
                           :page.sync="pageDelay"
                           :cell-style="cellStyle"
                           @cell-click="cellClick"
                           ref="crudDelayList"
                           @on-load="onLoadHomepageProjectTaskDefer">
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
import * as echarts from "echarts";
import {queryProjectBasicInfo,homepageProjectTask,homepageProjectTaskDefer } from '@/api/taskPanel/personal';
import {mapGetters} from "vuex";
export default {
    data() { //个人主页面板
      return {
        upleft: {
          projectName: '',//项目名称
          projectManagerName: '',//负责人
          avatar: '',//头像
          projectStateName: '',//状态
          planStart: '',//开始时间
          planEnd: '',//结束时间
          progressRate: '',//项目进度
        },
        activeName: 'first',
        DelayTaskList: [],
        DelayList: [],
        pageDelayTask: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        loadingDelayTaskList: true,
        optionDelayTaskList: {
          menu: false,
          // height: '400',
          selection: false,
          addBtn: false,
          column: [
            {label: "任务名称", prop: "taskName", type: "input",fixed: true, minWidth: 150,},
            {label: "状态", prop: "taskStateName", type: "input", minWidth: 100,},
            {label: "优先级", prop: "priorityLevelName", type: "input", minWidth: 100,},
            {label: "计划工数", prop: "planDays", type: "input", minWidth: 100,},
            {label: "计划开始时间", prop: "planBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "计划完成时间", prop: "planEndTimeYMD", type: "input", minWidth: 120,},
            {label: "实际工数", prop: "actualDays", type: "input", minWidth: 120,},
            {label: "实际开始时间", prop: "actualBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "实际完成时间", prop: "actualEndTimeYMD", type: "input", minWidth: 120,},
            {label: "备注", prop: "remark", type: "input", minWidth: 120,},
          ]
        },
        pageDelay: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        loadingDelayList: true,
        optionDelayList: {
          menu: false,
          selection: false,
          addBtn: false,
          column: [
            {label: "任务名称", prop: "taskName", type: "input",fixed: true, minWidth: 150,},
            {label: "状态", prop: "taskStateName", type: "input", minWidth: 100,},
            {label: "优先级", prop: "priorityLevelName", type: "input", minWidth: 100,},
            {label: "计划工数", prop: "planDays", type: "input", minWidth: 100,},
            {label: "计划开始时间", prop: "planBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "计划完成时间", prop: "planEndTimeYMD", type: "input", minWidth: 120,},
            {label: "实际工数", prop: "actualDays", type: "input", minWidth: 120,},
            {label: "实际开始时间", prop: "actualBeginTimeYMD", type: "input", minWidth: 120,},
            {label: "实际完成时间", prop: "actualEndTimeYMD", type: "input", minWidth: 120,},
            {label: "备注", prop: "remark", type: "input", minWidth: 120,},
          ]
        },
      }
    },
    computed: {
      ...mapGetters(['projectId','projectName','userInfo']),
      setProjectStateStyle() {
        return function(projectStateName) {
          if(projectStateName=='正常') {
            return 'background:#58a55c;'
          }else if(projectStateName=='进度延迟'){
            return 'background:rgb(227, 63, 23);'
          }else {
            return 'background:#409EFF;'
          }
        }
      },
    },
    mounted(){
      console.log('this.projectId==>',this.projectId);
      // this.projectId = '1582893041189502978';//测试数据
      this.queryProjectBasicInfo();
    },
    methods: {
      // 行样式 备注
      cellStyle({ column,columnIndex }) {
        if (column.property === 'remark') {
          return {
            color: 'rgb(227, 63, 23)',
          }
        }
        if (columnIndex === 0) {
          return {
            color: '#409EFF',
            cursor: 'pointer'
          }
        }
      },
      // 列表 单元格点击 名称，跳转页面
      cellClick(row, column) {
        if (column.property === 'taskName' || column.property === 'milepostName') {
          let rowId = row.id;
          // let path = '/projectProgressManage/projectAssignTaskList';//指定任务列表 路径
          // this.$router.push({path: path,query:{projectTask: rowId}});
          // this.$router.push({name:'指定任务列表',params:{projectTask: rowId}});

        }
      },
      //获取左上基本信息
      queryProjectBasicInfo() {
        queryProjectBasicInfo(this.projectId).then(res => {
          console.log('左上==>', res);
          let resData = res.data.data;
          this.upleft.avatar = resData.avatar; //头像
          // this.upleft.avatar = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg';//头像
          this.upleft.projectManagerName = resData.projectManagerName; //人名
          this.upleft.projectName = resData.projectName;//项目名称
          this.upleft.projectStateName = resData.projectStateName; //状态
          this.upleft.planStart = resData.planStart; //项目开始时间
          this.upleft.planEnd = resData.planEnd; //项目结束时间
          this.upleft.progressRate = resData.progressRate && parseInt(resData.progressRate*100); //项目进度
          // this.upleft.projectMilepostEntityList = res.data.data.projectMilepostEntityList //进度
        })
      },
        //获取我的任务列表
        onLoadHomepageProjectTask(pageDelayTask, params = {}) {
          this.loadingDelayTaskList = true;
          let obj = { id: this.projectId };
          homepageProjectTask(pageDelayTask.currentPage, pageDelayTask.pageSize, obj).then(res => {
            const data = res.data.data;
            // console.log('res1==>',res);
            this.pageDelayTask.total = data.total;
            // this.DelayTaskList = data.records;
            this.DelayTaskList = data.projectTaskEntity;
            this.loadingDelayTaskList = false;
          });
        },

        //获取已延迟任务列表
        onLoadHomepageProjectTaskDefer(pageDelay, params = {}) {
            this.loadingDelayList = true;
            let obj = { id: this.projectId };
          homepageProjectTaskDefer(pageDelay.currentPage, pageDelay.pageSize, obj).then(res => {
              // console.log('res2==>',res);
              const data = res.data.data;
              this.pageDelay.total = data.total;
              this.DelayList = data;
              this.loadingDelayList = false;
            });
          },

        //elem
        handleClick(tab, event) {
          // console.log(tab, event);
        },
        filterHandler(value, row, column) {
          const property = column['property'];
          return row[property] === value;
        },
        tableRowClassName({row, rowIndex}) {
          // console.log('rowIndex',rowIndex)
          if ((rowIndex&1)===0) {
            return 'warning-row';
          } else{
            return 'success-row';
          }
          return '';
        },
    },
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
