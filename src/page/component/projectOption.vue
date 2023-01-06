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
        header-cell-class-name="headerCellClassName"
        @row-click="rowClick"
      >
        <el-table-column label="序号" type="index" width="60"/>
        <el-table-column :show-overflow-tooltip="true" property="projectName" label="项目名称"/>
        <el-table-column :show-overflow-tooltip="true" :formatter="nameFor" width="100" property="projectState" label="项目状态"/>
      </el-table>
      <el-pagination
        v-show="total>0"
        :current-page="queryParams.current"
        :page-sizes="[10,15,20,50]"
        :page-size="queryParams.size"
        :total="total"
        style="float: right"
        layout="total, sizes, prev, pager, next"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
      <el-input slot="reference" v-model="value" size="mini" filterable placeholder="请选择项目" @focus="getProjectOption"/>
    </el-popover>
  </el-row>
</template>

<script>
import { getProjectOption } from '@/api/projectInfo/projectInfo'
import { getDictionary } from '../../api/system/dict'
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
      statusOptions: [],
      total: 0,
      queryParams: {
        size: 10,
        current: 1,
        projectName: ''
      }

    }
  },
  computed: {
    ...mapGetters(['tagWel', 'projectName'])
  },
  watch: {
    projectName(val) {
      this.value = val
    }
  },
  created() {
    this.getDictionary()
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
        if (this.value === null && this.options.length > 0) {
          this.$store.dispatch('SetProjectId', this.options[0].id).then(() => {
            this.value = this.options[0].projectName
            this.$store.dispatch('SetProjectName', this.value)
            this.$store.dispatch('SetPageId', this.options[0].pageId)
          })
        }
        if (this.$store.getters.pageId === null) {
          this.$store.dispatch('SetPageId', this.options[0].pageId)
        }
      })
    },
    getDictionary() {
      getDictionary({ code: 'project_state' }).then(response => {
        this.statusOptions = response.data.data
      })
    },
    rowClick(row) {
      if (row) {
        this.switchProject(row)
        // this.$confirm('确定要切换项目吗？?', {
        //   confirmButtonText: '确定',
        //   cancelButtonText: '取消',
        //   type: 'warning'
        // })
        //   .then(() => {
        //     this.switchProject(row)
        //   })
        //   .then(() => {
        //     this.$message({
        //       type: 'success',
        //       message: '项目切换成功!'
        //     })
        //   })
      }
    },
    // 项目切换
    switchProject(row) {
      this.$store.dispatch('SetProjectId', row.id).then(() => {
        this.$store.dispatch('SetProjectName', row.projectName)
        this.value = row.projectName
        this.$store.dispatch('SetPageId', row.pageId)
        this.$message({
          type: 'success',
          message: '项目切换成功!'
        })
      })
      this.$store.dispatch('GetMenu', row.id).then(data => {
        if (data.length !== 0) {
          this.$router.$avueRouter.formatRoutes(data, true)
        }
      })
      this.disabled = true
    },
    // 项目
    nameFor(row) {
      return this.selectSetDicLabel(this.statusOptions, row.projectState)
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
  .headerCellClassName {
    background-color: #eeeeee!important;
  }
</style>
