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
      @row-update="rowUpdate"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot="menu" slot-scope="{row,size,type,index}">
        <el-button
          :icon="row.$cellEdit?'el-icon-plus':'el-icon-edit'"
          type="text"
          size="mini"
          @click="rowCell(row, row.index)"
        >{{ row.$cellEdit?'行保存':'行修改' }}</el-button>
        <el-button
          v-if="row.$cellEdit"
          type="text"
          icon="el-icon-cancel"
          size="mini"
          @click="rowCancel(row, row.index)"
        >取消</el-button>
      </template>
    </avue-crud>
  </basic-container>
</template>

<script>
import { getTreeList, getProjectDetail } from '../../api/projectProgress/projectTaskMaintain'

export default {
  name: 'ProjectPlanManage',
  data() {
    return {
      msg: '项目计划管理',
      loading: false,
      search: {},
      form: {},
      page: {
        pageSize: 10,
        currentPage: 1
      },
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
        // defaultExpandAll:true,
        searchBtnText: '查询',
        searchBtnIcon: 'el-icon-search',
        emptyBtnText: '重置',
        emptyBtnIcon: 'el-icon-refresh-left',
        searchSize: 'mini',
        searchShow: true,
        searchMenuSpan: 10,
        addBtn: false,
        delBtn: false,
        addTitle: '新增任务',
        editTitle: '编辑任务',
        cellBtn: false,
        menuWidth: 300,
        column: [
          {
            label: '任务名称',
            prop: 'taskName',
            labelWidth: 120,
            width: 150,
            searchPlaceholder: '请输入任务名称',
            search: true,
            order: 15,
            fixed: true,
            overHidden: true,
            editDisabled: true,
            rules: [{
              required: true,
              message: '任务名称不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '任务类型',
            prop: 'taskType',
            cell: true,
            type: 'select',
            dicUrl: '/api/blade-system/dict/dictionary?code=task_Type',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            labelWidth: 120,
            width: 120,
            order: 2,
            rules: [{
              required: true,
              message: '任务类型不能为空',
              trigger: '[change, blur]'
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
            order: 1,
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
            disabled: true,
            fixed: true,
            overHidden: true
          },
          {
            label: '负责人',
            prop: 'ownerId',
            type: 'select',
            search: true,
            labelWidth: 120,
            order: 12,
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
            order: 11,
            hide: true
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
            hide: true,
            labelWidth: 120,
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
            hide: true,
            labelWidth: 120,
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
            order: 7
          },
          {
            label: '实际开始时间',
            prop: 'actualBeginTime',
            type: 'datetime',
            cell: true,
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            formatter: (val, value, label) => {
              return val.actualBeginTime.substring(0, 11)
            },
            labelWidth: 120,
            order: 6
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
            type: 'datetime',
            cell: true,
            format: 'yyyy-MM-dd HH:mm:ss',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            formatter: (val, value, label) => {
              return val.actualEndTime.substring(0, 11)
            },
            labelWidth: 120,
            order: 5

          },
          {
            label: '实际进度率 ',
            prop: 'actualProgressRate',
            labelWidth: 120,
            order: 4,
            disabled: true,
          },
          {
            label: '关联需求',
            prop: 'demandId',
            labelWidth: 120,
            order: 3,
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
            order: 2,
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
            order: 0,
            hide: true,
            maxlength: 50,
            span: 24,
            showWordLimit: true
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
    rowCell(row, index) {
      if (row.$cellEdit) {
        update(row).then(() => {
          // this.onLoad(this.page)
          row.$cellEdit = false
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        }, error => {
          window.console.log(error)
        })
      } else {
        this.loopData(this.data, index, true)
      }
    },
    rowCancel(row, index) {
      this.loopData(this.data, index, false)
    },
    // 数据插入
    loopData(data, index, FT) {
      data.forEach(item => {
        if (item.index === index) {
          this.$set(item, '$cellEdit', FT)
          // item.$cellEdit = FT
          return
        }
        if (item.children) {
          this.loopData(item.children, index, FT)
        }
      })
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
    }
  }
}
</script>

<style scoped>

</style>
