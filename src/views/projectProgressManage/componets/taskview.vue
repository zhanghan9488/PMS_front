<template>
    <el-row>
      <el-col>
        <group-tag label="基本信息" style="padding-bottom: 10px"/>
        <el-descriptions class="margin-top" :column="3" :size="size">
          <el-descriptions-item label="任务名称">{{ form.taskName }}</el-descriptions-item>
          <el-descriptions-item label="编号">{{ form.taskNo }}</el-descriptions-item>
          <el-descriptions-item label="任务类型">{{ form.taskName }}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ form.taskName }}</el-descriptions-item>
          <el-descriptions-item label="优先级">{{ form.taskName }}</el-descriptions-item>
        </el-descriptions>
      </el-col>

      <el-col>
        <group-tag label="进度信息" style="padding-bottom: 10px"/>
      </el-col>
    </el-row>
</template>

<script>
    import GroupTag from "./group-tag";
    import { getProjectDetail } from "../../../api/projectProgress/ProjectTaskView";
    export default {
        name: "TaskView",
      components: {GroupTag},
      props: {
        taskId: {
          type: [String, Number],
          default: () => ''
        }
      },
      data() {
          return {
            msg: '任务查看详情',
            form: {},
          }
      },
      methods: {
          getTaskView() {
            getProjectDetail(this.taskId).then(res => {
              this.form = res.data
            })
          }
      }
    }
</script>

<style scoped>

</style>
