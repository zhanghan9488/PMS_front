<template>
  <el-row>
    <!--项目选择-->
    <el-popover
      :visible-arrow="visible"
      :disabled="disabled"
      placement="bottom"
      trigger="click"
    >
      <el-input v-model="queryParams.projectName" placeholder="请输入项目名称" style="padding-bottom: 5px" @input="getProjectOption()"/>
      <el-table
        :data="options"
        border
        height="350px"
        highlight-current-row
        @row-click="rowClick"
      >
        <el-table-column label="序号" type="index" width="60"/>
        <el-table-column :show-overflow-tooltip="true" width="300" property="projectName" label="项目名称"/>
        <el-table-column :show-overflow-tooltip="true" :formatter="nameFor" width="100" property="status" label="项目状态"/>
      </el-table>
        <el-pagination
          style="padding-left: 170px"
          v-show="total>0"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="queryParams.current"
          :page-sizes="[8,15,20,50]"
          :page-size="queryParams.size"
          :total="total"
          layout="total, sizes, prev, pager, next"
        >
        </el-pagination>
      <el-input slot="reference" v-model="value" size="mini" filterable placeholder="请选择项目" @focus="getProjectOption"/>
    </el-popover>
  </el-row>
</template>

<script>
import { getProjectOption } from '@/api/projectInfo/projectInfo'
import { getDictionary } from "../../api/system/dict";
import { mapGetters } from 'vuex'
export default {
  name: 'ProjectOption',
  data() {
    return {
      msg: '项目选择项',
      visible: false,
      disabled: false,
      options: [],
      value: this.$store.getters.projectName,
      statusOptions:[],
      total: 0,
      queryParams: {
        size: 8,
        current: 1,
        projectName: '',
      },

    }
  },
  computed: {
    ...mapGetters(['tagWel']),
  },
  created() {
    this.getDictionary()
  },
  mounted() {
    this.getProjectOption()
  },
  methods: {
    // 获取项目选择项
    getProjectOption() {
      this.disabled = false
      getProjectOption(this.queryParams).then(res => {
        const data = res.data.data
        this.options = data.records
        this.total = data.total
        if (this.value === null) {
          this.value = this.options[0].projectName
          this.$store.dispatch('SetProjectId', this.options[0].id)
        }
      })
    },
    getDictionary() {
      getDictionary({ code: 'project_task_state'}).then(response => {
        this.statusOptions = response.data.data
      })
    },
    rowClick(row) {
      if(row) {
        this.$confirm('确定要切换项目吗？?', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.$store.commit('DEL_ALL_TAG')
            this.$router.push({
              path: this.$router.$avueRouter.getPath({
                src: this.tagWel.value
              }),
              query: this.tagWel.query
            })
            this.$store.dispatch('SetProjectId', row.id)
            this.$store.dispatch('SetProjectName', row.projectName)
            this.$store.dispatch("GetMenu", row.id).then(data => {
              if (data.length !== 0) {
                this.$router.$avueRouter.formatRoutes(data, true);
              }
            })
            this.value = row.projectName
            this.disabled = true
          })
          .then(() => {
            this.$message({
              type: 'success',
              message: '项目切换成功!'
            })
          })
      }
    },
    // 项目
    nameFor(row) {
      return this.selectSetName(this.statusOptions, row.status)
    },
    selectSetName(datas, value) {
      var actions = []
      Object.keys(datas).map((key) => {
        if (datas[key].dictKey === ('' +value)) {
          actions.push(datas[key].dictValue)
          return false
        }
      })
      return actions.join('')
    },
    handleSizeChange(val) {
      this.queryParams.size = val
      this.getProjectOption()
    },
    handleCurrentChange(val) {
      this.queryParams.current = val
      this.getProjectOption()
    }
  }
}
</script>

<style scoped>
  .pagination-container {
    background: #fff;
    padding: 32px 16px;
  }
  .pagination-container.hidden {
    display: none;
  }
</style>
