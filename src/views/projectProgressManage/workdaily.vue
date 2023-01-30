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
          :span-method="spanMethod"
          @search-change="searchChange"
          @search-reset="searchReset"
          @current-change="currentChange"
          @size-change="sizeChange"
          @refresh-change="refreshChange"
          @on-load="onLoad"
        >
          <template slot-scope="{type,size,row}" slot="menu">
            <el-button icon="el-icon-check" :size="size" v-if="!scope.row.editing">自定义菜单按钮</el-button>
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
import { getListData } from '../../api/projectProgress/workdaily'
import { mapGetters } from 'vuex'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { exportBlob } from '@/api/common'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'

export default {
  name: 'WorkDaily',
  data() {
    return {
      msg: '工作日报-项目',
      loading: false,
      buttonLoading: {
        export: false
      },
      page: {
        currentPage: 1,
        pageSize: 10,
      },
      query: {
        projectId: this.$store.getters.projectId,
        logDateEnd: this.getDay(),
        logDateStart: this.getDay()
      },
      form: {},
      data: [],
      option: {
        height: 'calc(65vh - 20px)',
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
        align: 'center',
        addBtn: false,
        menu: false,
        column: [
          {
            label: '日期',
            prop: 'logDate',
            minWidth: 50,
          },
          {
            label: '项目人员',
            prop: 'ownerName',
            minWidth: 80,
            search: true,
            searchLabel: '',
            searchLabelWidth: '1px',
            searchPlaceholder: '人员名称'

          },
          {
            label: '所属地市',
            prop: 'city',
            minWidth: 50,
          },
          {
            label: '岗位',
            prop: 'postName',
            minWidth: 70,

          },
          {
            label: '日报信息',

            children: [{
              label: '任务名称',
              prop: 'taskName',
              minWidth: 150,
            },
            {
              label: '进度率%',
              prop: 'progressRate',
              minWidth: 50,
              formatter: (val, value, label) => {
                return this.NumberMu(value, 100)
              }
            },
            {
              label: '任务处理状况',
              prop: 'remark',
              html: true,
              minWidth: 150,
              formatter: (val) => {
                return '<span style="white-space: pre-wrap">' + val.remark + '</span>'
              },
            }
            ]
          },
          {
            label: '',
            prop: 'logDateStart',
            type: 'date',
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            hide: true,
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择开始日期',
            searchValue: this.getDay()

          },
          {
            label: '',
            prop: 'logDateEnd',
            type: 'date',
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            hide: true,
            search: true,
            searchSpan: 5,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择结束日期',
            searchValue: this.getDay()
          }
        ]
      },
      // 合并列的下标数组
      spanArr: []

    }
  },
  computed: {
    ...mapGetters(['projectId','projectName']),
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
        projectId: this.projectId,
        logDateEnd: this.getDay(),
        logDateStart: this.getDay()
      }
      this.onLoad(this.page)
    },
    searchChange(params, done) {
      this.query = params
      this.query.projectId = this.projectId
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
        this.getSpanArray(this.data)
      })
    },
    // 导出
    rowExport() {
      const logDateEnd = func.toStr(this.query.logDateEnd)
      const logDateStart = func.toStr(this.query.logDateStart)
      const ownerName = func.toStr(this.query.ownerName)
      const projectId = func.toStr(this.query.projectId)
      this.$confirm('是否导出项目工作日报数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NProgress.start()
        this.buttonLoading.export = true
        exportBlob(`/api/projectTaskDailyLog/projectTaskDailyLog/exportProjectLog?${this.website.tokenHeader}=${getToken()}&ownerName=${ownerName}&logDateEnd=${logDateEnd}&logDateStart=${logDateStart}&projectId=${projectId}`).then(res => {
          downloadXls(res.data, this.projectName + `项目工作日报数据表${dateNow()}.xlsx`)
          NProgress.done()
          this.buttonLoading.export = false
        }).catch(() => {
          this.buttonLoading.export = false
        })
      })
    },
    /* 当前日期
    * dates为数字类型，0代表今日,-1代表昨日，1代表明日，
    * 返回yyyy-mm-dd格式字符串，dates不传默认代表今日。
    * */
    getDay(dates) {
      const dd = new Date()
      const n = dates || 0
      dd.setDate(dd.getDate() + n)
      const y = dd.getFullYear()
      let m = dd.getMonth() + 1
      let d = dd.getDate()
      m = m < 10 ? '0' + m : m
      d = d < 10 ? '0' + d : d
      const day = y + '-' + m + '-' + d
      return day
    },
    spanMethod({ row, column, rowIndex, columnIndex }) {
      const _row = this.spanArr[rowIndex]
      const _col = _row > 0 ? 1 : 0
      if (columnIndex === 1 || columnIndex === 2 || columnIndex === 3 || columnIndex === 4) {
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    // 处理数据--合并列
    getSpanArray(data) {
      this.spanArr = []
      let pos = 0
      for (let i = 0; i < data.length; i++) {
        if (i === 0) {
          this.spanArr.push(1)
          pos = 0
        } else {
          // 判断当前元素与上一个元素是否相同  inAccessCode（批次字段）
          if (data[i].logDate == data[i - 1].logDate &&
              data[i].ownerId == data[i - 1].ownerId &&
             data[i].projectId == data[i - 1].projectId) {
            this.spanArr[pos] += 1
            this.spanArr.push(0)
          } else {
            this.spanArr.push(1)
            pos = i
          }
        }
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
