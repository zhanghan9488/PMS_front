<template>
  <basic-container>
    <el-row>
      <el-col>
        <avue-crud
          ref="crud"
          v-model="form"
          :option="option"
          :search.sync="query"
          :data="data"
          :table-loading="loading"
          :page.sync="page"
          :before-open="beforeOpen"
          @row-save="rowSave"
          @row-update="rowUpdate"
          @search-change="searchChange"
          @search-reset="searchReset"
          @current-change="currentChange"
          @size-change="sizeChange"
          @refresh-change="refreshChange"
          @on-load="onLoad"
        >
        <template slot="menuLeft">
        <el-button  type="primary" size="small" icon="el-icon-upload2" @click="handleExport(row)">导出</el-button>
        </template>
          <template slot="menu" slot-scope="{row,size,type,index}">
            <el-button size="mini" type="text" :icon="row.defectState != 5 ? 'el-icon-edit' : 'el-icon-view'" @click="handleEdit(row,row.index)">{{ row.defectState != 5 ? '编辑' : '查看'}}</el-button>
            <el-button v-if="row.defectState != 5" size="mini" type="text" icon="el-icon-lock" @click="handleVoid(row,row.index)">作废</el-button>
          </template>
          <template slot="logForm" slot-scope="scope">
            <el-tabs v-model="activeName" @tab-click="handleClick">
              <el-tab-pane label="操作日志" name="first">
                <avue-crud
                  :option="dynamicOption"
                  :data="dynamicData"
                  :page.sync="dynamicPage"
                  @current-change="logCurrentChange"
                  @size-change="logSizeChange"
                ></avue-crud>
              </el-tab-pane>
              <el-tab-pane label="Git提交记录" name="second">
                <avue-crud
                  :data="gitData"
                  :option="gitOption"
                  :page.sync="gitPage"
                  @current-change="gitCurrentChange"
                  @size-change="gitSizeChange" ></avue-crud>
              </el-tab-pane>
            </el-tabs>
          </template>
        </avue-crud>
      </el-col>
    </el-row>
  </basic-container>
</template>

<script>
import { getList, add, update, toVoid, getDetail, defectLog } from '../../api/testmanage/defectmanage'
import { otherFileUpload } from "../../api/resourcesharing/resourcefile";
import { getGitCommitList } from "../../api/projectInfo/gitInfo"
import { getSelectedPersonnel } from '../../api/projectInforManage/projectPersonnelManage'
import { getTreeList } from '../../api/projectProgress/projectTaskMaintain'
import { validatenull } from '@/util/validate'
import { mapGetters } from 'vuex'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { getToken } from '@/util/auth'
import { exportBlob } from '@/api/common'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'

