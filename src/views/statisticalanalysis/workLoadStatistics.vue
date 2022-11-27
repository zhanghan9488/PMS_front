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
        >
          <template slot-scope="{row}" slot="menuLeft">
            <el-button :loading="buttonLoading.export" type="primary" size="mini" icon="el-icon-download" @click="rowExport(row)">导出</el-button>
          </template>
        </avue-crud>
      </el-col>
    </el-row>

  </basic-container>
</template>

<script>
import { getWorkLoadList } from '../../api/statisticalanalysis/worlLoadStatistics'
import { tenantValue } from "../../api/system/tenant"
import { mapGetters } from 'vuex'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { exportBlob } from '@/api/common'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'
export default {
  name: 'WorkLoadStatistics',
  data() {
    return {
      msg: '项目进度绩效',
      loading: false,
      buttonLoading: {
        export: false
      },
      page: {
        pageSize: 10,
        currentPage: 1
      },
      query: {
        // queryEndDate:  new Date().getDay() > this.assessmentDate? this.getMonth(0, this.assessmentDate, 'e') : this.getMonth(-1, this.assessmentDate, 'e'),
        // queryStartDate: new Date().getDay() > this.assessmentDate? this.getMonth(-1, this.assessmentDate, 'e') : this.getMonth(-2, this.assessmentDate, 'e'),
        queryEndDate: '',
        queryStartDate: '',
        queryAffiliatingArea: '',
        queryOwnerName: '',
        queryProjectId: this.$store.getters.projectId
      },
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
            label: '',
            prop: 'queryAffiliatingArea',
            hide: true,
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请输入地市名称'
          },
          {
            label: '项目人员',
            prop: 'ownerName',
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请输入人员名称'
          },
          {
            label: '所属地市',
            prop: 'affiliatingArea',
            display: false

          },
          {
            label: '计划工作量',
            prop: 'planWorkload',
            display: false

          },
          {
            label: '实际工作量',
            prop: 'actualWorkload',
            display: false

          },
          {
            label: '实际工数',
            prop: 'actualManDay',
            display: false,
            hide: true

          },
          {
            label: '',
            prop: 'queryStartDate',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            hide: true,
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择开始日期',

          },
          {
            label: '',
            prop: 'queryEndDate',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            hide: true,
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择结束日期',
            pickerOptions: {
              disabledDate: this.disabledDate
            }

          }
        ]
      },
      // 考核日期
      assessmentDate: 15,
    }
  },
  computed: {
    ...mapGetters(['projectId', 'projectName']),
    $route: function() {
      this.$store.dispatch('SetHide', true)
    }
  },
  watch: {
    projectId(val) {
      if (val) {
        this.query.queryProjectId = val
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
        queryEndDate: '',
        queryStartDate: ''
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
    // 获取数据
    onLoad(page, params = {}) {
      this.loading = true
      getWorkLoadList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.loading = false
      }).catch(() =>{
        this.loading = false
      })
    },
    // 导出
    rowExport() {
      const queryEndDate = func.toStr(this.query.queryEndDate)
      const queryStartDate = func.toStr(this.query.queryStartDate)
      const queryAffiliatingArea = func.toStr(this.query.queryAffiliatingArea)
      const queryOwnerName = func.toStr(this.query.ownerName)
      const queryProjectId = func.toStr(this.projectId)
      this.$confirm('是否导出项目进度绩效数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NProgress.start()
        this.buttonLoading.export = true
        exportBlob(`/api/blade-taskWorkload/taskWorkload/exportUserWorkload?${this.website.tokenHeader}=${getToken()}&queryAffiliatingArea=${queryAffiliatingArea}&queryOwnerName=${queryOwnerName}&queryProjectId=${queryProjectId}&queryEndDate=${queryEndDate}&queryStartDate=${queryStartDate}`).then(res => {
          downloadXls(res.data, this.projectName + `项目进度绩效数据表${dateNow()}.xlsx`)
          NProgress.done()
          this.buttonLoading.export = false
        }).catch(() => {
          this.buttonLoading.export = false
        })
      })
    },
    getAssessmentDate() {
      tenantValue({ assessment: 'date' }).then(res =>{
        this.assessmentDate = res.data.paramValue
      })
    },
    /*
    * 查询考核月，以15日为节点（参数设置），当前日期小于15，查询上上个月-上月，大于15日，查询上月-当月
    * months 0当月 -1上月 -2上上月
    * date 考核节点
    * type s为开始日期  e为结束日期
    * */
    getMonth(months, date, type) {
      const d = new Date()
      let year = d.getFullYear()
      let month = d.getMonth() + 1
      let day = ''
      if (Math.abs(months) > 12) {
        months = months % 12
      }
      if (months != 0) {
        if (month + months > 12) {
          year++
          month = (month + months) % 12
        } else if (month + months < 1) {
          year--
          month = 12 + month + months
        } else {
          month = month + months
        }
      }
      if (type == 's') {
        day = date
      }

      if (type == 'e') {
        day = date - 1
      }
      month = month < 10 ? '0' + month : month
      let checkMonth = year + '-' + month + '-' + day
      console.log(checkMonth, 'checkMonth')
      return checkMonth
    },
    // 结束时间限制
    disabledDate(time) {
      if (this.query.queryStartDate) {
        return time.getTime() < Date.parse(this.query.queryStartDate)
      }
    },
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
}
</script>

<style scoped>

</style>
