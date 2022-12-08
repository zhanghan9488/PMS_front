<template>
    <el-row>
      <el-col>
        <avue-crud
          ref="crud"
          :option="dynamicOption"
          :data="dynamicData"
          :page.sync="dynamicPage"
          @current-change="myCurrentChange"
          @size-change="mySizeChange"
        />
      </el-col>
    </el-row>
</template>

<script>
  import { taskOperationLog } from "../../../api/projectProgress/myTask";

  export default {
        name: "TaskLog",
      props: {
        taskId: {
          type: [Number, String],
          require: true,
          default: () => {
            return {};
          }
        }
      },
      data() {
          return {
            msg: '任务操作日志',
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
      methods: {
        getLogList(dynamicPage) {
          taskOperationLog(dynamicPage.currentPage, dynamicPage.pageSize, dynamicPage.descs, this.taskId).then(res => {
            const data = res.data.data
            this.dynamicData = data.records
            this.dynamicPage.total = data.total
          })
        },
      }
    }
</script>

<style scoped>

</style>
