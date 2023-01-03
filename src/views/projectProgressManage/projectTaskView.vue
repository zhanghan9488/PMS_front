<template>
  <basic-container>
    <div id="printArea">
      <avue-crud
        v-if="isShow"
        ref="crud"
        v-model="form"
        :option="option"
        :data="data"
        :table-loading="loading"
        :page.sync="page"
        :permission="permissionList"
        :search.sync="query"
        @search-change="searchChange"
        @search-reset="searchReset"
        @current-change="currentChange"
        @selection-change="selectionChange"
        @size-change="sizeChange"
        @refresh-change="refreshChange"
        @on-load="onLoad"
        :cell-style="cellStyle"
        @cell-click="cellClick"
      >
        <template slot-scope="{row}" slot="menuLeft">
          <el-button v-print="print" type="primary" size="mini" icon="el-icon-printer" @click="printMe()">打印</el-button>
        </template>
        <template slot="menu" slot-scope="{ row, size, type, index }">
          <el-button
            :size="size"
            type="text"
            v-if="(row.auditStatus === 1 && permission.taskview_view )"
            icon="el-icon-document-checked"
            @click="handleExamine(row)"
          >审核</el-button>
        </template>


      </avue-crud>
    </div>

    <el-dialog 
      v-dialogDrag
      title="任务详情" 
      :visible.sync="dialoghandleExamine"
      append-to-body
      destroy-on-close
      width="75%"
      :close-on-click-modal="false"
      class="avue-dialog"
      @opened="taskViewShOpened"
>
      <task-view-sh ref="taskViewSh" :task-id="taskId" @examineForm="examineData"  />
      <div class="avue-dialog__footer">
        <el-button size="mini" @click="dialoghandleExamine=false">取 消</el-button>
        <el-button size="mini" type="primary" @click="submitExamine">确 定</el-button>
      </div>
      </el-dialog> 
    <!--任务查看详情-->
    <el-dialog
      v-dialogDrag
      :visible.sync="viewVisible"
      title="任务详情"
      width="75%"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
      class="avue-dialog"
      @opened="taskViewOpened"
    >
      <task-view ref="taskView" :task-id="taskId" />
    </el-dialog>
  </basic-container>
</template>

<script>
import { getTreeList, getToExamine } from "../../api/projectProgress/ProjectTaskView"
// import option from '@/const/projectTaskMaintain/projectTaskMaintain'
import { getSelectedPersonnel } from "@/api/projectInforManage/projectPersonnelManage";
// import { getToExamine } from "../../../api/projectProgress/ProjectTaskView"

import { mapGetters } from "vuex";
import TaskView from "./componets/taskview";
import TaskViewSh from "./componets/taskviewSh";

