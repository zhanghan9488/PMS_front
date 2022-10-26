<template>
  <basic-container>
    <avue-crud :option="option" :table-loading="loading" :data="data" :page.sync="page" :permission="permissionList"
      :before-open="beforeOpen" v-model="form" ref="crud" @row-update="rowUpdate" @row-save="rowSave" @row-del="rowDel"
      @search-change="searchChange" @search-reset="searchReset" @selection-change="selectionChange"
      @current-change="currentChange" @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad">

      <!-- <template slot="menuLeft">
        <el-button type="danger" size="small" icon="el-icon-delete" plain v-if="permission.projectDemand_delete"
          @click="handleDelete">删 除
        </el-button>
      </template> -->

      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-delete" @click="handleDelete">删 除
        </el-button>
        <el-button type="primary" size="small" icon="el-icon-upload2" @click="handleImport(row)">导入
        </el-button>
        <el-button type="primary" size="small" icon="el-icon-download" @click="handleExport(row)">导出
        </el-button>
        <el-button type="primary" size="small" icon="el-icon-download" @click="handleTemplate(row)">下载模板
        </el-button>
      </template>


      <!-- <template slot="status" slot-scope="{row}">
        <el-select v-model="row.status">
          <el-option label="进行中" :value="0"></el-option>
          <el-option label="已完成" :value="1"></el-option>
        </el-select>
      </template>
      <template slot="priorityLevel" slot-scope="{row}">
        <el-select v-model="row.priorityLevel">
          <el-option label="紧急" :value="3"></el-option>
          <el-option label="高" :value="2"></el-option>
          <el-option label="中" :value="1"></el-option>
          <el-option label="低" :value="0"></el-option>
        </el-select>
      </template> -->

      <template slot-scope="{row,index}" slot="menu">
        <el-button type="primary" size="mini" icon="el-icon-edit" @click="$refs.crud.rowEdit(row, index)">编辑</el-button>
        <el-button type="danger" size="mini" icon="el-icon-delete" @click="$refs.crud.rowDel(row, index)">删除</el-button>
      </template>
    </avue-crud>
    <el-dialog title="用户数据导入" append-to-body :visible.sync="excelBox" width="555px">
      <avue-form :option="excelOption" v-model="excelForm" :upload-before="uploadBefore" :upload-after="uploadAfter">
        <template slot="excelTemplate">
          <el-button type="primary" @click="handleTemplate">
            点击下载<i class="el-icon-download el-icon--right"></i>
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
    }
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
    }
  },
  methods: {
    //导出
    handleExport() {
<<<<<<< HEAD
      const projectId = func.toStr(this.projectId)
      const demandName = func.toStr(this.query.demandName);
      this.$confirm("是否导出用户数据?", "提示", {
=======
      const demandName = func.toStr(this.query.demandName);
      const projectId = func.toStr(this.projectId);
      this.$confirm("是否导出项目需求数据?", "提示", {
>>>>>>> b08baad196ae37df7632877ef5009e2d1d706dc8
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        NProgress.start();
        exportBlob(`/api/blade-projectDemand/projectDemand/exportDemand?${this.website.tokenHeader}=${getToken()}&projectId=${projectId}&demandName=${demandName}`).then(res => {
<<<<<<< HEAD
          downloadXls(res.data, `需求数据表${dateNow()}.xlsx`);
=======
          downloadXls(res.data, `项目需求数据表${dateNow()}.xlsx`);
>>>>>>> b08baad196ae37df7632877ef5009e2d1d706dc8
          NProgress.done();
        })
      });
    },
    //点击下载模板
    handleTemplate() {
      exportBlob(`/api/blade-projectDemand/projectDemand/downTemplate?${this.website.tokenHeader}=${getToken()}`).then(res => {
<<<<<<< HEAD
        downloadXls(res.data, "需求数据模板.xlsx");
=======
        downloadXls(res.data, "项目需求数据模板.xlsx");
>>>>>>> b08baad196ae37df7632877ef5009e2d1d706dc8
      })
    },
    //导入弹窗
    handleImport() {
      this.excelBox = true;
    },
    uploadBefore(file, done, loading, column) {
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
      this.loading = true;
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });
    }
  }
};
</script>

<style>

</style>
