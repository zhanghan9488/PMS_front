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
      <template slot-scope="{row,index}" slot="menu"/>
      <!--父节点任务名称-->
      <template slot-scope="scope" slot="parentIdForm">
        <el-input v-model="form.parentId" placeholder="无"/>
      </template>
      <!--实际工数-->
      <template slot-scope="scope" slot="actualDaysForm">
        <el-input v-model="form.actualDays" placeholder="请输入"/>
      </template>
      <!--实际开始时间-->
      <template slot-scope="scope" slot="actualBeginTimeForm">
        <el-date-picker
          v-model="form.actualBeginTime"
          type="date"
          placeholder="选择日期"/>
      </template>
      <!--实际结束时间-->
      <template slot-scope="scope" slot="actualEndTimeForm">
        <el-date-picker
          v-model="form.actualEndTime"
          type="date"
          placeholder="选择日期"/>
      </template>
      <!--关联需求-->
      <template slot-scope="scope" slot="demandIdForm">
        <el-input v-model="form.actualDays" placeholder="请输入"/>
      </template>
      <!--关联里程碑-->
      <template slot-scope="scope" slot="milepostIdForm">
        <el-input v-model="form.actualDays" placeholder="请输入"/>
      </template>
      <!--内容描述-->
      <template slot-scope="scope" slot="remarkForm">
        <el-input v-model="form.remark" :style="{ width: '235%' }" type="textarea" placeholder="请输入"/>
      </template>
      <template slot="searchMenu" slot-scope="{row,mini}">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="rowAdd()">新增</el-button>
        <el-button type="primary" size="mini" icon="el-icon-upload2" @click="rowImport(row)">导入</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="rowExport(row)">导出</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="downloadTemplate(row)">下载模板</el-button>
      </template>
      <template slot="menu" slot-scope="{row,size,type, index}">
        <el-button :size="size" type="text" icon="el-icon-plus" @click="handleAdd(row)">添加</el-button>
        <el-button
          :icon="row.$cellEdit?'el-icon-plus':'el-icon-edit'"
          type="text"
          size="small"
          @click="$refs.crud.rowCell(row, index)"
        >{{ row.$cellEdit?'行保存':'行修改' }}</el-button>
        <el-button
          v-if="row.$cellEdit"
          type="text"
          icon="el-icon-cancel"
          size="small"
          @click="$refs.crud.rowCancel(row,index)"
        >取消</el-button>
      </template>

    </avue-crud>

    <!--导入-->
    <el-dialog
      :visible.sync="excelBox"
      title="项目数据导入"
      append-to-body
      width="555px">
      <avue-form :option="excelOption" v-model="excelForm" :upload-after="uploadAfter">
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
import { getTreeList, getProjectDetail, add, update, templateBlob, exportBlob } from '../../api/projectProgress/projectTaskMaintain'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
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
      data: [
        {
          id: 10,
          taskName: '事件1',
          number: 50,
          preTaskId: '无',
          priorityLevel: '0',
          planEndTime: '2022-10-13 08:39:39',
          status: '0'
        },
        {
          id: 1,
          taskName: '事件1',
          number: 100,
          preTaskId: '无',
          priorityLevel: '0',
          status: '0',
          children: [
            {
              parentId: 1,
              id: 2,
              taskName: '事件2',
              number: 10,
              preTaskId: '无',
              priorityLevel: '0',
              status: '0'
            }
          ]
        }
      ],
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
            prop: 'number',
            sortable: true,
            addDisplay: false,
            editDisplay: false,
            fixed: true
          },
          {
            label: '任务名称',
            prop: 'taskName',
            labelWidth: 120,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请输入任务名称',
            search: true,
            order: 15,
            fixed: true
          },
          {
            label: '状态',
            prop: 'status',
            labelWidth: 120,
            order: 2,
            cell: true,
            type: 'select',
            addDisabled: true,
            dicData: [
              {
                value: '1',
                label: '进行中'
              },
              {
                value: '0',
                label: '未开始'
              },
              {
                value: '4',
                label: '延迟'
              },
              {
                value: '3',
                label: '已完成'
              }],
            rules: [{
              required: true,
              message: '状态不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '优先级',
            prop: 'priorityLevel',
            labelWidth: 120,
            order: 14,
            formslot: true,
            cell: true,
            type: 'select',
            dicData: [{
              value: '0',
              label: '紧急'
            },
            {
              value: '1',
              label: '高'
            },
            {
              value: '2',
              label: '中'
            },
            {
              value: '3',
              label: '低'
            }],
            rules: [{
              required: true,
              message: '优先级不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '父节点任务名称',
            prop: 'parentId',
            labelWidth: 120,
            order: 13,
            hide: true,
            formslot: true,
            addDisabled: true,
            fixed: true
          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            order: 12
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
            labelWidth: 120,
            order: 10
          },
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'date',
            valueFormat: 'YYYY-MM-dd',
            labelWidth: 120,
            order: 9
          },
          {
            label: '计划完成时间',
            prop: 'planEndTime',
            type: 'date',
            valueFormat: 'YYYY-MM-dd',
            labelWidth: 120,
            order: 8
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
            type: 'date',
            valueFormat: 'YYYY-MM-dd',
            prop: 'actualBeginTime',
            labelWidth: 120,
            order: 6,
            hide: true,
            formslot: true
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
            type: 'date',
            valueFormat: 'YYYY-MM-dd',
            labelWidth: 120,
            order: 5,
            hide: true,
            formslot: true

          },
          {
            label: '关联需求',
            prop: 'demandId',
            labelWidth: 120,
            order: 4,
            hide: true,
            formslot: true
          },
          {
            label: '关联里程碑',
            prop: 'milepostId',
            labelWidth: 120,
            order: 3,
            hide: true,
            formslot: true
          },
          {
            label: '内容描述',
            prop: 'remark',
            labelWidth: 120,
            order: 1,
            hide: true,
            formslot: true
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
            tip: '请上传 .xls,.xlsx 标准格式文件',
            action: '/api/blade-user/import-user'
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
      this.form.status = '0'
    },
    // 保存
    rowSave(row, done, loading) {
      add(row).then(() => {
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
    rowDel() {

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
        this.data = data.records
        this.loading = false
      })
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
        exportBlob(`/api/blade-user/export-user?${this.website.tokenHeader}=${getToken()}&account=${account}&realName=${realName}`).then(res => {
          downloadXls(res.data, `用户数据表${dateNow()}.xlsx`)
          NProgress.done()
        })
      })
    },
    uploadAfter(res, done, loading, column) {
      window.console.log(column)
      this.excelBox = false
      this.refreshChange()
      done()
    },
    // 下载模板
    downloadTemplate() {
      templateBlob(`/api/blade-user/export-template?${this.website.tokenHeader}=${getToken()}`).then(res => {
        downloadXls(res.data, '用户数据模板.xlsx')
      })
    },
    // 新增子任务
    handleAdd() {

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
