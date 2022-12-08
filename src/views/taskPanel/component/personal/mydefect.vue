<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="defectData"
      :table-loading="loading"
      :page.sync="page"
      :search.sync="query"
      :before-open="beforeOpen"
      @row-update="rowUpdate"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot="menu" slot-scope="{row,size,type,index}">
        <el-button size="mini" type="text" icon="el-icon-edit" @click="handleEdit(row,row.index)">处理</el-button>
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
  </basic-container>
</template>

<script>
import { getSelectedPersonnel } from '../../../../api/projectInforManage/projectPersonnelManage'
import { getmyDefectList, defectUpdate } from '../../../../api/taskPanel/personal'
import { getDetail, defectLog } from '../../../../api/testmanage/defectmanage'
import { mapGetters } from 'vuex'

export default {
  name: 'MyDefect',
  data() {
    return {
      msg: '个人主页-我的缺陷',
      loading: false,
      query: {
        projectId: this.$store.getters.projectId,
      },
      form: {},
      page: {
        pageSize: 10,
        currentPage: 1
      },
      defectData: [],
      option: {
        delBtn: false,
        selection: false,
        addBtn: false,
        editBtn: false,
        dialogWidth: '70%',
        labelWidth: 120,
        menuWidth: 100,
        column: [
          {
            label: '缺陷概要',
            prop: 'defectSummary',
            labelWidth: 120,
            minWidth: 120,
            overHidden: true,
            maxlength: 50,
            searchPlaceholder: '请输入缺陷概要',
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
                if (e.dictKey != 1 && e.dictKey != 2) {
                  e.disabled = true
                }
              })
              return res.data
            }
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
            minWidth: 70,
            disabled: true
            // dicFormatter: (res) => {
            //   return res.data.filter(e => e.dictKey == 1 || e.dictKey == 2)
            // }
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
            // disabled: true,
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
            disabled: true,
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
      // 日志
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
    ...mapGetters(['projectId', 'projectName', 'userInfo'])
  },
  watch: {
    projectId(val) {
      console.log(val)
      this.initData()
      this.onLoad(this.page)
    }
  },
  created() {
    this.initData()
  },
  methods: {
    initData() {
      getSelectedPersonnel(this.query.projectId).then(res => {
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
          if (this.form.ownerId == 0 || this.form.ownerId == -1) {
            this.form.ownerId = ''
          }
        })
        this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 重置分页
        this.getLogList(this.dynamicPage)
      }
      done()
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
    },
    handleEdit(row, index) {
      this.row = row
      this.$refs.crud.rowEdit(row, index)
    },
    rowUpdate(row, index, done, loading) {
      this.form.defectType = 2
      // this.form.projectId = this.query.projectId
      this.form.checkName = this.form.$checkId
      this.form.ownerName = this.form.$ownerId
      defectUpdate(this.form).then(() => {
        this.onLoad(this.page)
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        done()
      }, error => {
        loading()
        console.log(error)
      })
    },
    onLoad(page, params = {}) {
      if (!this.query.projectId) {
        return
      }
      this.getmyDefectList(page, params)
    },
    // 获取缺陷
    getmyDefectList(page, params = {}) {
      this.loading = true
      // console.log(this.page)
      getmyDefectList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.defectData = data.records
        this.loading = false
      })
    },
    currentChange() {
      this.onLoad(this.page)
    },
    sizeChange() {
      this.onLoad(this.page)
    },
    refreshChange() {
      this.onLoad(this.page)
    }
  }
}
</script>

<style scoped>

</style>
