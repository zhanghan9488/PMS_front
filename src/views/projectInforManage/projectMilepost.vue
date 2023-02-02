<template>
  <basic-container>
    <avue-crud :option="option" :cell-style="cellStyle" @cell-click="cellClick" :table-loading="loading" :data="data"
      :page.sync="page" :search.sync="query" :permission="permissionList" :before-open="beforeOpen" v-model="form" ref="crud"
      @row-update="rowUpdate" @row-save="rowSave" @row-del="rowDel" @search-change="searchChange"
      @search-reset="searchReset" @selection-change="selectionChange" @current-change="currentChange"
      @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad">
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-upload2" @click="handleImport(row)">导入
        </el-button>
        <el-button type="primary" size="small" icon="el-icon-download" @click="handleExport(row)">导出
        </el-button>
        <el-button type="primary" size="small" icon="el-icon-download" @click="handleTemplate(row)">下载模板
        </el-button>
      </template>
      <template slot-scope="{row,index}" slot="menu">
        <el-button v-if="permission.projectMilepost_edit" type="primary" size="mini" icon="el-icon-edit" @click="$refs.crud.rowEdit(row, index)">编辑</el-button>
        <el-button v-if="permission.projectMilepost_delete" type="danger" size="mini" icon="el-icon-delete" @click="$refs.crud.rowDel(row, index)">删除</el-button>
      </template>
    </avue-crud>

    <el-dialog title="里程碑信息导入" append-to-body :visible.sync="excelBox" width="555px">
      <avue-form :option="excelOption" v-model="excelForm" :upload-before="uploadBefore" :upload-after="uploadAfter">
        <template slot="excelTemplate">
          <el-button type="primary" @click="handleTemplate">
            点击下载
          </el-button>
        </template>
      </avue-form>
    </el-dialog>
  </basic-container>
</template>

<script>
import { getList, getDetail, add, update, remove } from "@/api/projectMilepost/projectMilepost";
import option from "@/const/projectMilepost/projectMilepost";
import { mapGetters } from "vuex";
import func from "@/util/func";
import { exportBlob } from "@/api/common";
import { getToken } from '@/util/auth';
import { downloadXls } from "@/util/util";
import { dateNow } from "@/util/date";
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