export default {
  name: 'DefectManage',
  data() {
    return {
      msg: '缺陷管理',
      loading: false,
      page: {
        pageSize: 10,
        currentPage: 1
      },
      selectionList: [],
      query: {
        projectId: this.$store.getters.projectId
      },
      form: {},
      data: [],
      option: {
        // excelBtn:true,
        height: 'calc(63vh)',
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
        addBtn: true,
        editBtn: false,
        delBtn: false,
        cellBtn: false,
        menuWidth: 200,
        dialogWidth: '70%',
        column: [
          // {
          //   label: '缺陷编码',
          //   prop: 'defectNo',
          //   type: 'input',
          //   labelWidth: 120,
          //   minWidth: 70,
          // },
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
            rules: [{
              required: true,
              message: '缺陷概要不能为空',
              trigger: '[change, blur]'
            }]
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
            searchPlaceholder: '请选择缺陷状态',
            search: true,
            searchLabel: '',
            searchLabelWidth: '1px'
          },
          {
            label: '关联任务名称',
            prop: 'taskId',
            labelWidth: 120,
            minWidth: 120,
            overHidden: true,
            type: 'tree',
            props: {
              label: 'taskName',
              value: 'id'
            },
            dicData: [],
            searchPlaceholder: '请输入任务名称',
            search: true,
            searchLabel: '',
            searchLabelWidth: '1px',
            parent: false,
            change: ({ value, column }) => {
              console.log(value, 'value')
              const ownerId = this.getDicSelectText('taskId', value)
              if (ownerId == 0) {
                this.form.ownerId = ''
              } else {
                this.form.ownerId = String(ownerId)
              }
            },
            rules: [{
              required: true,
              message: '任务名称不能为空',
              trigger: '[change, blur]'
            }]
          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            type: 'select',
            minWidth: 70,
            searchPlaceholder: '请选择负责人',
            search: true,
            searchLabel: '',
            searchLabelWidth: '1px',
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
            minWidth: 60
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
            searchPlaceholder: '请选择缺陷分类',
            search: true,
            searchLabel: '',
            searchLabelWidth: '1px'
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
            minWidth: 100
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
            hide: true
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
            hide: true
          },
          {
            label: '检出人',
            prop: 'checkId',
            labelWidth: 120,
            minWidth: 150,
            type: 'select',
            dicData: [],
            dicFormatter: (res) => {
              return res.data
            },
            props: {
              label: 'realName',
              value: 'userId'
            },
            rules: [{
              required: true,
              message: '检出人不能为空',
              trigger: '[change, blur]'
            }]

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
            clearable: false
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
            hide: true,
            addDisplay: false
          },
          {
            label: '缺陷详细描述',
            prop: 'defectDesc',
            labelWidth: 120,
            order: 0,
            component: 'avueUeditor',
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
              initialFrameWidth: '100%',
              uploadImgServer: '/api/blade-resource/oss/endpoint/put-file-attach',
              placeholder:  '请输入内容...',
              MENU_CONF: {
                uploadImage: {
                  fieldName: 'file',
                  server: '/api/blade-resource/oss/endpoint/put-file-attach',
                  async customUpload(file, insertFn) {
                    const form = new FormData();
                    form.append('file', file);
                    otherFileUpload(form).then(res => {
                      let { code, data } = res.data;
                      if (code == 200) {
                        insertFn(data.link, data.originalName, data.domain + data.domain.name);
                      } else if (code == 413) {
                        this.$message({
                          type: 'success',
                          message: res.data.message,
                        });
                      }
                    });
                  },
                },
                uploadVideo: {
                  fieldName: 'file',
                  server: '/api/blade-resource/oss/endpoint/put-file-attach',
                }
              }
            }, // wangEditor编辑的配置
            propsHttp: {
              res: 'data',
              url: 'link',
              name: 'originalName'
            },
            hide: true,
            span: 24
          },
          {
            labelWidth: 120,
            label: '',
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
      gitData: [],
      gitPage: {
        pageSize: 10,
        currentPage: 1,
      },
      gitOption: {
        height: 'calc(40vh)',
        tip: false,
        indexLabel:'序号',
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
            label: 'gitlab提交标题',
            prop: 'commitTitle',
            minWidth: 150,
            overHidden: true,
          },
          {
            minWidth: 260,
            label: '提交内容描述',
            prop: 'commitMessage',
            overHidden: true,
          },
          {
            label:'提交代码行数',
            prop:'commitTotalRows',
            minWidth: 100,
            overHidden: true,
          },
          {
            minWidth: 260,
            label: 'gitlab网页Url',
            prop: 'gitWebUrl',
            overHidden: true,
          },
          {
            minWidth: 80,
            label: '提交人',
            prop: 'committerName',
          },
          {
            minWidth: 110,
            label: '提交人邮箱',
            prop: 'committerEmail',
          },
          {
            label: '提交时间',
            prop: 'committedDate',
            type: 'date',
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            minWidth: 120,
          }
        ]

      },
      activeName: 'first',
      obj: {}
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
      this.openInitData()
      this.onLoad(this.page, this.query)
    },
    '$route'() {
      console.log('route')
    }
  },
  created() {
    this.initData()
    this.openInitData()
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
        /*当前用户为地市经理且不在项目中，检出人默认*/
        let arr = []
        res.data.data.forEach(item =>{
          arr.push(item.userId)
          if(arr.indexOf(this.userInfo.user_id) === -1) {
            checkcolumn.dicData.push({
              userId: this.userInfo.user_id,
              realName: this.userInfo.nick_name
            })
          }
        })
      })
    },
    // openInit
    openInitData() {
      getTreeList(undefined, undefined, { projectId: this.projectId }).then(res => {
        const column = this.findObject(this.option.column, 'taskId')
        column.dicData = res.data.data
      })
    },
    beforeOpen(done, type) {
      if (['add'].includes(type)) {
        this.form.checkTime = this.getDay(0)
        this.form.defectState = 1
        this.form.checkId = this.userInfo.user_id // 默认当前用户
      }
      if (['edit', 'view'].includes(type)) {
        getDetail(this.form.id).then(res => {
          this.form = res.data.data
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
      if(row.defectState != 5) {
        this.$refs.crud.rowEdit(row, index)
      } else {
        this.$refs.crud.rowView(row, index)
      }
    },
    // 保存
    rowSave(row, done, loading) {
      this.form.projectId = this.projectId // 项目id
      this.form.id = undefined // id置空
      this.form.defectType = 0
      this.form.checkName = this.form.$checkId
      this.form.ownerName = this.form.$ownerId
      add(this.form).then(() => {
        this.onLoad(this.page)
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
    // 更新
    rowUpdate(row, index, done, loading) {
      this.form.defectType = 1
      this.form.checkName = this.form.$checkId
      this.form.ownerName = this.form.$ownerId
      update(this.form).then(() => {
        this.onLoad(this.page)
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
    // 作废
    handleVoid(row) {
      this.$confirm('确定将选择数据作废?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return toVoid(row.id)
        })
        .then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        })
    },
    //导出
    handleExport() {
      const defectSummary = func.toStr(this.query.defectSummary);
      const defectState = func.toStr(this.query.defectState);
      const taskId = func.toStr(this.query.taskId);
      const ownerId = func.toStr(this.query.ownerId);
      const defectClassification = func.toStr(this.query.defectClassification);
      const projectId = func.toStr(this.projectId);
      this.$confirm("是否导出缺陷管理数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        NProgress.start();
        exportBlob(`/api/blade-projectDefect/projectDefect/exportDefect?${this.website.tokenHeader}=${getToken()}&projectId=${projectId}&defectSummary=${defectSummary}&defectState=${defectState}&taskId=${taskId}&ownerId=${ownerId}&defectClassification=${defectClassification}`).then(res => {
          downloadXls(res.data, `缺陷管理数据表${dateNow()}.xlsx`);
          NProgress.done();
        })
      });
    },
    selectionChange(list) {
      this.selectionList = list
    },
    searchReset() {
      this.query = {
        projectId: this.projectId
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
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.data.forEach(e => {
          if(e.ownerId == 0 || e.ownerId == -1) {
            e.ownerId = ''
          }
        })
        this.loading = false
      })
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
    handleClick(tab) {
      if(tab.name == 'first') {
        this.getLogList()
      } else if(tab.name == 'second') {
        this.getGitData()
      }
    },
    getGitData() {
      const params = {
        bugNo: this.form.defectNo,
        pmsProjectId: this.projectId
      }
      getGitCommitList(this.gitPage.currentPage, this.gitPage.pageSize,  Object.assign(params)).then(res => {
        const data = res.data.data
        this.gitData = data.records
        this.gitPage.total = data.total
      })
    },
    gitCurrentChange(currentPage) {
      this.gitPage.currentPage = currentPage
      this.getGitData(this.logPage)
    },
    gitSizeChange(pageSize) {
      this.gitPage.pageSize = pageSize
      this.getGitData(this.logPage)
    },
    // 根据任务获取负责人
    getDicSelectText(type, value) {
      if (validatenull(value)) {
        return ''
      }
      const bl = this.$refs.crud.DIC.hasOwnProperty(type)
      if (bl) {
        this.loopDicData(this.$refs.crud.DIC[type], value)
        if (!validatenull(this.obj)) {
          return this.obj.ownerId
        }
      }
      return ''
    },
    loopDicData(data, value) {
      data.forEach(item => {
        if (item.children && item.children.length > 0) this.loopDicData(item.children, value)
        if (item.id == value) this.obj = item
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
      const day = y + '-' + m + '-' + d + ' 00:00:00'
      return day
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
