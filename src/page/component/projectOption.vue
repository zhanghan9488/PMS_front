<template>
  <el-row>
    <!--项目选择-->
    <el-popover
      :visible-arrow="visible"
      :disabled="disabled"
      placement="bottom"
      trigger="click"
    >
      <el-input v-model="query" style="padding-bottom: 5px"/>
      <el-table :data="options" border highlight-current-row @row-click="rowClick">
        <el-table-column label="序号" type="index" width="60"/>
        <el-table-column :show-overflow-tooltip="true" width="300" property="projectName" label="项目名称"/>
        <el-table-column :show-overflow-tooltip="true" :formatter="nameFor" width="100" property="status" label="项目状态"/>
      </el-table>
      <el-input slot="reference" v-model="value" size="mini" filterable placeholder="请选择项目" @focus="getProjectOption"/>
    </el-popover>
  </el-row>
</template>

<script>
import { getProjectOption } from '../../api/projectInfo/projectInfo'
export default {
  name: 'ProjectOption',
  data() {
    return {
      msg: '项目选择项',
      visible: false,
      disabled: false,
      options: [],
      value: this.$store.getters.projectName,
      query: ''
    }
  },
  mounted() {
    this.getProjectOption()
  },
  methods: {
    // 获取项目选择项
    getProjectOption() {
      this.disabled = false
      getProjectOption(1, 10).then(res => {
        const data = res.data.data
        this.options = data.records
        if (this.value === null) {
          this.value = this.options[0].projectName
          this.$store.dispatch('SetProjectId', this.options[0].id)
        }
      })
    },
    rowClick(row) {
      this.$store.dispatch('SetProjectId', row.id)
      this.$store.dispatch('SetProjectName', row.projectName)
      this.value = row.projectName
      this.disabled = true
    },
    // 项目
    nameFor(row) {
      this.$store.dispatch('SetProjectId', row.id)
      this.$store.dispatch('SetProjectName', row.projectName)
    }
  }
}
</script>

<style scoped>

</style>
