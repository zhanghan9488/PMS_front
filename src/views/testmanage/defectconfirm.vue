<template>
  <basic-container>
    <avue-tabs :option="tabOption" @change="handleTabChange"/>
    <span v-if="type.prop==='tab1'">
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
            :before-open="beforeOpen"
            @row-update="rowUpdate"
            @search-change="searchChange"
            @search-reset="searchReset"
            @current-change="currentChange"
            @size-change="sizeChange"
            @refresh-change="refreshChange"
            @on-load="onLoad"
          >
            <template slot="menu" slot-scope="{row,size,type,index}">
              <el-button size="mini" type="text" icon="el-icon-edit" @click="handleEdit(row,row.index)">确认</el-button>
            </template>
            <template slot="logForm" slot-scope="scope">
              <avue-crud
                :option="dynamicOption"
                :data="dynamicData"
                :page.sync="dynamicPage"
                @current-change="logCurrentChange"
                @size-change="logSizeChange"
              />
            </template>
          </avue-crud>
        </el-col>
      </el-row>

    </span>
    <span v-else-if="type.prop==='tab2'">
      <avue-crud
        ref="crud"
        v-model="form"
        :option="option"
        :data="data"
        :table-loading="loading"
        :page.sync="page"
        :before-open="beforeOpen"
        @row-update="rowUpdate"
        @search-change="searchChange"
        @search-reset="searchReset"
        @current-change="currentChange"
        @size-change="sizeChange"
        @refresh-change="refreshChange"
        @on-load="onLoad"
      >
        <template slot="menu" slot-scope="{row,size,type,index}">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleView(row,row.index)">查看</el-button>
          <el-button v-if="row.defectState == 2" size="mini" type="text" icon="el-icon-edit" @click="handleEdit(row,row.index)">确认</el-button>
        </template>
        <template slot="logForm" slot-scope="scope">
          <avue-crud
            :option="dynamicOption"
            :data="dynamicData"
            :page.sync="dynamicPage"
            @current-change="logCurrentChange"
            @size-change="logSizeChange"
          />
        </template>
      </avue-crud>
    </span>
  </basic-container>
</template>

<script>
import { getList, update } from '../../api/testmanage/defectconfirm'
import { getSelectedPersonnel } from '../../api/projectInforManage/projectPersonnelManage'
import { defectLog, getDetail } from '../../api/testmanage/defectmanage'
import { mapGetters } from 'vuex'

