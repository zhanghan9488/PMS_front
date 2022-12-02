<template>
    <el-row>
      <el-col>
        <group-tag label="基本信息"/>
        <el-descriptions class="margin-top" :labelStyle="labelStyle" :column="3">
          <el-descriptions-item label="任务名称">{{ form.taskName }}</el-descriptions-item>
          <el-descriptions-item label="编号">{{ form.taskNo }}</el-descriptions-item>
          <el-descriptions-item label="任务类型">{{ form.taskTypeName}}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ form.taskStateName}}</el-descriptions-item>
          <el-descriptions-item label="优先级">{{ form.priorityLevel}}</el-descriptions-item>
          <el-descriptions-item label="负责人">{{ form.ownerName }}</el-descriptions-item>
          <el-descriptions-item label="所属地">{{ form.cityValue }}</el-descriptions-item>
          <el-descriptions-item label="父节点任务名称">{{ form.parentTaskName  }}</el-descriptions-item>
          <el-descriptions-item label="前置任务">{{ form.preTaskName}}</el-descriptions-item>
          <el-descriptions-item label="关联需求">{{ form.demandIdName }}</el-descriptions-item>
          <el-descriptions-item label="关联里程碑">{{ form.milepostName}}</el-descriptions-item>
        </el-descriptions>
        <el-descriptions class="margin-top" :labelStyle="{'font-weight': 'bold','padding-left': '40px' }" :column="1" direction="vertical">
          <el-descriptions-item label="内容描述">
            <el-col>
              <AvueUeditor v-model="form.remark" :disabled="true"/>
            </el-col>
          </el-descriptions-item>
        </el-descriptions>
      </el-col>

       <el-col>
        <group-tag label="进度信息"/>
        <el-descriptions class="margin-top" :labelStyle="labelStyle" :column="3">
          <el-descriptions-item label="计划开始时间">{{ form.planBeginTime }}</el-descriptions-item>
          <el-descriptions-item label="计划结束时间">{{ form.planEndTime }}</el-descriptions-item>
          <el-descriptions-item label="计划工数">{{ form.planDays }}</el-descriptions-item>
          <el-descriptions-item label="实际开始时间">{{ form.actualBeginTime }}</el-descriptions-item>
          <el-descriptions-item label="实际结束时间">{{ form.actualEndTime }}</el-descriptions-item>
          <el-descriptions-item label="实际工数">{{ form.actualDays }}</el-descriptions-item>
          <el-descriptions-item label="实际进度率">
            <el-input size="mini" type="text" v-model="form.actualProgressRate">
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
          :page.sync="dynamicPage"
          @current-change="allCurrentChange"
          @size-change="allSizeChange" ></avue-crud>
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
        <avue-form v-model="form1" :option="option1" @submit="handleSubmit"></avue-form>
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
    import GroupTag from "./group-tag";
    import { getTaskDetail } from "../../../api/projectProgress/ProjectTaskView"
    import { taskOperationLog } from "../../../api/projectProgress/myTask";
    import { getToExamine } from "../../../api/projectProgress/ProjectTaskView"


    export default {
        name: "TaskViewSh",
      components: {GroupTag},
      props: {
        taskId: {
          type: [String, Number],
          require: true,
          default: () => ''
        }
      },
      data() {
          return {
           
            form:{ auditState:'',
            auditContent:'',
            auditUserId:'',
            auditTime:'',
            actualProgressRate:'',
            rejectType:''
          },
            textarea:'',
            msg: '任务查看详情',
            form: {},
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
            option1:{
              // submitBtn:false,
              // emptyBtn:false,
              menuPosition:'right',
              span:8,
              column:[
                {
                  label:"审核备注",
                  prop:"auditContent",
                  type:'textarea',
                  span:24,
                  minRows:3,
                  maxRows:5,
                },
                {
                  label:"审核人",
                  prop:"createUserName",
                  type:'input',
                  span:8,
                  disabled:true,
                },
                {
                  label:'驳回时间',
                  prop:'auditTime',
                  type:"date",
                  span:8,
                  pickerOptions: {
                  disabledDate(time) {
                 return time.getTime() < Date.now();
                    },
                  },
                },
                {
                  label:'驳回类型',
                  prop:'rejectType',
                  type:"select",
                  span:8,
                  dicUrl:"/api/blade-system/dict/dictionary?code=project_task_reject_type",
                  // dicMethod: 'post',
                  props: {
                    label: 'dictValue',
                    value: 'dictKey'
                  }
                },
                {
                  label:'审核状态',
                  prop:'auditState',
                  span:8,
                  type:"select",
                  span:8,
                  dicData:[{
                    label:'未提交',
                    value:0
                   },{
                    label:'带审核',
                    value:1
                   },{
                    label:'通过',
                    value:2
                   },{
                    label:'驳回',
                    value:3
                   },],
                  value:3,
                  hide:true,
                  display:false,
                }
              ]
            },
            logData: [],
            logOption: {
              height: 'calc(40vh)',
              tip: false,
              border: true,
              index: true,
              indexLabel:'序号',
              selection: false,
              searchShow: false,
              addBtn: false,
              delBtn: false,
              cellBtn: false,
              menu: false,
              column: [
                {
                  label: '操作类型',
                  prop: 'taskTypeName'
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
                  label:'操作人',
                  prop:'createUserName',
                },
                {
                  label: '时间',
                  prop: 'createTime',
                  type: 'date',
                  format: 'yyyy-MM-dd',
                  overHidden: true
                }
              ]
            }
          }
      },
      methods: {
        handleSubmit(formName){

           formName={
            auditState:this.form.auditState,
            auditContent:this.form.auditContent,
            auditUserId:this.form.createUserName,
            auditTime:this.form.auditTime,
            actualProgressRate:this.form.actualProgressRate,
            rejectType:this.form.rejectType
          }
          getToExamine(formName).then(()=>{
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            this.dialogFormInitItem = false
          }, error => {
            window.console.log(error)
          })
      },
  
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
