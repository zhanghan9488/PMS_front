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
          <el-descriptions-item label="前置任务">{{ form.preTaskName }}</el-descriptions-item>
          <el-descriptions-item label="关联需求">{{ form.demandName }}</el-descriptions-item>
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
          <el-descriptions-item label="计划开始时间">{{ form.planBeginTime.substring(0,10) }}</el-descriptions-item>
          <el-descriptions-item label="计划结束时间">{{ form.planEndTime.substring(0,10) }}</el-descriptions-item>
          <el-descriptions-item label="计划工数">{{ form.planDays}}</el-descriptions-item>
          <el-descriptions-item label="实际开始时间">{{ form.actualBeginTime.substring(0,10) }}</el-descriptions-item>
          <el-descriptions-item label="实际结束时间">{{ form.actualEndTime.substring(0,10) }}</el-descriptions-item>
          <el-descriptions-item label="实际工数">{{ form.actualDays }}</el-descriptions-item>
          <el-descriptions-item label="实际进度率">{{ NumberMu(Number(form.actualProgressRate), 100) }}%</el-descriptions-item>
        </el-descriptions>
      </el-col>
      <el-col>
        <el-tabs v-model="activeName" @tab-click="handleClick">
          <el-tab-pane name="first">
            <span slot="label"><group-tag label="操作记录" style="padding-bottom: 10px"/></span>
            <avue-crud
              :data="logData"
              :option="logOption"
              :page.sync="logPage"
              @current-change="allCurrentChange"
              @size-change="allSizeChange" ></avue-crud>
          </el-tab-pane>
          <el-tab-pane name="second">
            <span slot="label"><group-tag label="Git提交记录" style="padding-bottom: 10px"/></span>
            <avue-crud
              :data="gitData"
              :option="gitOption"
              :page.sync="gitPage"
              @current-change="gitCurrentChange"
              @size-change="gitSizeChange"
              :cell-style="cellStyle"
              @cell-click="cellClick"
            ></avue-crud>
          </el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>
</template>

<script>
    import GroupTag from "./group-tag";
    import { getTaskDetail } from "../../../api/projectProgress/ProjectTaskView"
    import { taskOperationLog } from "../../../api/projectProgress/myTask";
    import { getGitCommitList } from "../../../api/projectInfo/gitInfo";
    import { mapGetters } from 'vuex'

    export default {
        name: "TaskView",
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
            msg: '任务查看详情',
            form: {},
            labelStyle: {
             'font-weight': 'bold',
             'min-width': '100px',
             'text-align': 'right'

        },
            activeName: 'first',
            logPage: {
              pageSize: 10,
              currentPage: 1,
              descs: 'id'
            },
            logData: [],
            logOption: {
              height: 'calc(40vh)',
              tip: false,
              indexLabel:'序号',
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
                  label:'操作人',
                  prop:'createUserName',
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
                  format: 'yyyy-MM-dd HH:mm:ss',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true
                }
              ]
            },
            gitData: [],
            gitPage: {
              pageSize: 10,
              currentPage: 1,
            },
            gitOption: {
              height: 'calc(40vh)',
              tip: false,
              indexLabel:'序号',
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
                  label: 'gitlab提交标题',
                  prop: 'commitTitle',
                  minWidth: 150,
                  overHidden: true,
                },
                {
                  minWidth: 260,
                  label: '提交内容描述',
                  prop: 'commitMessage',
                  overHidden: true,
                },
                {
                  label:'提交代码行数',
                  prop:'commitTotalRows',
                  minWidth: 100,
                  overHidden: true,
                },
                {
                  minWidth: 260,
                  label: 'gitlab网页Url',
                  prop: 'gitWebUrl',
                  overHidden: true,
                },
                {
                  minWidth: 80,
                  label: '提交人',
                  prop: 'committerName',
                },
                {
                  minWidth: 110,
                  label: '提交人邮箱',
                  prop: 'committerEmail',
                },
                {
                  label: '提交时间',
                  prop: 'committedDate',
                  type: 'date',
                  format: 'yyyy-MM-dd HH:mm:ss',
                  valueFormat: 'yyyy-MM-dd HH:mm:ss',
                  overHidden: true,
                  minWidth: 120,
                }
              ]

            }
          }
      },
      computed: {
        ...mapGetters(['permission', 'projectId']),
      },
      methods: {
          getTaskView() {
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
        allCurrentChange(currentPage) {
          this.logPage.currentPage = currentPage
          this.getLogList(this.logPage)
        },
        allSizeChange(pageSize) {
          this.logPage.pageSize = pageSize
          this.getLogList(this.logPage)
        },
        handleClick(tab) {
            if(tab.name == 'first') {
              this.getLogData()
            } else if(tab.name == 'second') {
              this.getGitData()
            }
        },
        getGitData() {
          const params = {
            taskNo: this.form.taskNo,
            pmsProjectId: this.projectId
          }
          getGitCommitList(this.gitPage.currentPage, this.gitPage.pageSize,  Object.assign(params)).then(res => {
            const data = res.data.data
            this.gitData = data.records
            this.gitPage.total = data.total
          })
        },
        gitCurrentChange(currentPage) {
          this.gitPage.currentPage = currentPage
          this.getGitData(this.logPage)
        },
        gitSizeChange(pageSize) {
          this.gitPage.pageSize = pageSize
          this.getGitData(this.logPage)
        },
        //行样式
        cellStyle({ column, columnIndex }) {
          if (column.property === "gitWebUrl") {
            return {
              color: "#409EFF",
            };
          }
        },
        cellClick(row, column) {
          if (column.property === "gitWebUrl") {
            // this.$refs.crud.rowView(row)
            window.open(
              row.gitWebUrl
            );
          }
        },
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
