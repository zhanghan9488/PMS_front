<template>
  <basic-container>
    <avue-tabs :option="option" @change="handleChange"/>
    <span v-if="type.prop==='tab1'">
      <el-row>
        <el-col>
          <panel-tag label="星标项目"/>
        </el-col>
      </el-row>
    </span>
    <span v-else-if="type.prop==='tab2'">选项卡内容2</span>
  </basic-container>
</template>

<script>

import PanelTag from "./component/panel-tag";
export default {
  name: 'SeniorPanel',
  components: {PanelTag},
  data() {
    return {
      msg: '高管面板',
      type: {},
      option: {
        column: [{
          label: '项目主页',
          prop: 'tab1'
        }, {
          label: '任务详情',
          prop: 'tab2'
        }]
      }
    }
  },
  created() {
    this.type = this.option.column[0]
  },
  methods: {
    handleChange(column) {
      this.type = column
      this.$message.success(JSON.stringify(column))
    }

  }
}
</script>

<style scoped>

</style>