export default {
  name: 'MyDefect',
  data() {
    return {
      msg: '缺陷确认',
      type: {},
      tabOption: {
        column: [{
          label: '未确认',
          prop: 'tab1'
        }, {
          label: '所有',
          prop: 'tab2'
        }]
      },
      loading: false,
      page: {
        pageSize: 10,
        currentPage: 1
      },
      allPage: {
        pageSize: 10,
        currentPage: 1
      },
      selectionList: [],
      query: {
        projectId: this.$store.getters.projectId,
        defectState: 0
      },
      form: {},
      data: [],
      option: {
        height: 'calc(56vh)',
        tip: false,
        border: true,
        index: false,
        indexLabel: '序号',
        selection: true,
        defaultExpandAll: true,
        searchBtnText: '查询',
        searchBtnIcon: 'el-icon-search',
        emptyBtnText: '重置',
        emptyBtnIcon: 'el-icon-refresh-left',
        searchSize: 'mini',
        searchShow: true,
        searchMenuSpan: 4,
        searchSpan: 4,
        addBtn: false,
        editBtn: false,
        delBtn: false,
        cellBtn: false,
        menuWidth: 180,
        dialogWidth: '70%',
        column: [
          {
            label: '缺陷编码',
            prop: 'defectNo',
            type: 'input',
            labelWidth: 120,
            minWidth: 70,
          },
          {
            label: '缺陷概要',
            prop: 'defectSummary',
            labelWidth: 120,
            minWidth: 180,
            overHidden: true,
            maxlength: 50,
            searchPlaceholder: '请输入缺陷概要',
            search: true,
            searchLabel: '',
            searchLabelWidth: '1px',
            disabled: true
          },
          {
            label: '缺陷状态',
            prop: 'defectState',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 70,
            dicFormatter: (res) => {
              res.data.map(e => {
                if (e.dictKey == 1 || e.dictKey == 2 || e.dictKey == 5 || e.dictKey == 6) {
                  e.disabled = true
                }
              })
              return res.data
            }
          },
          {
            label: '关联任务名称',
            prop: 'taskName',
            labelWidth: 120,
            minWidth: 120,
            overHidden: true,
            disabled: true
          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            type: 'select',
            minWidth: 70,
            overHidden: true,
            dicData: [],
            props: {
              label: 'realName',
              value: 'userId'
            }
          },
          {
            label: '测试阶段',
            prop: 'testPhase',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=test_phase',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 60,
            disabled: true
          },
          {
            label: '缺陷分类',
            prop: 'defectClassification',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_classification',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 70,
            disabled: true
          },
          {
            label: '缺陷级别',
            prop: 'defectLevel',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_level',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 100,
            disabled: true
          },
          {
            label: '缺陷标签',
            prop: 'defectLabel',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=yes_no',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            placeholder: '是否自测',
            labelWidth: 120,
            minWidth: 100,
            hide: true,
            disabled: true
          },
          {
            label: '优先级',
            prop: 'priority',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=priority',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            minWidth: 100,
            hide: true,
            disabled: true
          },
          {
            label: '检出人',
            prop: 'checkId',
            labelWidth: 120,
            minWidth: 150,
            type: 'select',
            dicData: [],
            props: {
              label: 'realName',
              value: 'userId'
            },
            clearable: false,
            disabled: true

          },
          {
            label: '检出日期',
            prop: 'checkTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            minWidth: 100,
            clearable: false,
            disabled: true
          },
          {
            label: '处理情况',
            prop: 'dealDesc',
            type: 'textarea',
            minRows: 3,
            maxRows: 5,
            maxlength: 200,
            showWordLimit: true,
            labelWidth: 120,
            span: 24,
            hide: true
          },
          {
            label: '缺陷详细描述',
            prop: 'defectDesc',
            labelWidth: 120,
            order: 0,
            component: 'AvueUeditor',
            params: {
              options: {
                action: '/api/blade-resource/oss/endpoint/put-file-attach',
                customConfig: {
                  // 编辑器不自动被内容撑高
                  autoHeightEnabled: true,
                  // 初始容器高度
                  initialFrameHeight: 240,
                  elementPathEnabled: false,
                  wordCount: false,
                  enableAutoSave: false,
                  // 初始容器宽度
                  initialFrameWidth: '100%'
                }, // wangEditor编辑的配置
                props: {
                  res: 'data',
                  url: 'link',
                  name: 'originalName'
                }
              }
            },
            hide: true,
            span: 24
          },
          {
            labelWidth: 120,
            label: '操作日志',
            prop: 'log',
            span: 24,
            hide: true,
            addDisplay: false,
            formslot: true
          }
        ]
      },
      dynamicPage: {
        pageSize: 10,
        currentPage: 1
      },
      dynamicData: [],
      dynamicOption: {
        height: 'calc(40vh)',
        tip: false,
        border: true,
        index: true,
        selection: false,
        searchShow: false,
        addBtn: false,
        delBtn: false,
        cellBtn: false,
        menu: false,
        column: [
          {
            minWidth: 100,
            label: '操作类型',
            prop: 'type',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=defect_type',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number'
          },
          {
            minWidth: 400,
            label: '缺陷处理状况',
            prop: 'dealDesc',
            overHidden: true
          },
          {
            minWidth: 300,
            label: '操作内容',
            prop: 'content',
            html: true,
            formatter: (val) => {
              return '<span style="white-space: pre-wrap">' + val.content + '</span>'
            },
            formslot: true
          },
          {
            minWidth: 100,
            label: '操作人',
            prop: 'createUser',
            type: 'select',
            dicData: [],
            props: {
              label: 'realName',
              value: 'userId'
            }
          },
          {
            minWidth: 120,
            label: '操作时间',
            prop: 'createTime',
            type: 'dateTime',
            format: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true
      }
        ]
      },
      row: {}
    }
  },
  computed: {
    ...mapGetters(['userInfo', 'projectId']),
    $route: function() {
      this.$store.dispatch('SetHide', true)
    }
  },
  watch: {
    projectId(val) {
      this.query.projectId = val
      this.initData()
      if (this.type.prop === 'tab1') {
        this.onLoad(this.page, this.query)
      } else {
        this.onLoad(this.allPage,this.query)
      }
    },
    '$route'() {
      console.log('route')
    }
  },
  created() {
    this.type = this.tabOption.column[0]
    this.initData()
  },
  methods: {
    // 切换项目时，获取负责人数据
    initData() {
      getSelectedPersonnel(this.projectId).then(res => {
        const column = this.findObject(this.option.column, 'ownerId')
        const checkcolumn = this.findObject(this.option.column, 'checkId')
        const createUsercolumn = this.findObject(this.dynamicOption.column, 'createUser')
        column.dicData = res.data.data
        checkcolumn.dicData = res.data.data
        createUsercolumn.dicData = res.data.data
      })
    },
    beforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        getDetail(this.form.id).then(res => {
          this.form = res.data.data
          this.form.taskName = this.row.taskName
          if(this.form.ownerId == 0 || this.form.ownerId == -1) {
            this.form.ownerId = ''
          }
        })
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 重置分页
        this.getLogList(this.dynamicPage)
      }
      done()
    },
    handleEdit(row, index) {
      this.row = row
      this.$refs.crud.rowEdit(row, index)
    },
    handleView(row, index) {
      this.row = row
      this.$refs.crud.rowView(row, index)
    },
    // 更新
    rowUpdate(row, index, done, loading) {
      this.form.defectType = 3
      this.form.checkName = this.form.$checkId
      this.form.ownerName = this.form.$ownerId
      update(this.form).then(() => {
        if (this.type.prop === 'tab1') {
          this.onLoad(this.page)
        } else {
          this.onLoad(this.allPage)
        }
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        done()
      }, error => {
        window.console.log(error)
        loading()
      })
    },
    selectionChange(list) {
      this.selectionList = list
    },
    searchReset() {
      if (this.type.prop === 'tab1') {
        this.query = {
          defectState: 0,
          projectId: this.projectId
        }
        this.onLoad(this.page, this.query)
      } else {
        this.query = {
          defectState: '',
          projectId: this.projectId
        }
        this.onLoad(this.allPage, this.query)
      }
    },
    searchChange(params, done) {
      this.query = params
      this.query.projectId = this.projectId
      if (this.type.prop === 'tab1') {
        this.page.currentPage = 1
        this.onLoad(this.page, params)
      } else {
        this.allPage.currentPage = 1
        this.onLoad(this.allPage, params)
      }
      done()
    },
    currentChange(currentPage) {
      if (this.type.prop === 'tab1') {
        this.page.currentPage = currentPage
        this.onLoad(this.page)
      } else {
        this.allPage.currentPage = currentPage
        this.onLoad(this.allPage)
      }
    },
    sizeChange(pageSize) {
      if (this.type.prop === 'tab1') {
        this.page.pageSize = pageSize
        this.onLoad(this.page)
      } else {
        this.allPage.pageSize = pageSize
        this.onLoad(this.allPage)
      }
    },
    refreshChange() {
      if (this.type.prop === 'tab1') {
        this.onLoad(this.page, this.query)
      } else {
        this.onLoad(this.page, this.query)
      }
    },
    onLoad(page, params = {}) {
      if (!this.query.projectId) {
        return
      }
      if (this.type.prop === 'tab1') {
        this.query.defectState = 0 // 未完成
      } else {
        this.query.defectState = undefined // 全部
      }
      this.getList(page, params)
    },
    getList(page, params = {}) {
      this.loading = true
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        if (this.type.prop === 'tab1') {
          this.page.total = data.total
        } else {
          this.allPage.total = data.total
        }
        this.data = data.records
        this.loading = false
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
    // tab切换时触发
    handleTabChange(column) {
      this.type = column
    },
    // 操作日志分页
    getLogList(dynamicPage) {
      defectLog(dynamicPage.currentPage, dynamicPage.pageSize, dynamicPage.descs, this.form.id).then(res => {
        const data = res.data.data
        this.dynamicData = data.records
        this.dynamicPage.total = data.total
      })
    },
    logCurrentChange(currentPage) {
      this.dynamicPage.currentPage = currentPage
      this.getLogList(this.dynamicPage)
    },
    logSizeChange(pageSize) {
      this.dynamicPage.pageSize = pageSize
      this.getLogList(this.dynamicPage)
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
