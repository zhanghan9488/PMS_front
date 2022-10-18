<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="data"
      :table-loading="loading"
      :page.sync="page"
      :before-open="beforeOpen"
      @search-change="searchChange"
      @search-reset="searchReset"
      @row-save="rowSave"
      @row-update="rowUpdate"
      @row-del="rowDel"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot="searchMenu" slot-scope="{row,mini}">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="rowAdd()">新增</el-button>
        <el-button type="primary" size="mini" icon="el-icon-upload2" @click="rowImport(row)">导入</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="rowExport(row)">导出</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="downloadTemplate(row)">下载模板</el-button>
      </template>
      <template slot="menu" slot-scope="{row,size,type,index}">
        <el-button :size="size" type="text" icon="el-icon-plus" @click="handleAdd(row,row.index)">添加</el-button>
        <el-button
          :icon="row.$cellEdit?'el-icon-plus':'el-icon-edit'"
          type="text"
          size="mini"
          @click="rowCell(row, row.path)"
        >{{ row.$cellEdit?'行保存':'行修改' }}</el-button>
        <el-button
          v-if="row.$cellEdit"
          type="text"
          icon="el-icon-cancel"
          size="mini"
          @click="$refs.crud.rowCancel(row, index)"
        >取消</el-button>
      </template>

    </avue-crud>

    <!--导入-->
    <el-dialog
      :visible.sync="excelBox"
      title="项目数据导入"
      append-to-body
      width="555px">
      <avue-form :option="excelOption" v-model="excelForm" :upload-before="uploadBefore" :upload-after="uploadAfter">
        <template slot="excelTemplate">
          <el-button type="primary" @click="downloadTemplate">
            点击下载<i class="el-icon-download el-icon--right"/>
          </el-button>
        </template>
      </avue-form>
    </el-dialog>
  </basic-container>
</template>

