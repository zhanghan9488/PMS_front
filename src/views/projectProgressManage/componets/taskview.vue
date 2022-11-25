<template>
    <el-row>
      <el-col>
        <group-tag label="基本信息" style="padding-bottom: 10px"/>
        <el-descriptions class="margin-top" :column="3" :size="size">
          <el-descriptions-item label="任务名称">{{ form.taskName }}</el-descriptions-item>
          <el-descriptions-item label="编号">{{ form.taskNo }}</el-descriptions-item>
          <el-descriptions-item label="任务类型">{{ form.taskType }}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ form.taskState }}</el-descriptions-item>
          <el-descriptions-item label="优先级">{{ form.priorityLevel }}</el-descriptions-item>
          <el-descriptions-item label="负责人">{{ form.ownerId }}</el-descriptions-item>
          <el-descriptions-item label="所属地">{{ form.taskName }}</el-descriptions-item>
          <el-descriptions-item label="父节点任务名称">{{ form.parentId }}</el-descriptions-item>
          <el-descriptions-item label="前置任务">{{ form.preTaskId }}</el-descriptions-item>
          <el-descriptions-item label="关联需求">{{ form.demandId }}</el-descriptions-item>
          <el-descriptions-item label="关联里程碑">{{ form.milepostId }}</el-descriptions-item>
        </el-descriptions>
        <el-descriptions class="margin-top" :column="1" :size="size" label-position="top">

          <el-descriptions-item label="内容描述">{{ form.taskName }}</el-descriptions-item>
         
        </el-descriptions>
      </el-col>

      <el-col>
        <group-tag label="进度信息" style="padding-bottom: 10px"/>
        <el-descriptions class="margin-top" :column="3" :size="size">
          <el-descriptions-item label="计划开始时间">{{ form.planBeginTime }}</el-descriptions-item>
          <el-descriptions-item label="计划结束时间">{{ form.planEndTime }}</el-descriptions-item>
          <el-descriptions-item label="计划工数">{{ form.planDays }}</el-descriptions-item>
          <el-descriptions-item label="实际开始时间">{{ form.actualBeginTime }}</el-descriptions-item>
          <el-descriptions-item label="实际结束时间">{{ form.actualEndTime }}</el-descriptions-item>
          <el-descriptions-item label="实际工数">{{ form.actualDays }}</el-descriptions-item>
          <el-descriptions-item label="实际进度率">{{ form.actualProgressRate }}</el-descriptions-item>

        </el-descriptions>
      </el-col>

      <el-col>
        <group-tag label="操作记录" style="padding-bottom: 10px"/>
        <avue-crud :data="data1" :option="option1" ></avue-crud>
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
            option:{
              addBtn:false,
              menu:false,
              column:[
                {
                  label:"操作类型",
                  prop:""
                }
              ]
            }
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
