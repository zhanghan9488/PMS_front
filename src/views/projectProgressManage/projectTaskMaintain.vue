<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="data"
      :table-loading="loading"
      :page.sync="page"
      :permission="permissionList"
      :before-open="beforeOpen"
      :search.sync="query"
      @search-change="searchChange"
      @search-reset="searchReset"
      @row-save="rowSave"
      @row-update="rowUpdate"
      @row-del="rowDel"
      @row-edit="rowEdit"
      @current-change="currentChange"
      @selection-change="selectionChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @select-all="selectAll"
      @select="select"
      @on-load="onLoad"
    >
      <template slot-scope="{row}" slot="menuLeft">
        <el-button v-if="permission.projectTask_add" type="primary" size="mini" icon="el-icon-plus" @click="rowAdd()">新增</el-button>
        <el-button v-if="permission.projectTask_delete" type="primary" size="mini" icon="el-icon-delete" @click="handleDelete()">批量删除</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="rowImport(row)">导入</el-button>
        <el-button :loading="buttonLoading.export" type="primary" size="mini" icon="el-icon-upload2" @click="rowExport(row)">导出</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="downloadTemplate(row)">下载模板</el-button>
        <el-button type="primary" size="mini" icon="el-icon-sort" @click="handlePlann()">任务规划器</el-button>
      </template>
      <template slot="menu" slot-scope="{row,size,type,index}">
        <el-button v-if="permission.projectTask_edit" :size="size" type="text" icon="el-icon-plus" @click="handleEdit(row,row.index)">编辑</el-button>
        <el-button v-if="permission.projectTask_add" :size="size" type="text" icon="el-icon-plus" @click="handleAdd(row,row.index)">添加</el-button>
        <el-button
          v-if="row.children.length === 0 && permission.projectTask_edit"
          :icon="row.$cellEdit?'el-icon-plus':'el-icon-edit'"
          type="text"
          size="mini"
          @click="rowCell(row, row.taskNo)"
        >{{ row.$cellEdit?'行保存':'行修改' }}</el-button>
        <el-button
          v-if="row.$cellEdit"
          type="text"
          icon="el-icon-cancel"
          size="mini"
          @click="rowCancel(row, row.taskNo)"
        >取消</el-button>
      </template>
    </avue-crud>
    <!--导入-->
    <el-dialog
      :visible.sync="excelBox"
      title="项目数据导入"
      append-to-body
      width="555px">
      <avue-form
        :option="excelOption"
        v-model="excelForm"
        :upload-before="uploadBefore"
        :upload-after="uploadAfter"
      >
        <template slot="excelTemplate">
          <el-button type="primary" @click="downloadTemplate">
            点击下载<em class="el-icon-download el-icon--right"/>
          </el-button>
        </template>
      </avue-form>
    </el-dialog>
  </basic-container>
</template>

<script>
import { getTreeList, getProjectDetail, add, update, remove, getEndDate } from '@/api/projectProgress/projectTaskMaintain'
// import option from '@/const/projectTaskMaintain/projectTaskMaintain'
import { getSelectedPersonnel } from '@/api/projectInforManage/projectPersonnelManage'
import { getMilepostOption } from "../../api/projectMilepost/projectMilepost"
import { getDemandOption } from "../../api/projectDemand/projectDemand"
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { exportBlob } from '@/api/common'
import { mapGetters } from 'vuex'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'

