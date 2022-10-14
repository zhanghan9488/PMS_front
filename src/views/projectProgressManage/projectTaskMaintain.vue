<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="data"
      @row-save="rowSave"
      @row-update="rowUpdate"
      @row-del="rowDel">
      <template slot-scope="{row}" slot="status">
        <!--<el-tag :type="row.status === 0 ?'success': 'info'">{{ row.status === 0 ? '正常':'异常' }}</el-tag>-->
        <el-form-item class="intable-form-item">
          <el-select v-model="row.status" placeholder="请选择" size="mini">
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"/>
          </el-select>
        </el-form-item>
      </template>
      <template slot-scope="{row}" slot="priorityLevel">
        <el-select v-model="row.priorityLevel" placeholder="请选择" size="mini">
          <el-option
            v-for="item in priorityOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"/>
        </el-select>
      </template>
      <!--优先级-->
      <template slot-scope="scope" slot="priorityLevelForm">
        <el-select v-model="form.priorityLevel" placeholder="请选择" size="mini">
          <el-option
            v-for="item in priorityOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"/>
        </el-select>
      </template>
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
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="$refs.crud.rowAdd()">新增</el-button>
        <el-button type="primary" size="mini" icon="el-icon-upload2" @click="searchSubmit(row)">导入</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="searchSubmit(row)">导出</el-button>
        <el-button type="primary" size="mini" icon="el-icon-download" @click="searchSubmit(row)">下载模板</el-button>
      </template>
      <template slot="menu" slot-scope="{row,size,type}">
        <el-button :size="size" type="text" @click="handleAdd(row)">添加</el-button>
      </template>

    </avue-crud>
  </basic-container>
</template>

<script>
export default {
  name: 'ProjectTaskMaintain',
  data() {
    return {
      msg: '项目任务维护',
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
      statusOptions: [
        {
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
        }
      ],
      priorityOptions: [
        {
          value: '0',
          label: '进行中'
        },
        {
          value: '1',
          label: '未开始'
        },
        {
          value: '2',
          label: '延迟'
        },
        {
          value: '3',
          label: '低'
        }
      ],
      data: [
        {
          id: 10,
          taskName: '事件1',
          number: 50,
          preTaskId: '无',
          priorityLevel: '0'
        },
        {
          id: 1,
          taskName: '事件1',
          number: 100,
          preTaskId: '无',
          priorityLevel: '0',
          children: [
            {
              parentId: 1,
              id: 2,
              taskName: '事件2',
              number: 10,
              preTaskId: '无',
              priorityLevel: '0'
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
        column: [
          {
            label: '编号',
            prop: 'number',
            sortable: true,
            addDisplay: false
          },
          {
            label: '任务名称',
            prop: 'taskName',
            labelWidth: 120,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请输入任务名称',
            search: true,
            order: 15
          },
          {
            label: '状态',
            prop: 'status',
            labelWidth: 120,
            order: 2
          },
          {
            label: '优先级',
            prop: 'priorityLevel',
            labelWidth: 120,
            order: 14,
            formslot: true
          },
          {
            label: '父节点任务名称',
            prop: 'parentId',
            labelWidth: 120,
            order: 13,
            hide: true,
            formslot: true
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
            labelWidth: 120,
            order: 9
          },
          {
            label: '计划完成时间',
            prop: 'planEndTime',
            labelWidth: 120,
            order: 8
          },
          {
            label: '实际工数',
            prop: 'actualDays',
            labelWidth: 120,
            order: 7,
            hide: true,
            formslot: true
          },
          {
            label: '实际开始时间',
            prop: 'actualBeginTime',
            labelWidth: 120,
            order: 6,
            hide: true,
            formslot: true
          },
          {
            label: '实际结束时间',
            prop: 'actualEndTime',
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
      }
    }
  },
  methods: {
    // 新增
    rowAdd() {

    },
    // 保存
    rowSave() {

    },
    // 更新
    rowUpdate() {

    },
    // 删除
    rowDel() {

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
