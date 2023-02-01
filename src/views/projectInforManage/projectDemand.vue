<template>
  <basic-container>
    <avue-crud :option="option" :cell-style="cellStyle" @cell-click="cellClick" :table-loading="loading" :data="data"
      :page.sync="page" :search.sync="query" :permission="permissionList" :before-open="beforeOpen" v-model="form" ref="crud"
      @row-update="rowUpdate" @row-save="rowSave" @row-del="rowDel" @search-change="searchChange"
      @search-reset="searchReset" @selection-change="selectionChange" @current-change="currentChange"
      @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad">
      <template slot="menuLeft">
        <el-button v-if="permission.projectDemand_delete" type="primary" size="small" icon="el-icon-delete" @click="handleDelete">删 除
        </el-button>
        <el-button v-if="permission.projectDemand_import" type="primary" size="small" icon="el-icon-upload2" @click="handleImport(row)">导入
        </el-button>
        <el-button v-if="permission.projectDemand_export" type="primary" size="small" icon="el-icon-download" @click="handleExport(row)">导出
        </el-button>
        <el-button type="primary" size="small" icon="el-icon-download" @click="handleTemplate(row)">下载模板
        </el-button>
      </template>
      <template slot-scope="{row,index}" slot="menu">
        <el-button v-if="permission.projectDemand_edit" type="primary" size="mini" icon="el-icon-edit" @click="$refs.crud.rowEdit(row, index)">编辑</el-button>
        <el-button v-if="permission.projectDemand_delete" type="danger" size="mini" icon="el-icon-delete" @click="$refs.crud.rowDel(row, index)">删除</el-button>
      </template>
    </avue-crud>
    <el-dialog title="项目需求信息导入" append-to-body :visible.sync="excelBox" width="555px">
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
import { getList, getDetail, add, update, remove } from "@/api/projectDemand/projectDemand";
import option from "@/const/projectDemand/projectDemand";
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
      data: [],
      form: {},
      query: {
        projectId: this.$store.getters.projectId
      },
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      selectionList: [],
      option: option,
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
            action: "/api/blade-projectDemand/projectDemand/importDemand"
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
        addBtn: this.vaildData(this.permission.projectDemand_add, false),
        viewBtn: this.vaildData(this.permission.projectDemand_view, false),
        delBtn: this.vaildData(this.permission.projectDemand_delete, false),
        editBtn: this.vaildData(this.permission.projectDemand_edit, false)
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
        column.action = `/api/blade-projectDemand/projectDemand/importDemand?isCovered=${this.excelForm.isCovered}`;
      }
    },

    projectId(val) {
      this.query.projectId = val
      this.onLoad(this.page, this.query)
    },
    '$route'() {
      console.log('route')
    }
  },
  methods: {
    // 行样式
    cellStyle({ columnIndex }) {
      if (columnIndex === 3) {
        return {
          color: '#409EFF',
          cursor: 'pointer'
        }
      }
    },
    // 列表 单元格点击需求名称，跳转页面
    cellClick(row, column) {
      if (column.property === 'demandName') {
        let path = '/projectProgressManage/projectAssignTaskList';//指定任务列表 路径
        let rowId = row.id;
        this.$router.push({ path: path, query: { rowId: rowId,type: 'demandId' } });
      }
    },
    //导出
    handleExport() {
      const demandName = func.toStr(this.query.demandName);
      const projectId = func.toStr(this.projectId);
      this.$confirm("是否导出项目需求数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        NProgress.start();
        exportBlob(`/api/blade-projectDemand/projectDemand/exportDemand?${this.website.tokenHeader}=${getToken()}&projectId=${projectId}&demandName=${demandName}`).then(res => {
          downloadXls(res.data, `需求数据表${dateNow()}.xlsx`);
          NProgress.done();
        })
      });
    },
    //点击下载模板
    handleTemplate() {
      exportBlob(`/api/blade-projectDemand/projectDemand/downTemplate?${this.website.tokenHeader}=${getToken()}`).then(res => {
        downloadXls(res.data, "需求数据模板.xlsx");
      })
    },
    //导入弹窗
    handleImport() {
      this.excelForm.excelFile = {}
      this.excelBox = true;
    },
    uploadBefore(file, done, loading, column) {
      
      const columnFile = this.findObject(this.excelOption.column, 'excelFile')
      columnFile.data.projectId = this.projectId // 更新导入projectId
      var newFile = new File([file], file.name, { projectId: this.projectId })
      done(newFile)
    },
    //导入之后的代码
    uploadAfter(res, done, loading, column) {
      
      window.console.log(column);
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
    }
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }

};
</script>

<style scoped>
  .el-upload-list__item-name{
    display: none;
  }
</style>