export default {
  name: 'ProjectTaskMaintain',
  data() {
    return {
      msg: '项目进度计划',
      loading: false,
      // 按钮loading
      buttonLoading: {
        export: false
      },
      search: {},
      form: {},
      formOption: {
        submitBtn: false,
        emptyBtn: false,
        column: [{
          prop: 'actualDays',
          type: 'datetime'
        }]
      },
      page: {
        pageSize: 10,
        currentPage: 1
      },
      query: {
        projectId: this.$store.getters.projectId
      },
      selectionList: [],
      initDicData: [],
      data: [],
      option: {
        height: 'calc(70vh)',
        tip: false,
        tree: true,
        border: true,
        index: false,
        selection: true,
        rowKey: 'id',
        rowParentKey: 'parentId',
        defaultExpandAll: true,
        searchBtnText: '查询',
        searchBtnIcon: 'el-icon-search',
        emptyBtnText: '重置',
        emptyBtnIcon: 'el-icon-refresh-left',
        searchSize: 'mini',
        searchShow: true,
        searchMenuSpan: 6,
        addBtn: false,
        editBtn: false,
        dialogWidth: '70%',
        addTitle: '新增任务',
        editTitle: '编辑任务',
        cellBtn: false,
        menuWidth: 270,
        column: [
          {
            label: '任务名称',
            prop: 'taskName',
            labelWidth: 120,
            minWidth: 180,
            searchPlaceholder: '请输入任务名称',
            search: true,
            order: 17,
            fixed: true,
            overHidden: true,
            maxlength: 50,
            rules: [{
              required: true,
              message: '任务名称不能为空',
              trigger: 'blur'
            }],
            enter: ({ value, column }) => {
              console.log('回车事件', value, column)
            }
          },
          {
            label: '编号',
            prop: 'taskNo',
            type: 'index',
            sortable: true,
            addDisplay: false,
            display: false,
            fixed: true,
            width: 70
          },
          {
            label: '任务类型',
            prop: 'taskType',
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=task_type',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            width: 80,
            order: 15,
            rules: [{
              required: true,
              message: '任务类型不能为空',
              trigger: '[change, blur]'
            }]
          },
          {
            label: '状态',
            prop: 'taskState',
            type: 'select',
            disabled: true,
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            width: 100,
            order: 4,
            search: true,
            rules: [{
              required: true,
              message: '状态不能为空',
              trigger: '[change, blur]'
            }]
          },
          {
            label: '优先级',
            prop: 'priorityLevel',
            type: 'input',
            // dicUrl: '/api/blade-system/dict/dictionary?code=project_task_priority',
            labelWidth: 120,
            width: 60,
            order: 16,
            maxlength: 3,
            rules: [{
              required: true,
              message: '优先级不能为空',
              trigger: 'blur'
            },
            {
              pattern: /^\d{0,3}$/,
              message: '优先级只能输入3位以内数字',
              trigger: 'blur'
            }
            ]
          },
          {
            label: '父节点任务名称',
            prop: 'parentId',
            type: 'tree',
            props: {
              label: 'taskName',
              value: 'id'
            },
            dicData: [],
            // dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
            labelWidth: 120,
            order: 14,
            hide: true,
            formslot: true,
            fixed: true,
            overHidden: true

          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            width: 110,
            order: 15,
            search: true,
            type: 'select',
            cell: true,
            filterable: true,
            // dicUrl: '/api/blade-projectMember/projectMember/allMemberList?projectId=' + this.$store.getters.projectId,
            dicFormatter: (res) => {
              return res.data
            },
            dicData: [],
            props: {
              label: 'realName',
              value: 'userId'
            }
          },
          {
            label: '前置任务',
            prop: 'preTaskId',
            dataType: 'number',
            type: 'tree',
            props: {
              label: 'taskName',
              value: 'taskNo',
              desc: 'taskNo'
            },
            dicData: [],
            // dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
            nodeClick: (data, node, nodeComp) => {
              if (this.form.taskNo === node.data.taskNo) {
                this.$message({
                  type: 'warning',
                  message: '不能选择自己作为前置任务!'
                })
                data.preTaskId = undefined
                this.form.preTaskId = undefined
              }
            },
            cell: true,
            labelWidth: 120,
            minWidth: 160,
            order: 13
          },
          {
            label: '计划工数',
            prop: 'planDays',
            type: 'input',
            labelWidth: 120,
            order: 10,
            cell: true,
            append: '天',
            width: 150,
            blur: ({ value, column }) => {
              console.log(value, 'value')
              this.computingTime()
            },
            maxlength: 50,
            rules: [{
              required: true,
              message: '计划工数不能为空',
              trigger: 'blur'
            },
            {
              pattern: /^\d+$/,
              message: '计划工数为非负整数',
              trigger: 'blur'
            }
            ]
          },
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'date',
            cell: true,
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            labelWidth: 120,
            width: 150,
            order: 9,
            // pickerOptions: {
            //   disabledDate(time) {
            //     return time.getTime() < Date.now() - 8.64e7
            //   }
            // },
            blur: ({ value, column }) => {
              this.computingTime()
            }
          },
          {
            label: '计划完成时间',
            prop: 'planEndTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            // formatter: (val, value, label) => {
            //   return val.planEndTime.substring(0, 11)
            // },
            overHidden: true,
            disabled: true,
            labelWidth: 120,
            width: 150,
            order: 8
          },
          {
            label: '计划进度率',
            prop: 'planProgressRate',
            labelWidth: 120,
            append: '%',
            formatter: (val, value, label) => {
              return this.NumberMu(value, 100)
            },
            formslot: true,
            hide: true,
            disabled: true,
            display: false
          },
          {
            label: '顺序号',
            prop: 'sortIndex',
            labelWidth: 120,
            minWidth: 75,
            order: 11,
            formslot: true,
            maxlength: 3,
            rules: [
              {
                pattern: /^\d{0,3}$/,
                message: '顺序号只能输入3位以内数字',
                trigger: 'blur'
              }
            ]
          },
          {
            label: '实际工数',
            prop: 'actualDays',
            append: '天',
            labelWidth: 120,
            order: 7,
            formslot: true,
            hide: true,
            disabled: true
          },
          {
            label: '实际开始时间',
            prop: 'actualBeginTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            disabled: true,
            hide: true,
            labelWidth: 120,
            width: 150,
            order: 6
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            overHidden: true,
            disabled: true,
            hide: true,
            labelWidth: 120,
            width: 150,
            order: 5

          },
          {
            label: '实际进度率',
            prop: 'actualProgressRate',
            formatter: (val, value, label) => {
              return this.NumberMu(value, 100)
            },
            labelWidth: 120,
            append: '%',
            formslot: true,
            hide: true,
            disabled: true,
            display: false
          },
          {
            label: '关联需求',
            prop: 'demandId',
            labelWidth: 120,
            order: 2,
            hide: true,
            type: 'select',
            filterable: true,
            // dicUrl: this.$store.getters.projectId != null ? '/api/blade-projectDemand/projectDemand/page?demandName={{key}}&projectId=' + this.$store.getters.projectId : '',
            // dicFormatter: (res) => {
            //   return res.data.records
            // },
            dicData:[],
            enter: ({ value, column }) => {
              this.getDemandOption(value)
            },
            props: {
              label: 'demandName',
              value: 'id'
            }
          },
          {
            label: '关联里程碑',
            prop: 'milepostId',
            labelWidth: 120,
            order: 3,
            hide: true,
            type: 'select',
            filterable: true,
            // dicUrl: this.$store.getters.projectId != null ? '/api/blade-projectMilepost/projectMilepost/page?milepostName={{key}}&projectId=' + this.$store.getters.projectId : '',
            // dicFormatter: (res) => {
            //   return res.data.records
            // },
            dicData:[],
            enter: ({ value, column }) => {
              this.getMilepostOption(value)
            },
            props: {
              label: 'milepostName',
              value: 'id'
            }
          },
          {
            label: '内容描述',
            prop: 'remark',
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
                  initialFrameWidth: '100%'
                }, // wangEditor编辑的配置
            propsHttp: {
                  res: 'data',
                  url: 'link',
                  name: 'originalName'
                },
            hide: true,
            minRows: 3,
            span: 24
          }
        ]
      },
      excelBox: false,
      excelForm: {},
      excelOption: {
        submitBtn: false,
        emptyBtn: false,
        column: [
          {
            label: '数据上传',
            prop: 'excelFile',
            type: 'upload',
            drag: true,
            span: 24,
            propsHttp: {
              url:'url',
              name:'originalName',
              res: 'data'
            },
            data: {
              projectId: this.$store.getters.projectId
            },
            limit: 1,
            accept: '.xls,.xlsx',
            tip: '请上传 .xls,.xlsx 标准格式文件',
            action: '/api/projectTask/projectTask/importProject'
          },
          {
            label: '模板下载',
            prop: 'excelTemplate',
            formslot: true,
            span: 24
          }
        ]
      }
    }
  },
  computed: {
    ...mapGetters(['permission', 'projectId', 'menu']),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectTask_add, false),
        viewBtn: this.vaildData(this.permission.projectTask_view, false),
        delBtn: this.vaildData(this.permission.projectTask_delete, false),
        editBtn: this.vaildData(this.permission.projectTask_edit, false)
      }
    },
    ids() {
      const ids = []
      this.selectionList.forEach(ele => {
        ids.push(ele.id)
      })
      return ids.join(',')
    },
    $route: function() {
      this.$store.dispatch('SetHide', true)
    }
  },
  watch: {
    projectId(val) {
      if (val) {
        this.query.projectId = val
        this.initData()
        this.onLoad(this.page, this.query)
      }
    },
    '$route'() {
      console.log('route')
    }
  },
  methods: {
    // openInitData弹窗获取父节点
    openInitData() {
      getTreeList(undefined, undefined, { projectId: this.projectId }).then(res => {
        const column = this.findObject(this.option.column, 'parentId')
        const precolumn = this.findObject(this.option.column, 'preTaskId')
        column.dicData = res.data.data
        precolumn.dicData = res.data.data
      })
    },
    async beforeOpen(done, type) {
      // await this.openInitData()
      if (['edit'].includes(type)) {
        getProjectDetail(this.form.id).then(res => {
          this.form = res.data.data
          if (this.form.ownerId === 0) {
            this.form.ownerId = ''
          }
          if (this.form.demandId == 0) {
            this.form.demandId = ''
          }
          if (this.form.milepostId == 0) {
            this.form.milepostId = ''
          }
        })
        this.getMilepostOption()
        this.getDemandOption()
      }
      if (['add'].includes(type)) {
        this.getMilepostOption()
        this.getDemandOption()
      }
      done()
    },
    getMilepostOption(value) {
      const milepostId = this.findObject(this.option.column, 'milepostId')
      getMilepostOption(undefined, 100, { projectId: this.projectId, milepostName: value}).then(res => {
        milepostId.dicData = res.data.data.records
      })
    },
    getDemandOption(value) {
      const demandId = this.findObject(this.option.column, 'demandId')
      getDemandOption(undefined, 100, { projectId: this.projectId, demandName: value}).then(res => {
        demandId.dicData = res.data.data.records
      })
    },
    handleEdit(row, index) {
      let arr = ['priorityLevel', 'ownerId', 'preTaskId', 'planDays', 'planBeginTime', 'demandId', 'milepostId']
      if (row.children && row.children.length > 0) {
        this.nodeColumn(arr, true)
      } else {
        this.nodeColumn(arr, false)
      }
      this.$refs.crud.rowEdit(row, index)

    },
    /*
    * 父节点某些字段不可编辑
    * arr 字段prop数组
    * flag true/false
    * */
    nodeColumn(arr, flag) {
      for (const i in arr) {
        const column = this.findObject(this.option.column, arr[i])
        column.disabled = flag
      }
    },
    // 新增
    rowAdd() {
      this.$refs.crud.rowAdd()
      let arr = ['priorityLevel', 'ownerId', 'preTaskId', 'planDays', 'planBeginTime', 'demandId', 'milepostId']
      this.nodeColumn(arr, false)
      this.form.taskState = 0
    },
    // 新增子任务
    handleAdd(row, index) {
      this.form = {}
      let arr = ['priorityLevel', 'ownerId', 'preTaskId', 'planDays', 'planBeginTime', 'demandId', 'milepostId']
      this.nodeColumn(arr, false)
      this.$refs.crud.rowAdd()
      this.form.taskState = 0
      this.form.parentTaskName = row.taskName
      this.form.parentId = row.id
    },
    // 保存
    rowSave(row, done, loading) {
      this.form.projectId = this.projectId // 项目id
      this.form.id = undefined // id置空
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
    // 删除
    rowDel(row) {
      if (row.children && row.children.length > 0) {
        this.$message({
          type: 'warning',
          message: '父节点不能删除!'
        })
        return
      }
      this.$confirm('确定将选择数据删除?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return remove(row.id)
        })
        .then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        })
    },
    // 根据计划工数和计划开始计算计划完成
    computingTime() {
      const rules = /^\d+$/
      if (this.form.planBeginTime !== '' &&
        this.form.planBeginTime !== null &&
        this.form.planDays !== '' &&
        this.form.planDays !== null &&
        rules.test(this.form.planDays) === true) {
        getEndDate(this.form.planBeginTime, this.form.planDays).then(res => {
          this.form.planEndTime = res.data.data
        })
      }
    },
    // 行修改
    rowCell(row, taskNo) {
      this.form = row
      if (row.$cellEdit) {
        if(row.planDays == '' || row.planDays == null) {
          this.$message({
            type: 'error',
            message: '计划工数不能为空!'
          })
          return
        }
        update(row).then(() => {
          this.onLoad(this.page)
          row.$cellEdit = false
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        }, error => {
          window.console.log(error)
        })
      } else {
        this.loopData(this.data, taskNo, true)
      }
    },
    rowCancel(row, taskNo) {
      this.onLoad(this.page)
      this.loopData(this.data, taskNo, false)
    },
    // 数据插入
    loopData(data, taskNo, FT) {
      data.forEach(item => {
        if (item.taskNo === taskNo) {
          this.$set(item, '$cellEdit', FT)
          // item.$cellEdit = FT
          return
        }
        if (item.children) {
          this.loopData(item.children, taskNo, FT)
        }
      })
    },
    // 批量删除
    handleDelete() {
      if (this.selectionList.length === 0) {
        this.$message.warning('请选择至少一条数据')
        return
      }
      this.$confirm('确定将选择数据删除?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return remove(this.ids)
        })
        .then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.$refs.crud.toggleSelection()
        })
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
    async onLoad(page, params) {
      if (!this.query.projectId) {
        return
      }
      await this.initData()
      await this.getList(page, params)
      await this.loopListData(this.data)
    },
    getList(page, params = {}) {
      this.loading = true
      return new Promise((resolve) => {
        getTreeList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data
          // this.page.total = data.total
          this.data = data
          this.loading = false
          if (!this.query.taskName && !this.query.ownerId && !this.query.taskState) {
            this.initDicData = res.data.data
            // await this.openInitData()
            // 父节点和前置任务数据
            const column = this.findObject(this.option.column, 'parentId')
            const precolumn = this.findObject(this.option.column, 'preTaskId')
            column.dicData = JSON.parse(JSON.stringify(this.initDicData)) // 序列化
            precolumn.dicData = JSON.parse(JSON.stringify(this.initDicData))
          }
          resolve()
          return
        })
      })
    },
    // 格式化数据
    loopListData(data) {
      data.forEach(item => {
        if (item.children.length > 0) {
          this.loopListData(item.children)
        }
        if (item.preTaskId === 0) {
          item.preTaskId = ''
        }
        if (item.ownerId === 0) {
          item.ownerId = ''
        }
      })
    },
    // 导入
    rowImport() {
      this.excelForm.excelFile = []
      this.excelBox = true
    },
    // 导出
    rowExport() {
      const taskName = func.toStr(this.query.taskName)
      const ownerId = func.toStr(this.query.ownerId)
      const projectId = func.toStr(this.projectId)
      this.$confirm('是否导出项目任务数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NProgress.start()
        this.buttonLoading.export = true
        exportBlob(`/api/projectTask/projectTask/exportTask?${this.website.tokenHeader}=${getToken()}&projectId=${projectId}&taskName=${taskName}&ownerId=${ownerId}`).then(res => {
          downloadXls(res.data, `项目任务数据表${dateNow()}.xlsx`)
          NProgress.done()
          this.buttonLoading.export = false
        }).catch(() => {
          this.buttonLoading.export = false
        })
      })
    },
    uploadBefore(file, done, loading, column) {
      const columnFile = this.findObject(this.excelOption.column, 'excelFile')
      columnFile.data.projectId = this.projectId // 更新导入projectId
      var newFile = new File([file], file.name, { projectId: this.projectId })
      done(newFile)
    },
    uploadAfter(res, done, loading, column) {
      window.console.log(column)
      this.excelBox = false
      this.refreshChange()
      loading()
      done()
    },
    // 下载模板
    downloadTemplate() {
      exportBlob(`/api/projectTask/projectTask/exportTaskTemplate?${this.website.tokenHeader}=${getToken()}`).then(res => {
        downloadXls(res.data, '项目任务数据模板.xlsx')
      })
    },
    // 跳转至任务规划器
    handlePlann() {
      const path = '/projectProgressManage/planner'
      if (this.judgeMenu(this.menu, path) === true) {
        this.$router.push({ path: '/projectProgressManage/planner' })
      } else {
        this.$message.warning('该用户没有权限，请项目经理授权')
      }

    },
    // 切换项目时，获取负责人数据
    initData() {
      getSelectedPersonnel(this.projectId).then(res => {
        const column = this.findObject(this.option.column, 'ownerId')
        column.dicData = res.data.data
      })
    },
    // 全选
    selectAll(selection) {
      console.log(selection)
      // tabledata第一层只要有在selection里面就是全选
      const isSelect = selection.some(el => {
        const tableDataIds = this.data.map(j => j.id)
        return tableDataIds.includes(el.id)
      })
      // tableDate第一层只要有不在selection里面就是全不选
      const isCancel = !this.data.every(el => {
        const selectIds = selection.map(j => j.id)
        return selectIds.includes(el.id)
      })
      if (isSelect) {
        selection.map(el => {
          if (el.children.length !== 0) {
            // el.childList.map(j => {
            //     this.toggleSelection(j, true)
            // })
            // 解决子组件没有被勾选到
            this.splite(el.children, true)
          }
        })
      }
      if (isCancel) {
        this.data.map(el => {
          if (el.children.length !== 0) {
            // el.childList.map(j => {
            //     this.toggleSelection(j, false)
            // })
            // 解决子组件没有被勾选到
            this.splite(el.children, false)
          }
        })
      }
    },
    // 上下级联动
    select(selection, row) {
      if (selection.some(el => { return row.id === el.id })) {
        if (row.children) {
          // row.children.map(j => {
          //     this.toggleSelection(j, true)
          // })
          // 解决子组件没有被勾选到
          this.splite(row.children, true)
        }
      } else {
        // // 子级中有一个不勾选，父级就不勾选
        // selection.some(el => {
        //   if (el.key === row.parentKey) {
        //     this.$refs.crud.toggleRowSelection(el, false)
        //   }
        // })
        if (row.children) {
          // row.children.map(j => {
          //     this.toggleSelection(j, false)
          // })
          this.splite(row.children, false)
        }
      }
    },
    /**
     * 处理全选数据
     * data 列表数据
     * flag 是否选中
     */
    splite(data, flag) {
      data.forEach((row) => {
        if (row) {
          this.$nextTick(() => {
            this.$refs.crud &&
              this.$refs.crud.toggleRowSelection(row, flag)
          })
        }
        if (row.children && row.children.length !== 0) {
          this.splite(row.children, flag)
        }
      })
    }
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
}
</script>

<style lang="scss">
  /** el-table 内的 el-form-item */
  /deep/ .el-table__row{
    height: 100px !important;
    padding: 0 !important;
  }
</style>
