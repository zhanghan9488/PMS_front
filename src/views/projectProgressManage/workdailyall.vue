<template>
  <basic-container>
    <el-row>
      <el-col>
        <avue-crud
          ref="crud"
          v-model="form"
          :option="option"
          :data="data"
          :table-loading="loading"
          :page.sync="page"
          :search.sync="query"
          @search-change="searchChange"
          @search-reset="searchReset"
          @current-change="currentChange"
          @size-change="sizeChange"
          @refresh-change="refreshChange"
          @on-load="onLoad"
        />
      </el-col>
    </el-row>

  </basic-container>
</template>

<script>
  import { getListData } from '../../api/projectProgress/workdaily'
  import { mapGetters } from 'vuex'

  export default {
    name: 'WorkDailyAll',
    data() {
      return {
        msg: '工作日报-全员',
        loading: false,
        page: {
          currentPage: 1,
          pageSize: 10
        },
        query: {},
        form: {},
        data: [],
        option: {
          height: 'calc(70vh)',
          tip: false,
          border: true,
          index: true,
          indexLabel: '序号',
          indexWidth: '80',
          defaultExpandAll: true,
          searchBtnText: '查询',
          searchBtnIcon: 'el-icon-search',
          emptyBtnText: '重置',
          emptyBtnIcon: 'el-icon-refresh-left',
          searchSize: 'mini',
          searchShow: true,
          searchMenuSpan: 3,
          addBtn: false,
          menu: false,
          column: [

            {
              label: '部门',
              prop: 'affiliatingArea',
              display: false

            },
            {
              label: '人员',
              prop: 'affiliatingArea',
              display: false

            },
            {
              label: '所属地市',
              prop: 'affiliatingArea',
              display: false

            },
            {
              label: '岗位',
              prop: 'affiliatingArea',
              display: false

            },
            {
              label: '日期',
              prop: 'planWorkload',
              display: false

            },
            {
              label: '内容',
              prop: 'actualWorkload',
              display: false

            }
          ]
        }

      }
    },
    computed: {
      ...mapGetters(['projectId']),
      $route: function() {
        this.$store.dispatch('SetHide', true)
      }
    },
    watch: {
      projectId(val) {
        if (val) {
          this.query.projectId = val
          this.onLoad(this.page, this.query)
        }
      },
      '$route'() {
        console.log('route')
      }
    },
    methods: {
      selectionChange(list) {
        this.selectionList = list
      },
      searchReset() {
        this.query = {
          queryProjectId: this.projectId,
          queryEndDate: this.getMonday('e'),
          queryStartDate: this.getMonday('s')
        }
        this.onLoad(this.page)
      },
      searchChange(params, done) {
        this.query = params
        this.query.queryProjectId = this.projectId
        this.query.queryOwnerName = this.query.ownerName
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
      onLoad(page, params = {}) {
        this.loading = true
        this.loading = false
        getListData(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data
          this.page.total = data.total
          this.data = data.records
          this.loading = false
        })
      }
    },
    beforeRouteLeave(to, form, next) {
      this.$store.dispatch('SetHide', false)
      next()
    }
  }
</script>

<style scoped>

</style>
