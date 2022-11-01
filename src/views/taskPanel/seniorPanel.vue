<template>
  <basic-container>
    <el-row :gutter="8">
      <el-col :span="12">
        <el-card>
          <div slot="header" class="clearfix">
            <panel-tag label="星标项目"/>
          </div>
          <star-project/>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <div slot="header" class="clearfix">
            <panel-tag label="人员概览"/>
          </div>
          <personnel-overview/>
        </el-card>

      </el-col>
    </el-row>
    <el-row :gutter="8">
      <el-col :span="24">
        <el-card>
          <div slot="header" class="clearfix">
            <panel-tag label="所有项目"/>
          </div>
          <all-items/>
        </el-card>
      </el-col>
    </el-row>
  </basic-container>
</template>

<script>

import PanelTag from './component/panel-tag'
import StarProject from './component/senior/starProject'
import PersonnelOverview from './component/senior/personnelOverview'
import AllItems from './component/senior/allItems'
export default {
  name: 'SeniorPanel',
  components: { AllItems, PersonnelOverview, StarProject, PanelTag },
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