export default {
  name: "ProjectTaskMaintain",
  components: { TaskView , TaskViewSh},
  data() {
    return {
      msg: "项目任务查看",
      loading: false,
      // 按钮loading
      buttonLoading: {
        export: false,
      },
      search: {},
      form: {},
      formOption: {
        submitBtn: false,
        emptyBtn: false,
        column: [
          {
            prop: "actualDays",
            type: "datetime",
          },
        ],
      },
      page: {
        pageSize: 10,
        currentPage: 1,
      },
      query: {
        projectId: this.$store.getters.projectId,
      },
      selectionList: [],
      data: [],
      option: {
        height: "calc(70vh)",
        tip: false,
        tree: true,
        border: true,
        index: false,
        selection: true,
        rowKey: "id",
        rowParentKey: "parentId",
        defaultExpandAll: true,
        searchBtnText: "查询",
        searchBtnIcon: "el-icon-search",
        emptyBtnText: "重置",
        emptyBtnIcon: "el-icon-refresh-left",
        searchSize: "mini",
        searchShow: true,
        searchMenuSpan: 4,
        searchSpan: 4,
        addBtn: false,
        editBtn: false,
        delBtn: false,
        dialogWidth: "70%",
        // addTitle: "新增任务",
        // editTitle: "编辑任务",
        cellBtn: false,
        menuWidth: 120,
        column: [
          {
            label: "任务名称",
            prop: "taskName",
            labelWidth: "120",
            minWidth: 180,
            searchPlaceholder: "任务名称",
            search: true,
            searchLabel: "",
            searchLabelWidth: 5,
            order: 17,
            fixed: true,
            overHidden: true,
            maxlength: 50,
            rules: [
              {
                required: true,
                message: "任务名称不能为空",
                trigger: "blur",
              },
            ],
            enter: ({ value, column }) => {
              console.log("回车事件", value, column);
            },
          },
          {
            label: "编号",
            prop: "taskNo",
            type: "index",
            sortable: true,
            addDisplay: false,
            display: false,
            fixed: true,
            width: 70,
          },
          {
            label: "任务类型",
            prop: "taskType",
            type: "select",
            dicUrl: "/api/blade-system/dict/dictionary?code=task_type",
            props: {
              label: "dictValue",
              value: "dictKey",
            },
            dataType: "number",
            labelWidth: 120,
            width: 80,
            order: 15,
            rules: [
              {
                required: true,
                message: "任务类型不能为空",
                trigger: "[change, blur]",
              },
            ],
          },
          {
            label: "状态",
            prop: "taskState",
            type: "select",
            disabled: true,
            dicUrl: "/api/blade-system/dict/dictionary?code=project_task_state",
            props: {
              label: "dictValue",
              value: "dictKey",
            },
            dataType: "number",
            labelWidth: 120,
            width: 100,
            order: 4,
            search: true,
            searchLabel: "",
            searchLabelWidth: 5,
            searchPlaceholder: "状态",
            rules: [
              {
                required: true,
                message: "状态不能为空",
                trigger: "[change, blur]",
              },
            ],
          },
          {
            label: "优先级",
            prop: "priorityLevel",
            type: "input",
            // dicUrl: '/api/blade-system/dict/dictionary?code=project_task_priority',
            labelWidth: 120,
            width: 60,
            order: 16,
            maxlength: 3,
            rules: [
              {
                required: true,
                message: "优先级不能为空",
                trigger: "blur",
              },
              {
                pattern: /^\d{0,3}$/,
                message: "优先级只能输入3位以内数字",
                trigger: "blur",
              },
            ],
          },
          {
            label: "父节点任务名称",
            prop: "parentId",
            type: "tree",
            props: {
              label: "taskName",
              value: "id",
            },
            dicData: [],
            // dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
            labelWidth: 120,
            order: 14,
            hide: true,
            formslot: true,
            fixed: true,
            overHidden: true,
          },
          {
            label: "所属地",
            prop: "cityKey",
            hide: true,
          },
          {
            label: "负责人",
            prop: "ownerId",
            labelWidth: 120,
            width: 110,
            order: 15,
            search: true,
            searchLabel:'',
            searchLabelWidth:5,
            searchPlaceholder:'负责人',
            type: "select",
            cell: true,
            filterable: true,
            // dicUrl: '/api/blade-projectMember/projectMember/allMemberList?projectId=' + this.$store.getters.projectId,
            dicFormatter: (res) => {
              return res.data;
            },
            dicData: [],
            props: {
              label: "realName",
              value: "userId",
            },
          },
          {
            label: "前置任务",
            prop: "preTaskId",
            dataType: "number",
            type: "tree",
            hide: true,
            props: {
              label: "taskName",
              value: "taskNo",
              desc: "taskNo",
            },
            dicData: [],
            // dicUrl: '/api/projectTask/projectTask/getTask?projectId=' + this.$store.getters.projectId,
            nodeClick: (data, node, nodeComp) => {
              if (this.form.taskNo === node.data.taskNo) {
                this.$message({
                  type: "warning",
                  message: "不能选择自己作为前置任务!",
                });
                data.preTaskId = undefined;
                this.form.preTaskId = undefined;
              }
            },
            cell: true,
            labelWidth: 120,
            minWidth: 160,
            order: 13,
          },
          {
            label: "计划工数",
            prop: "planDays",
            type: "input",
            labelWidth: 120,
            order: 10,
            cell: true,
            append: "天",
            width: 100,
            maxlength: 50
          },
          {
            label: "日期范围",
            prop: 'daterange',
            type: 'date',
            hide: true,
            format:'yyyy-MM-dd',
            valueFormat:'yyyy-MM-dd HH:mm:ss',
            searchRange:true,
            search: true,
            searchLabel:'',
            searchLabelWidth:5,
            startPlaceholder: '计划开始',
            endPlaceholder: '日期范围',
          },
          {
            label: "计划开始时间",
            prop: "planBeginTime",
            type: "date",
            cell: true,
            dataType: "string",
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd HH:mm:ss",
            overHidden: true,
            labelWidth: 120,
            width: 150,
            order: 9,
            pickerOptions: {
              disabledDate(time) {
                return time.getTime() < Date.now() - 8.64e7
              }
            },
          },
          {
            label: "计划完成时间",
            prop: "planEndTime",
            type: "date",
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd HH:mm:ss",
            formatter: (val, value, label) => {
              return val.planEndTime.substring(0,10)
            },
            overHidden: true,
            disabled: true,
            labelWidth: 120,
            width: 150,
            order: 8,
          },
          {
            label: "计划进度率",
            prop: "planProgressRate",
            labelWidth: 120,
            append: "%",
            formatter: (val, value, label) => {
              return this.NumberMu(value, 100);
            },
            formslot: true,
            hide: true,
            disabled: true,
            display: false,
          },
          // {
          //   label: '顺序号',
          //   prop: 'sortIndex',
          //   labelWidth: 120,
          //   minWidth: 75,
          //   order: 11,
          //   formslot: true,
          //   maxlength: 3,
          //   rules: [
          //     {
          //       pattern: /^\d{0,3}$/,
          //       message: '顺序号只能输入3位以内数字',
          //       trigger: 'blur'
          //     }
          //   ]
          // },
          {
            label: "实际工数",
            prop: "actualDays",
            append: "天",
            labelWidth: 120,
            order: 7,
            disabled: true,
          },
          {
            label: "实际开始时间",
            prop: "actualBeginTime",
            type: "date",
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd HH:mm:ss",
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            width: 150,
            order: 6,
          },
          {
            label: "实际结束时间",
            prop: "actualEndTime",
            type: "date",
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd HH:mm:ss",
            overHidden: true,
            disabled: true,
            // hide: true,
            labelWidth: 120,
            width: 150,
            order: 5,
          },
          {
            label: "实际进度率%",
            prop: "actualProgressRate",
            formatter: (val, value, label) => {
              return this.NumberMu(value, 100);
            },
            labelWidth: 120,
            append: "%",
            formslot: true,
            // hide: true,
            disabled: true,
            display: false,
          },
          {
            label: "关联需求",
            prop: "demandId",
            labelWidth: 120,
            order: 2,
            hide: true,
            type: "select",
            filterable: true,
            dicUrl:
              this.$store.getters.projectId != null
                ? "/api/blade-projectDemand/projectDemand/page?projectId=" +
                  this.$store.getters.projectId
                : "",
            dicFormatter: (res) => {
              return res.data.records;
            },
            props: {
              label: "demandName",
              value: "id",
            },
          },
          {
            label: "关联里程碑",
            prop: "milepostId",
            labelWidth: 120,
            order: 3,
            hide: true,
            type: "select",
            filterable: true,
            dicUrl:
              this.$store.getters.projectId != null
                ? "/api/blade-projectMilepost/projectMilepost/list?projectId=" +
                  this.$store.getters.projectId
                : "",
            dicFormatter: (res) => {
              return res.data.records;
            },
            props: {
              label: "milepostName",
              value: "id",
            },
          },
          {
            label: "驳回次数",
            prop: "rejectCount",
            type: "input",
          },
          {
            label: "内容描述",
            prop: "remark",
            labelWidth: 120,
            order: 0,
            component: "AvueUeditor",
            params: {
              options: {
                action: "/api/blade-resource/oss/endpoint/put-file-attach",
                customConfig: {
                  // 编辑器不自动被内容撑高
                  autoHeightEnabled: true,
                  // 初始容器高度
                  initialFrameHeight: 240,
                  elementPathEnabled: false,
                  wordCount: false,
                  enableAutoSave: false,
                  // 初始容器宽度
                  initialFrameWidth: "100%",
                }, // wangEditor编辑的配置
                props: {
                  res: "data",
                  url: "link",
                  name: "originalName",
                },
              },
            },
            hide: true,
            minRows: 3,
            span: 24,
          },
        ],
      },
      excelBox: false,
      excelForm: {},
      excelOption: {
        submitBtn: false,
        emptyBtn: false,
        column: [
          {
            label: "数据上传",
            prop: "excelFile",
            type: "upload",
            drag: true,
            span: 24,
            propsHttp: {
              res: "data",
            },
            data: {
              projectId: this.$store.getters.projectId,
            },
            limit: 1,
            tip: "请上传 .xls,.xlsx 标准格式文件",
            action: "/api/projectTask/projectTask/importProject",
          },
          {
            label: "模板下载",
            prop: "excelTemplate",
            formslot: true,
            span: 24,
          },
        ],
      },
      // 任务详情
      viewVisible: false,
      dialoghandleExamine:false,
      taskId: "",
      examineForm: {},
      isShow:true,
      print: {
        id: 'printArea',
        popTitle: '打印', // 打印配置页上方标题
        extraHead: '', //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
        preview: '', // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
        previewTitle: '', // 打印预览的标题（开启预览模式后出现）,
        previewPrintBtnLabel: '', // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
        zIndex: '', // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
        previewBeforeOpenCallback() {}, //预览窗口打开之前的callback（开启预览模式调用）
        previewOpenCallback() {}, // 预览窗口打开之后的callback（开启预览模式调用）
        beforeOpenCallback(vue) {
        }, // 开启打印前的回调事件
        openCallback(vue) {
          vue.isShow = false
          vue.$nextTick(() => {
            vue.isShow = true
            vue.option.menu = true
            vue.option.height = 'calc(70vh)'
            vue.option.searchShow = true
            vue.option.header = true
            let arr = ['taskName', 'taskState', 'daterange', 'ownerId']
            for (const i in arr) {
              const column = vue.findObject(vue.option.column, arr[i])
              column.search = true // 隐藏搜索
            }
          })
        }, // 调用打印之后的回调事件
        closeCallback(vue) {
          vue.isShow = false
          vue.$nextTick(() => {
            vue.isShow = true
            vue.option.menu = true
            vue.option.height = 'calc(70vh)'
            vue.option.searchShow = true
            vue.option.header = true
            let arr = ['taskName', 'taskState', 'daterange', 'ownerId']
            for (const i in arr) {
              const column = vue.findObject(vue.option.column, arr[i])
              column.search = true // 隐藏搜索
            }
          })
        }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
        url: '',
        standard: '',
        extraCss: '',
      },
    };
  },
  computed: {
    ...mapGetters(["permission", "projectId"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectTask_add, false),
        viewBtn: this.vaildData(this.permission.projectTask_view, false),
        delBtn: this.vaildData(this.permission.projectTask_delete, false),
        editBtn: this.vaildData(this.permission.projectTask_edit, false),
      };
    },
    ids() {
      const ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
    $route: function () {
      this.$store.dispatch("SetHide", true);
    },
  },
  watch: {
    projectId(val) {
      if (val) {
        this.query.projectId = val;
        this.initData();
        this.onLoad(this.page, this.query);
      }
    },
    $route() {
      console.log("route");
    },
  },
  methods: {
    handleExamine(row){
      this.dialoghandleExamine=true
      this.taskId = row.id;

    },
    examineData(data) {
      this.examineForm = data
    },
    submitExamine() {
      getToExamine(this.examineForm).then(() => {
        this.onLoad(this.page);
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        this.dialoghandleExamine = false
      }, error => {
        window.console.log(error)
      })
    },
    //行样式
    cellStyle({ column, columnIndex }) {
      if (column.property === "taskName") {
        return {
          color: "#409EFF",
        };
      }
    },
    cellClick(row, column) {
      if (column.property === "taskName") {
        // this.$refs.crud.rowView(row)
        this.viewVisible = true;
        this.taskId = row.id;
      }
    },
    taskViewOpened() {
      this.$refs.taskView.getTaskView();
      this.$refs.taskView.getLogData();
    },
    taskViewShOpened() {
      this.$refs.taskViewSh.getTaskViewSh()
      // debugger
      this.$refs.taskViewSh.getLogData();
      // this.$refs.taskViewSh.getTojlExamine();
    },
    // openInitData弹窗获取父节点
    openInitData() {
      getTreeList(undefined, undefined, { projectId: this.projectId }).then(
        (res) => {
          const column = this.findObject(this.option.column, "parentId");
          const precolumn = this.findObject(this.option.column, "preTaskId");
          column.dicData = res.data.data;
          precolumn.dicData = res.data.data;
        }
      );
    },
    selectionChange(list) {
      this.selectionList = list;
    },
    searchReset() {
      this.query = {
        projectId: this.projectId,
      };
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      this.query = params;
      this.query.projectId = this.projectId;
      this.page.currentPage = 1;
      this.onLoad(this.page, params);
      done();
    },
    currentChange(currentPage) {
      this.page.currentPage = currentPage;
    },
    sizeChange(pageSize) {
      this.page.pageSize = pageSize;
    },
    refreshChange() {
      this.onLoad(this.page, this.query);
    },
    async onLoad(page, params) {
      if (!this.query.projectId) {
        return;
      }
      await this.initData();
      await this.getList(page, params);
      await this.loopListData(this.data);
      if (
        !this.query.taskName &&
        !this.query.ownerId &&
        !this.query.taskState
      ) {
        await this.openInitData();
        // 父节点和前置任务数据
        const column = this.findObject(this.option.column, "parentId");
        const precolumn = this.findObject(this.option.column, "preTaskId");
        column.dicData = JSON.parse(JSON.stringify(this.data)); // 序列化
        precolumn.dicData = JSON.parse(JSON.stringify(this.data));
      }
    },
    getList(page, params = {}) {
      let queryData = Object.assign(params, this.query);
      if(this.query.daterange){
        queryData.planStartTimeStart = this.query.daterange[0];
        queryData.planStartTimeEnd = this.query.daterange[1];
        delete queryData.daterange;
      }
      this.loading = true;
      return new Promise((resolve) => {
        getTreeList(
          page.currentPage,
          page.pageSize,
          Object.assign(params, this.query),
          queryData
        ).then((res) => {
          const data = res.data.data;
          // this.page.total = data.total
          this.data = data;
          this.loading = false;
          resolve();
          return;
        });
      });
    },
    // 格式化数据
    loopListData(data) {
      data.forEach((item) => {
        if (item.children.length > 0) {
          this.loopListData(item.children);
        }
        if (item.preTaskId === 0) {
          item.preTaskId = "";
        }
        if (item.ownerId === 0) {
          item.ownerId = "";
        }
      });
    },
    // 切换项目时，获取负责人数据
    initData() {
      getSelectedPersonnel(this.projectId).then((res) => {
        const column = this.findObject(this.option.column, "ownerId");
        column.dicData = res.data.data;
      });
    },
    printMe() {
        this.$refs.crud.doLayout()
        this.option.height = undefined
        this.option.menu = false // 隐藏操作栏
        this.option.header = false // 隐藏头部操作
      let arr = ['taskName', 'taskState', 'daterange', 'ownerId']
      for (const i in arr) {
        const column = this.findObject(this.option.column, arr[i])
        column.search = false // 隐藏搜索
      }


    }
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch("SetHide", false);
    next();
  },
};
</script>

<style lang="scss">
/** el-table 内的 el-form-item */
/deep/ .el-table__row {
  height: 100px !important;
  padding: 0 !important;
}
@page {
  size: auto;
  margin: 3mm;
}

html {
  background-color: #ffffff;
  height: auto;
  margin: 0px;
}
</style>
