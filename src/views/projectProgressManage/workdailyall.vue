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
          :span-method="spanMethod"
          @search-change="searchChange"
          @search-reset="searchReset"
          @current-change="currentChange"
          @size-change="sizeChange"
          @refresh-change="refreshChange"
          @on-load="onLoad"
        >
          <template slot-scope="{disabled,size}" slot="projectNameSearch">
            <el-popover
              :disabled="!visible"
              visible-arrow="false"
              placement="bottom"
              trigger="click"
            >
              <el-input v-model="queryParams.projectName" placeholder="请输入项目名称" style="padding-bottom: 5px" @input="getProjectOption(1)"/>
              <el-table
                :data="projectOption"
                border
                min-height="350px"
                height="350px"
                highlight-current-row
                header-cell-class-name="headerCellClassName"
                @row-click="rowClick"
              >
                <el-table-column :show-overflow-tooltip="true" property="projectName" label="项目名称" min-width="350px"/>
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

              <el-input slot="reference" v-model="query.projectName" size="mini" filterable placeholder="项目名称" readonly clearable @focus="getProjectOption"/>
            </el-popover>
          </template>
          <template slot-scope="{disabled,size}" slot="citySearch">
            <el-select v-model="query.city" placeholder="请选择所属地市" clearable>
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
import { getListData, getCityByManagerOption } from '../../api/projectProgress/workdailyall'
import { getProjectOption } from '../../api/projectInfo/projectInfo'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { exportBlob } from '@/api/common'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'

export default {
  name: 'WorkDailyAll',
  data() {
    return {
      msg: '工作日报-全员',
      loading: false,
      buttonLoading: {
        export: false
      },
      page: {
        currentPage: 1,
        pageSize: 10,
      },
      query: {
        projectName: '',
        logDateEnd: this.getDay(),
        logDateStart: this.getDay(),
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
            minWidth: 50
          },
          {
            label: '项目人员',
            prop: 'ownerName',
            minWidth: 80,
            search: true,
            searchSpan: 4,
            searchLabel: '',
            searchLabelWidth: '1px',
            searchPlaceholder: '人员名称'

          },
          {
            label: '所属地市',
            prop: 'city',
            minWidth: 50,
            search: true,
            searchSpan: 4,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '所属地市'
          },
          {
            label: '岗位',
            prop: 'postName',
            minWidth: 70

          },
          {
            label: '项目名称',
            prop: 'projectName',
            minWidth: 100,
            overHidden: true,
            search: true,
            searchSpan: 4,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '项目名称'

          },
          {
            label: '日报信息',

            children: [{
              label: '任务名称',
              prop: 'taskName',
              minWidth: 180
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
              minWidth: 180,
              html: true,
              formatter: (val) => {
                return '<span style="white-space: pre-wrap">' + val.remark + '</span>'
              }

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
            searchSpan: 4,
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
            searchSpan: 4,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择结束日期',
            searchValue: this.getDay()
          }
        ]
      },
      hisCityData: false,
      dictData: [], // 地市
      queryParams: {
        size: 10,
        current: 1,
        projectName: ''
      },
      // 合并列的下标数组
      spanArr: [],
      // 项目查询是否可见
      visible: false,
      projectOption: [],
      total: 0

    }
  },
  mounted() {
    this.getCityOption()
    this.getProjectOption()
  },
  methods: {
    getCityOption() {
      getCityByManagerOption().then(res => {
        this.dictData = res.data.data
        if(this.dictData.length > 0) {
          this.query.city = this.dictData && this.dictData[0].dictValue
        }
        this.hisCityData = true
      })
    },
    getProjectOption(flag) {
      this.visible = true
      if(flag == 1) {
        this.queryParams.current = 1
      }
      getProjectOption(this.queryParams).then(res => { // 和右上角切换项目使用同一个接口
        const data = res.data.data
        this.projectOption = data.records
        this.total = data.total
      })
    },
    handleSizeChange(val) {
      this.queryParams.size = val
      this.getProjectOption()
    },
    handleCurrentChange(val) {
      this.queryParams.current = val
      this.getProjectOption()
    },
    selectionChange(list) {
      this.selectionList = list
    },
    searchReset() {
      this.query = {
        logDateEnd: this.getDay(),
        logDateStart: this.getDay()
      }
      this.onLoad(this.page)
    },
    searchChange(params, done) {
      this.page.currentPage = 1
      this.onLoad(this.page, this.query)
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
      const city = func.toStr(this.query.city)
      const projectName = func.toStr(this.query.projectName)
      this.$confirm('是否导出全员工作日报绩效数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NProgress.start()
        this.buttonLoading.export = true
        exportBlob(`/api/projectTaskDailyLog/projectTaskDailyLog/exportUserLog?${this.website.tokenHeader}=${getToken()}&city=${city}&ownerName=${ownerName}&logDateEnd=${logDateEnd}&logDateStart=${logDateStart}&projectName=${projectName}`).then(res => {
          downloadXls(res.data, `全员工作日报数据表${dateNow()}.xlsx`)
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
      if (columnIndex === 1 || columnIndex === 2 || columnIndex === 3 || columnIndex === 4 || columnIndex === 5) {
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
    },
    rowClick(row) {
      if (row) {
        this.query.projectName = row.projectName
        this.visible = false
      }
    }
  }
}
</script>

<style scoped>

</style>