export default {
  data() {
    return {
      excelBox: false,
      form: {},
      query: { projectId: this.$store.getters.projectId },
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      selectionList: [],
      option:{
        height: 'auto',
        calcHeight: 30,
        tip: false,
        searchShow: true,
        searchMenuSpan: 6,
        border: true,
        index: true,
        indexLabel: "序号",
        viewBtn: false,
        editBtn: false,
        delBtn: false,
        selection: true,
        dialogClickModal: false,
        searchLabelWidth: 90,

        column: [
          {
            label: "ID",
            prop: "id",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "项目id",
            prop: "projectId",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,

          },
          {
            labelWidth: 120,
            label: "里程碑名称",
            prop: "milepostName",
            type: "input",
            maxlength: 50,
            search: true,
            searchLabel:'',
            searchLabelWidth:5,
            searchPlaceholder:'里程碑名称',
            rules: [{
              required: true,
              message: '里程碑名称不能为空',
              trigger: 'blur'
            }],
          },
          {
            labelWidth: 120,
            label: "里程碑状态",
            prop: "milepostState",
            type: "select",
            slot: true,
            dicUrl: '/api/blade-system/dict/dictionary?code=milepost_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            rules: [{
              required: true,
              message: '里程碑状态不能为空',
              trigger: 'blur'
            }],
          },

          //   {
          //     labelWidth:100,
          //     label: "时间日期范围",
          //     type: 'datetimerange',
          //     prop:'datetimerange',
          //     span:24,
          //     // defaultTime:['12:00:00', '08:00:00'],
          //     format:'yyyy-MM-dd ',
          //     valueFormat:'yyyy-MM-dd ',
          //     startPlaceholder: '时间日期开始范围自定义',
          //     endPlaceholder: '时间日期结束范围自定义',
          // },
          {

            labelWidth: 120,
            label: "计划开始日期",
            prop: "planStart",
            type: "date",
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            rules: [{
              required: true,
              message: "请选择计划开始日期",
              trigger: "change"
            }],
            change: ({column,value}) =>{
              if (Date.parse(value) > Date.parse(this.form.planEnd)) {
                this.form.planEnd = ''
              }
            },
          },
          {
            labelWidth: 120,
            label: "计划结束日期",
            prop: "planEnd",
            type: "date",
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            pickerOptions: {
              disabledDate: this.disabledDate
            },
            rules: [{
              required: true,
              message: "请选择计划结束日期",
              trigger: "change"
            }],
          },
          {
            labelWidth: 120,
            label: "里程碑描述",
            prop: "milepostDesc",
            type: "textarea",
            span: 24,
            maxlength: 200,
            showWordLimit: true,
            overHidden: true,

          },
          {
            label: "租户ID",
            prop: "tenantId",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "创建人",
            prop: "createUser",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "创建部门",
            prop: "createDept",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "创建时间",
            prop: "createTime",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "修改人",
            prop: "updateUser",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "修改时间",
            prop: "updateTime",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "状态",
            prop: "status",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "是否已删除",
            prop: "isDeleted",
            type: "input",
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
        ]
      },
      data: [],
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
              projectId: this.$store.getters.projectId
            },
            accept: '.xls,.xlsx',
            tip: '请上传 .xls,.xlsx 标准格式文件',
            action: "/api/blade-projectMilepost/projectMilepost/importMilepost"
          },

          {
            label: '模板下载',
            prop: 'excelTemplate',
            formslot: true,
            span: 24,
          }
        ]
      },
      avatar: '',
    };
  },
  computed: {
    ...mapGetters(['projectId']),
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectMilepost_add, false),
        viewBtn: this.vaildData(this.permission.projectMilepost_view, false),
        delBtn: this.vaildData(this.permission.projectMilepost_delete, false),
        editBtn: this.vaildData(this.permission.projectMilepost_edit, false)
      };
    },
    ids() {
      let ids = [];
      this.selectionList.forEach(ele => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
    $route: function () {
      this.$store.dispatch('SetHide', true)
    },
  },
  watch: {
    'excelForm.isCovered'() {
      if (this.excelForm.isCovered !== '') {
        const column = this.findObject(this.excelOption.column, "excelFile");
        column.action = `/api/blade-projectMilepost/projectMilepost/importMilepost?isCovered=${this.excelForm.isCovered}`;
      }
    },
    projectId(val) {
      if (val) {
        this.query.projectId = val
        this.onLoad(this.page, this.query)
      }
    },
    '$route'() {
      console.log('route')
    }
  },
  methods: {
    // 行样式
    cellStyle({ columnIndex }) {
      if (columnIndex === 2) {
        return {
          color: '#409EFF',
          cursor: 'pointer'
        }
      }
    },
    // 列表 单元格点击需求名称，跳转页面
    cellClick(row, column) {
      if (column.property === 'milepostName') {
        let path = '/projectProgressManage/projectAssignTaskList';//指定任务列表 路径
        let rowId = row.id;
        this.$router.push({ path: path, query: { rowId: rowId,type: 'milepostId' } });

      }
    },
    // 导出
    handleExport() {
      const milepostName = func.toStr(this.query.milepostName);
      const projectId = func.toStr(this.projectId);
      this.$confirm("是否导出里程碑数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        NProgress.start();
        exportBlob(`/api/blade-projectMilepost/projectMilepost/exportMilepost?${this.website.tokenHeader}=${getToken()}&projectId=${projectId}&milepostName=${milepostName}`).then(res => {
          downloadXls(res.data, `里程碑数据表${dateNow()}.xlsx`);
          NProgress.done();
        })
      });
    },
    //下载模板
    handleTemplate() {
      exportBlob(`/api/blade-projectMilepost/projectMilepost/exportMilepostTemplate?${this.website.tokenHeader}=${getToken()}`).then(res => {
        downloadXls(res.data, "里程碑数据模板.xlsx");
      })
    },
    //导入弹窗
    handleImport() {
      this.excelBox = true;
    },
    //导入之前的代码
    uploadBefore(file, done, loading, column) {
      const columnFile = this.findObject(this.excelOption.column, 'excelFile')
      columnFile.data.projectId = this.projectId // 更新导入projectId
      var newFile = new File([file], file.name, { projectId: this.projectId })
      done(newFile)
    },
    // 导入之后的代码
    uploadAfter(res, done, loading, column) {
      window.console.log(column);
      this.excelForm = {}
      this.excelBox = false;
      this.refreshChange();
      done();
    },
    rowSave(row, done, loading) {
      row.projectId = this.projectId
      add(row).then(() => {
        this.onLoad(this.page);
        this.$message({
          type: "success",
          message: "操作成功!"
        });
        done();
      }, error => {
        loading();
        window.console.log(error);
      });
    },
    rowUpdate(row, index, done, loading) {
      update(row).then(() => {
        this.onLoad(this.page);
        this.$message({
          type: "success",
          message: "操作成功!"
        });
        done();
      }, error => {
        loading();
        console.log(error);
      });
    },
    rowDel(row) {
      this.$confirm("确定将选择数据删除?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          return remove(row.id);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!"
          });
        });
    },
    handleDelete() {
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择至少一条数据");
        return;
      }
      this.$confirm("确定将选择数据删除?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          return remove(this.ids);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!"
          });
          this.$refs.crud.toggleSelection();
        });
    },
    beforeOpen(done, type) {
      if (["edit", "view"].includes(type)) {
        getDetail(this.form.id).then(res => {
          this.form = res.data.data;
        });
      }
      done();
    },
    searchReset() {
      this.query = {
        projectId: this.projectId
      }
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      this.query = params;
      this.query.projectId = this.projectId
      this.page.currentPage = 1;
      this.onLoad(this.page, params);
      done();
    },
    selectionChange(list) {
      this.selectionList = list;
    },
    selectionClear() {
      this.selectionList = [];
      this.$refs.crud.toggleSelection();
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
    onLoad(page, params = {}) {
      if(!this.query.projectId) {
        this.loading = false;
        return
      }
      this.loading = true;
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });
    },
    // 结束时间限制
    disabledDate(time) {
      if (this.form.planStart) {
        return time.getTime() < Date.parse(this.form.planStart) - 8.64e7
      }
    }
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
};
</script>

<style>

</style>
