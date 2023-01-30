<template>
  <div>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="projectOption"
      :table-loading="loading"
      :page.sync="page"
      :cell-style="cellStyle"
      @cell-click="cellClick"
      @search-change="searchChange"
      @search-reset="searchReset"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot-scope="{row}" slot="starTarget">
        <icon v-if="row.starTarget === 1" class="el-icon-star-off" @click="handleStar(row)"/>
        <icon v-else class="el-icon-star-on" @click="handleStar(row)"/>
      </template>
      <template slot-scope="{row}" slot="progressRate">
        <el-progress :percentage="(parseInt(row.progressRate * 100))"/>
      </template>
    </avue-crud>

  </div>
</template>

<script>
import { getAllProjectList, getSetStar } from '../../../../api/taskPanel/senior'
import { mapGetters } from "vuex";

export default {
  name: 'AllItems',
  data() {
    return {
      msg: '所有项目',
      page: {
        pageSize: 10,
        currentPage: 1
      },
      query: {
        projectName: ''
      },
      loading: false,
      form: {},
      projectOption: [],
      option: {
        height: 'calc(60vh)',
        tip: false,
        border: true,
        index: false,
        defaultExpandAll: true,
        searchBtnText: '查询',
        searchBtnIcon: 'el-icon-search',
        emptyBtnText: '重置',
        emptyBtnIcon: 'el-icon-refresh-left',
        searchSize: 'mini',
        searchShow: true,
        searchMenuSpan: 10,
        addBtn: false,
        delBtn: false,
        cellBtn: false,
        menu: false,
        column: [
          {
            label: '是否星标',
            prop: 'starTarget',
            type: 'icon'
          },
          {
            label: '项目名称',
            prop: 'projectName',
            search: true,
            width: 200
          },
          {
            label: '计划开始时间',
            prop: 'planStart'
          },
          {
            label: '计划结束时间',
            prop: 'planEnd'
          },
          {
            label: '项目经理',
            prop: 'projectManagerName'
          },
          {
            label: '项目状态',
            prop: 'projectStateName'
          },
          {
            label: '完成度',
            prop: 'progressRate'
          }
        ]
      }
    }
  },
  computed: {
    ...mapGetters([ 'menu']),
  },
  methods: {
    onLoad(page, params = {}) {
      getAllProjectList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.projectOption = data.records
        this.page.total = data.total
      })
    },
    searchReset() {
      this.query = {}
      this.onLoad(this.page)
    },
    searchChange(params, done) {
      this.query = params
      this.page.currentPage = 1
      this.onLoad(this.page, params)
      done()
    },
    currentChange(currentPage) {
      this.page.currentPage = currentPage
    },
    sizeChange(pageSize) {
      this.page.pageSize = pageSize
    },
    refreshChange() {
      this.onLoad(this.page, this.query)
    },
    handleSizeChange(val) {
      this.page.size = val
      this.onLoad(this.page)
    },
    handleCurrentChange(val) {
      this.page.current = val
      this.onLoad(this.page)
    },
    handleStar(item) {
      const text = item.starTarget === 1 ? '设置' : '取消'
      this.$confirm('确定要' + text + '星标项目吗?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(function() {
        if (text === '设置') {
          return getSetStar({ id: item.id, starTarget: 0 })
        } else {
          return getSetStar({ id: item.id, starTarget: 1 })
        }
      }).then(res => {
        this.$message({
          type: 'success',
          message: text + '成功!'
        })
        this.$bus.$emit('sendEvent', text)
        this.onLoad(this.page)
      }).catch(function() {
        item.starTarget = item.starTarget === 0 ? 0 : 1
      })
    },
    // 单元格点击--项目经理
    cellClick(row, column) {
      if (column.property === 'projectName') {
        const path = '/taskPanel/projectManager'// 项目经理面板路径
        if (this.judgeMenu(this.menu, path) === true) {
          this.$store.dispatch('SetProjectId', row.id).then(() => {
            this.$store.dispatch('SetProjectName', row.projectName)
            this.$router.push({ path: path })
          })
        } else {
          this.$message.warning('该用户没有权限，请项目经理授权')
        }
      }
    },
    // 行样式 备注
    cellStyle({ column, columnIndex }) {
      if (column.property === 'projectName') {
        return {
          color: '#409EFF'
        }
      }
    }
  }
}
</script>

<style scoped lang="scss">
 .infinite-list {
    height: 300px;
  }
  .infinite-list-item {
    list-style-type: none;
    padding-top: 25px;
    padding-left: 0;
  }
 .mylabel {
    font-size: 20px !important;

  }
</style>
