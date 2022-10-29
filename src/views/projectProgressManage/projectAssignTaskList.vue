<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="data"
      :table-loading="loading"
      :page.sync="page"
    >

    </avue-crud>

  </basic-container>
</template>

<script>
import { getTreeList,} from '../../api/projectProgress/projectAssignTaskList'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { dateNow } from '@/util/date'
import { exportBlob } from '@/api/common'
import { mapGetters } from 'vuex'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'

export default {
  name: 'ProjectAssignTask',
  data() {
    return {
      projectTask: '',//来源id
      msg: '指定任务列表',
      loading: false,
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
        cellBtn: false,
        menuWidth: 300,
        menu:false,
        column: [
          {
            label: '任务名称',
            prop: 'taskName',
            labelWidth: 120,
            width: 150,
            searchPlaceholder: '请输入任务名称',
            search: false,
            order: 15,
            fixed: true,
            overHidden: true,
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
            width: 80,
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
            labelWidth: 120,
            width: 70,
            order: 2,
            rules: [{
              required: true,
              message: '状态不能为空',
              trigger: '[change, blur]'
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
            width: 60,
            order: 14,
            rules: [{
              required: true,
              message: '优先级不能为空',
              trigger: 'blur'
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
            fixed: true,
            overHidden: true
          },
          {
            label: '负责人',
            prop: 'ownerId',
            labelWidth: 120,
            order: 12,
            search: false,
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
            width: 70,
            order: 11
          },
          {
            label: '前置任务',
            prop: 'preTaskId',
            type: 'tree',
            hide: true,
            props: {
              label: 'taskName',
              value: 'taskNo'
            },
            dicUrl: '/api/projectTask/projectTask/getTask',
            labelWidth: 120,
            width: 100,
            order: 10
          },
          {
            label: '计划开始时间',
            prop: 'planBeginTime',
            type: 'date',
            cell: true,
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            overHidden: true,
            labelWidth: 120,
            width: 140,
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
            type: 'date',
            cell: true,
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            // formatter: (val, value, label) => {
            //   return val.planEndTime.substring(0, 11)
            // },
            overHidden: true,
            labelWidth: 120,
            width: 140,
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
            width: 70,
            order: 7,
            formslot: true
          },
          {
            label: '实际开始时间',
            prop: 'actualBeginTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            overHidden: true,
            hide: false,
            labelWidth: 120,
            width: 140,
            order: 6
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            overHidden: true,
            hide: false,
            labelWidth: 120,
            width: 140,
            order: 5

          },
          {
            label: '任务进度率',
            prop: 'actualProgressRate',
            overHidden: true,
            hide: false,
            labelWidth: 120,
            width: 90,
          },
          {
            label: '备注',
            prop: 'remark',
            overHidden: true,
            hide: false,
            labelWidth: 120,
            width: 100,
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

        ]
      },
    }
  },
  computed: {
    ...mapGetters(['projectId'])
  },
  mounted() {
    /*let params = this.$route.params;
    console.log('params==>',params);
    this.projectTask = params && params.projectTask;*/
    let query = this.$route.query;
    console.log('query.projectTask==>',query.projectTask);
    this.projectTask = query && query.projectTask;
    // this.projectTask = '1583026721314775041';//测试数据
    this.getList();
  },
  methods: {
    //获取列表
    getList() {
      this.loading = true;
      getTreeList(undefined, undefined, { projectId: this.projectId,projectTask: this.projectTask }).then(res => {
        const data = res.data.data;
        this.data = data;
        this.setTableIndex(this.data);
        this.loading = false;
      });
    },

    // 树形列表index层级，实现方法（可复制直接调用）
    setTableIndex(arr, index) {
      arr.forEach((item, key) => {
        item.index = key
        if (index) {
          item.index = index + '-' + (key + 1)
        }
        if (item.children) {
          this.setTableIndex(item.children, item.index)
        }
      })
    },
  }
}
</script>

<style scoped>
  /** el-table 内的 el-form-item */
  .intable-form-item {
    margin-bottom: 3px;
  }
</style>
