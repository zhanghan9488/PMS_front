<template>
  <basic-container>
    <avue-tabs :option="option" @change="handleChange"/>
    <span v-if="type.prop==='tab1'">选项卡内容1</span>
    <span v-else-if="type.prop==='tab2'">选项卡内容2</span>
    <span v-else-if="type.prop==='tab3'">选项卡内容3</span>
  </basic-container>
</template>

<script>
export default {
  name: 'SeniorPanel',
  data() {
    return {
      msg: '高管面板',
      type: {},
      option: {
        column: [{
          icon: 'el-icon-info',
          label: '项目主页',
          prop: 'tab1'
        }, {
          icon: 'el-icon-warning',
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
