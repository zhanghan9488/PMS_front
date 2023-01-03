<template>
  <basic-container>
    <el-row>
      <el-col>
        <avue-crud
          v-if="hisCityData"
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
          <template slot-scope="{disabled,size}" slot="affiliatingAreaSearch">
            <el-select v-model="query.queryAffiliatingArea" placeholder="请选择所属地市" clearable>
              <el-option
                v-for="item in dictData"
                :key="item.dictValue"
                :label="item.dictValue"
                :value="item.dictValue"/>
            </el-select>
          </template>
          <template slot-scope="{row}" slot="menuLeft">
            <el-button :loading="buttonLoading.export" type="primary" size="mini" icon="el-icon-download" @click="rowExport(row)">导出</el-button>
          </template>
        </avue-crud>
      </el-col>
    </el-row>

  </basic-container>
</template>

<script>
import { getWorkLoadList } from '../../api/statisticalanalysis/workloadall'
import { getCityByManagerOption } from '../../api/projectProgress/workdailyall'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { exportBlob } from '@/api/common'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'
export default {
  name: 'WorkLoadAll',
  data() {
    return {
      msg: '全员进度绩效',
      loading: false,
      buttonLoading: {
        export: false
      },
      page: {
        pageSize: 10,
        currentPage: 1
      },
      query: {
        queryEndDate: this.getMonth('e', this.getCurrentMonth()),
        queryStartDate: this.getMonth('s', this.getCurrentMonth()),
        monthDate: this.getCurrentMonth(),
        queryAffiliatingArea: '',
        queryOwnerName: ''
      },
      form: {},
      data: [],
      option: {
        height: 'calc(63vh - 20px)',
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
            display: false,
            search: true,
            searchSpan: 4,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '所属地市'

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
            prop: 'monthDate',
            type: 'month',
            format: 'yyyy-MM',
            valueFormat: 'yyyy-MM',
            hide: true,
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择月份',
            change: ({ column, value }) => {
              if (value) {
                this.query.queryEndDate = this.getMonth('e', value)
                this.query.queryStartDate = this.getMonth('s', value)
              }
            }
          }
        ]
      },
      hisCityData: false,
      dictData: [] // 地市
    }
  },
  created() {
    this.getCityOption()
  },
  methods: {
    getCityOption() {
      getCityByManagerOption().then(res => {
        this.dictData = res.data.data
        if(this.dictData.length > 0) {
          this.query.queryAffiliatingArea = this.dictData[0].dictValue
        }
        this.hisCityData = true
      })
    },
    selectionChange(list) {
      this.selectionList = list
    },
    searchReset() {
      this.query = {
        queryEndDate: '',
        queryStartDate: ''
      }
      this.onLoad(this.page)
    },
    searchChange(params, done) {
      this.query = params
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
      console.log(this.query, 'this.query')
      getWorkLoadList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.loading = false
      }).catch(() => {
        this.loading = false
      })
    },
    // 导出
    rowExport() {
      const queryEndDate = func.toStr(this.query.queryEndDate)
      const queryStartDate = func.toStr(this.query.queryStartDate)
      const queryAffiliatingArea = func.toStr(this.query.queryAffiliatingArea)
      const queryOwnerName = func.toStr(this.query.ownerName)
      this.$confirm('是否导出全员进度绩效数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NProgress.start()
        this.buttonLoading.export = true
        exportBlob(`/api/blade-taskWorkload/taskWorkload/exportUserWorkloadAllMan?${this.website.tokenHeader}=${getToken()}&queryAffiliatingArea=${queryAffiliatingArea}&queryOwnerName=${queryOwnerName}&queryEndDate=${queryEndDate}&queryStartDate=${queryStartDate}`).then(res => {
          downloadXls(res.data, `全员进度绩效数据表${dateNow()}.xlsx`)
          NProgress.done()
          this.buttonLoading.export = false
        }).catch(() => {
          this.buttonLoading.export = false
        })
      })
    },
    // 当月
    getCurrentMonth() {
      const d = new Date()
      const year = d.getFullYear()
      let month = d.getMonth() + 1
      month = month < 10 ? '0' + month : month
      return year + '-' + month
    },
    /*
       * 查询考核月
       * type为字符串类型，有两种选择，"s"代表开始,"e"代表结束
       * months为数字类型，年月
       * */
    getMonth(type, months) {
      const year = months.substring(0, 4)
      const month = months.substring(5, 7)
      const firstday = '-' + '01'
      let lastday = ''
      if (month == '01' || month == '03' || month == '05' || month == '07' || month == '08' || month == '10' || month == '12') {
        lastday = '-' + 31
      } else if (month == '02') {
        if ((year % 4 == 0 && year % 100 != 0) || (year % 100 == 0 && year % 400 == 0)) {
          lastday = '-' + 29
        } else {
          lastday = '-' + 28
        }
      } else {
        lastday = '-' + 30
      }
      var day = ''
      if (type == 's') {
        day = firstday
      } else {
        day = lastday
      }
      return months + day + ' 00:00:00'
    },
    // 结束时间限制
    disabledDate(time) {
      if (this.query.queryStartDate) {
        return time.getTime() < Date.parse(this.query.queryStartDate)
      }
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