<script>
import { getTreeList, getProjectDetail, add, update, remove } from '../../api/projectProgress/projectTaskMaintain'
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
      msg: '项目任务维护',
      loading: true,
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
      data: [],
      option: {
        tip: false,
        tree: true,
        border: true,
        index: false,
        selection: true,
        rowKey: 'id',
        rowParentKey: 'parentId',
        // defaultExpandAll:true,
        searchBtnText: '查询',
        searchBtnIcon: 'el-icon-search',
        emptyBtnText: '重置',
        emptyBtnIcon: 'el-icon-refresh-left',
        searchSize: 'mini',
        searchShow: true,
        searchMenuSpan: 10,
        addBtn: false,
        addTitle: '新增任务',
        editTitle: '编辑任务',
        cellBtn: false,
        menuWidth: 300,
        column: [
          {
            label: '编号',
            prop: 'taskNo',
            sortable: true,
            addDisplay: false,
            editDisplay: false,
            fixed: true,
            width: 200
          },
          {
            label: '任务名称',
            prop: 'taskName',
            labelWidth: 120,
            width: 120,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请输入任务名称',
            search: true,
            order: 15,
            fixed: true,
            rules: [{
              required: true,
              message: '任务名称不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '状态',
            prop: 'status',
            cell: true,
            type: 'select',
            addDisabled: true,
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            width: 120,
            order: 2,
            rules: [{
              required: true,
              message: '状态不能为空',
              trigger: 'change'
            }]
          },
          {
            label: '优先级',
            prop: 'priorityLevel',
            cell: true,
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=project_task_priority',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            labelWidth: 120,
            width: 120,
            order: 14,
            rules: [{
              required: true,
              message: '优先级不能为空',
              trigger: 'change'
            }]
          },
          {
            label: '父节点任务名称',
            prop: 'parentTaskName',
            placeholder: '无',
            labelWidth: 120,
            order: 13,
            hide: true,
            formslot: true,
            disabled: true,
            fixed: true
          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            order: 12,
            type: 'select',
            filterable: true,
            dicUrl: '/api/blade-user/pageNewEntity',
            dicFormatter: (res) => {
              return res.data.records
            },
            props: {
              label: 'realName',
              value: 'id'
            },
            rules: [{
              required: true,
              message: '负责人不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '计划工数',
            prop: 'planDays',
            labelWidth: 120,
            order: 11
          },
          {
            label: '前置任务',
            prop: 'preTaskId',
            type: 'tree',
            props: {
              label: 'taskName',
              value: 'id'
            },
            dicUrl: '/api/projectTask/projectTask/getTask',
            labelWidth: 120,
            width: 120,
            order: 10
          },
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'datetime',
            dataType: 'string',
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            formatter: (val, value, label) => {
              return val.planBeginTime.substring(0, 11)
            },
            labelWidth: 120,
            width: 120,
            order: 9,
            rules: [{
              required: true,
              message: '计划开始时间不能为空',
              trigger: 'change'
            }]
          },
          {
            label: '计划完成时间',
            prop: 'planEndTime',
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            formatter: (val, value, label) => {
              return val.planEndTime.substring(0, 11)
            },
            labelWidth: 120,
            width: 120,
            order: 8,
            rules: [{
              required: true,
              message: '计划完成时间不能为空',
              trigger: 'change'
            }]
          },
          {
            label: '实际工数',
            prop: 'actualDays',
            labelWidth: 120,
            order: 7,
            formslot: true
          },
          {
            label: '实际开始时间',
            prop: 'actualBeginTime',
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            formatter: (val, value, label) => {
              return val.actualBeginTime.substring(0, 11)
            },
            labelWidth: 120,
            width: 120,
            order: 6
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
            type: 'datetime',
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            formatter: (val, value, label) => {
              return val.actualEndTime.substring(0, 11)
            },
            labelWidth: 120,
            width: 120,
            order: 5

          },
          {
            label: '关联需求',
            prop: 'demandId',
            labelWidth: 120,
            order: 4,
            hide: true,
            type: 'select',
            filterable: true,
            dicUrl: '/api/blade-projectDemand/projectDemand/page',
            dicFormatter: (res) => {
              return res.data.records
            },
            props: {
              label: 'demandName',
              value: 'id'
            }
          },
          {
            label: '关联里程碑',
            prop: 'milepostName',
            labelWidth: 120,
            order: 3,
            hide: true,
            type: 'select',
            filterable: true,
            // dicUrl: '/api/blade-user/pageNewEntity',
            dicFormatter: (res) => {
              return res.data.records
            },
            props: {
              label: 'realName',
              value: 'id'
            }
          },
          {
            label: '内容描述',
            prop: 'remark',
            labelWidth: 120,
            order: 1,
            hide: true,
            maxlength: 50,
            span: 24,
            showWordLimit: true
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
            label: '模板上传',
            prop: 'excelFile',
            type: 'upload',
            drag: true,
            loadText: '模板上传中，请稍等',
            span: 24,
            propsHttp: {
              res: 'data'
            },
            data: {
              projectId: this.projectId
            },
            tip: '请上传 .xls,.xlsx 标准格式文件',
            action: '/api/projectTask/projectTask/importProject'
          },
          {
            label: '数据覆盖',
            prop: 'isCovered',
            type: 'switch',
            align: 'center',
            width: 80,
            dicData: [
              {
                label: '否',
                value: 0
              },
              {
                label: '是',
                value: 1
              }
            ],
            value: 0,
            slot: true,
            rules: [
              {
                required: true,
                message: '请选择是否覆盖',
                trigger: 'blur'
              }
            ]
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
    ...mapGetters(['projectId'])
  },
  methods: {
    beforeOpen(done, type) {
      if (['edit'].includes(type)) {
        getProjectDetail(this.form.id).then(res => {
          this.form = res.data.data
        })
      }
      done()
    },
    // 新增
    rowAdd() {
      this.$refs.crud.rowAdd()
      this.form.status = 0
    },
    // 新增子任务
    handleAdd(row, index) {
      this.$refs.crud.rowAdd()
      this.form.status = 0
      this.form.parentTaskName = row.taskName
      this.form.parentId = row.id
    },
    // 保存
    rowSave(row, done, loading) {
      this.form.projectId = this.projectId // 项目id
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
      update(row).then(() => {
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
    rowCell(row, index) {
      this.$refs.crud.rowCell(row, index)
      if (!row.$cellEdit) {
        update(row).then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        })
      }
    },
    rowCancel(row, index) {
      this.$refs.crud.rowCancel(row, index)
    },
    searchReset() {
      this.query = {}
      this.onLoad(this.page)
    },
    searchChange(params, done) {
      this.query = params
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
      getTreeList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        // this.page.total = data.total
        this.data = data
        this.setIndex(this.data)
        this.loading = false
      })
    },
    // 树形表格设置indx
    setIndex(data) {
      const queue = [...data]
      let loop = 0
      while (queue.length > 0) {
        loop++
        [...queue].forEach((child, i) => {
          queue.shift()
          if (loop === 1) {
            child.path = i
          }
          if (child.children && child.children.length > 0) {
            for (let ci = 0; ci < child.children.length; ci++) {
              child.children[ci].path = child.path + '.children.' + ci
            }
            queue.push(...child.children)
          }
        })
      }
    },
    // 导入
    rowImport() {
      this.excelBox = true
    },
    // 导出
    rowExport() {
      const account = func.toStr(this.search.account)
      const realName = func.toStr(this.search.realName)
      this.$confirm('是否导出用户数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NProgress.start()
        exportBlob(`/api/projectTask/projectTask/exportTask?${this.website.tokenHeader}=${getToken()}&account=${account}&realName=${realName}`).then(res => {
          downloadXls(res.data, `项目任务数据表${dateNow()}.xlsx`)
          NProgress.done()
        })
      })
    },
    uploadBefore(file, done, loading, column) {
      var newFile = new File([file], file.name, { projectId: this.projectId })
      done(newFile)
    },
    uploadAfter(res, done, loading, column) {
      window.console.log(column)
      this.excelBox = false
      this.refreshChange()
      done()
    },
    // 下载模板
    downloadTemplate() {
      exportBlob(`/api/projectTask/projectTask/exportTaskTemplate?${this.website.tokenHeader}=${getToken()}`).then(res => {
        downloadXls(res.data, '项目任务数据模板.xlsx')
      })
    }
  }
}
</script>

<style scoped>
  /** el-table 内的 el-form-item */
  .intable-form-item {
    margin-bottom: 3px;
  }
</style>
