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
      </avue-crud>
  
      <!--任务查看详情-->
      <el-dialog
        v-dialogDrag
        :visible.sync="viewVisible"
        title="任务详情"
        width="70%"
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
  import { getList ,getProjectCity} from "../../api/projectProgress/projectTaskAllView"
  // import option from '@/const/projectTaskMaintain/projectTaskMaintain'
  import { mapGetters } from "vuex";
  import TaskView from "./componets/taskview";
  
  export default {
    name: "ProjectTaskMaintain",
    components: { TaskView },
    data() {
      return {
        msg: "全员任务查看",
        loading: false,
        sizeForm: 'small',
          daySection:[],
          // 日期选择器做选择限定
          startDate: '',
  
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
          cityKey: this.cityDataFirstKey,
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
          // rowKey: "id",
          // rowParentKey: "parentId",
          // defaultExpandAll: false,
          searchBtnText: "查询",
          searchBtnIcon: "el-icon-search",
          emptyBtnText: "重置",
          emptyBtnIcon: "el-icon-refresh-left",
          searchSize: "mini",
          searchShow: true,
          searchMenuSpan: 4,
          addBtn: false,
          editBtn: false,
          delBtn: false,
          dialogWidth: "70%",
          addTitle: "新增任务",
          editTitle: "编辑任务",
          cellBtn: false,
          // menuWidth: 270,
          menu:false,
          column: [
  
            {
              label: "编号",
              prop: "taskNo",
              type: "index",
              // sortable: false,
              addDisplay: false,
              display: false,
              // fixed: true,
              width: 70,
            },
            {
              label: "所属地",
              prop: "cityKey",
              type:"select",
              order:16,
              search:true,
              searchLabel:"",
              searchLabelWidth:5,
              searchPlaceholder: "所属地",
              dataType: "number",
              // dicUrl: "/api/blade-projectCityManager/projectCityManager/queryCityByManager",
              props: {
                label: "dictValue",
                value: "dictKey",
              },
              dicData: this.cityData,
  
            },
            {
              label: "负责人",
              prop: "ownerName",
              labelWidth: 120,
              width: 110,
              search:true,
              searchLabel:"",
              searchLabelWidth:5,
              order:13,
              searchPlaceholder: "负责人",
              cell: true,
              filterable: true,
            },
            {
              label:"项目名称",
              prop:"projectName",
              type:"input",
              search:true,
              order:15,
              searchLabel:"",
              searchLabelWidth:5,
              searchPlaceholder: "项目名称",
            },
            {
              label: "任务名称",
              prop: "taskName",
              labelWidth: "120",
              minWidth: 180,
              order:14,
              searchPlaceholder: "任务名称",
              search: true,
              searchLabel: "",
              searchLabelWidth: 5,
              // fixed: true,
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
              label: "状态",
              prop: "taskState",
              type: "select",
              // disabled: true,
              search: true,
              searchLabel: "",
              searchLabelWidth: 5,
              searchPlaceholder: "状态",
              order:12,
              dicUrl: "/api/blade-system/dict/dictionary?code=project_task_state",
              props: {
                label: "dictValue",
                value: "dictKey",
              },
              dataType: "number",
              labelWidth: 120,
              width: 100,
  
            },
  
            {
              label: "计划工数",
              prop: "planDays",
              type: "input",
              labelWidth: 120,
              hide: true,
              order: 10,
              cell: true,
              append: "天",
              width: 150,
              blur: ({ value, column }) => {
                console.log(value, "value");
                this.computingTime();
              },
              maxlength: 50,
              rules: [
                {
                  required: true,
                  message: "计划工数不能为空",
                  trigger: "blur",
                },
                {
                  pattern: /^\d+$/,
                  message: "计划工数为非负整数",
                  trigger: "blur",
                },
              ],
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
              // pickerOptions: {
              //   disabledDate(time) {
              //     return time.getTime() < Date.now() - 8.64e7
              //   }
              // },
            },
            {
              label: "计划完成时间",
              prop: "planEndTime",
              type: "date",
              format: "yyyy-MM-dd",
              valueFormat: "yyyy-MM-dd HH:mm:ss",
              // formatter: (val, value, label) => {
              //   return val.planEndTime.substring(0, 11)
              // },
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
                return parseInt(value * 100);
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
              formslot: true,
              hide: true,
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
              label: "实际进度率",
              labelWidth: 140,
              prop: "actualProgressRate",
              formatter: (val, value, label) => {
                return parseInt(value * 100);
              },
              append: "%",
              formslot: true,
              // hide: true,
              disabled: true,
              display: false,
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
        taskId: "",
        cityData:[],
        cityDataFirstKey:'',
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
    //   projectId(val) {
    //     if (val) {
    //       this.query.projectId = val;
    //       this.initData();
    //       this.onLoad(this.page, this.query);
    //     }
    //   },
      $route() {
        console.log("route");
      },
    },
    created() {
        // this.getNowDate();
      },
    mounted() {
      this.getCityList();
    },
    methods: {
      async getCityList() {
        await this.getCityData();
        // console.log('this.query==>',this.query);
        this.onLoad(this.page, this.query);
      },
      //获取所属地数据
      getCityData() {
        return new Promise((resolve) => {
          getProjectCity().then(res => {
            let column = this.findObject(this.option.column, "cityKey");
            column.dicData = res.data.data;
            this.cityDataFirstKey = column.dicData && column.dicData[0].dictKey;
            this.query.cityKey = this.cityDataFirstKey;
            resolve();
            return;
          });
        });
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
          // console.log(this.$refs.crud)
          this.viewVisible = true;
          this.taskId = row.id;
        }
      },
      taskViewOpened() {
        this.$refs.taskView.getTaskView();
        this.$refs.taskView.getLogData();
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
        await this.getList(page, params);
        await this.loopListData(this.data);
      },
      getList(page, params = {}) {
        this.loading = true;
        return new Promise((resolve) => {
          getList(
            page.currentPage,
            page.pageSize,
            Object.assign(params, this.query)
          ).then((res) => {
            const data = res.data.data;
            this.page.total = data.total
            this.data = data.records;
            this.loading = false;
            resolve();
            return;
          });
        });
      },
      // 格式化数据
      loopListData(data) {
        data.forEach((item) => {
          if (item.preTaskId === 0) {
            item.preTaskId = "";
          }
          if (item.ownerId === 0) {
            item.ownerId = "";
          }
        });
      },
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
  </style>
  