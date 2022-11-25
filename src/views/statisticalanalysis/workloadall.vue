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
  import { getWorkLoadList} from "../../api/statisticalanalysis/workloadall"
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
          queryEndDate: this.getMonday('e'),
          queryStartDate: this.getMonday('s'),
          queryAffiliatingArea: '',
          queryOwnerName: '',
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
              dataType: 'string',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              hide: true,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请选择开始日期',
              searchValue: this.getMonday('s')

            },
            {
              label: '',
              prop: 'queryEndDate',
              type: 'date',
              dataType: 'string',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              hide: true,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请选择结束日期',
              searchValue: this.getMonday('e'),
              pickerOptions: {
                disabledDate: this.disabledDate
              }
            }
          ]
        }
      }
    },
    methods: {
      selectionChange(list) {
        this.selectionList = list
      },
      searchReset() {
        this.query = {
          queryEndDate: this.getMonday('e'),
          queryStartDate: this.getMonday('s')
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
        getWorkLoadList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data
          this.page.total = data.total
          this.data = data.records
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
      /*
      * 获取本周日期
      * type为字符串类型 "s"代表开始,"e"代表结束，
      * dates为数字类型，不传或0代表本周，-1代表上周，1代表下周
      * */
      getMonday(type, dates) {
        var now = new Date()
        var nowTime = now.getTime()
        var dd
        var day = now.getDay()
        var longTime = 24 * 60 * 60 * 1000
        var n = longTime * 7 * (dates || 0)
        if (type == 's') {
          dd = nowTime - (day - 1) * longTime + n
        }

        if (type == 'e') {
          dd = nowTime + (7 - day) * longTime + n
        }

        dd = new Date(dd)
        var y = dd.getFullYear()
        var m = dd.getMonth() + 1
        var d = dd.getDate()
        m = m < 10 ? '0' + m : m
        d = d < 10 ? '0' + d : d
        day = y + '-' + m + '-' + d + ' 00:00:00'
        return day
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
