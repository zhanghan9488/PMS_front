<template>
  <el-row>
    <el-col>
      <basic-container>
        <avue-crud :option="option"
                   :search.sync="search"
                   :table-loading="loading"
                   :data="data"
                   :page.sync="page"
                   :before-open="beforeOpen"
                   v-model="form"
                   ref="crud"
                   @row-update="rowUpdate"
                   @row-save="rowSave"
                   @row-del="rowDel"
                   @search-change="searchChange"
                   @search-reset="searchReset"
                   @selection-change="selectionChange"
                   @current-change="currentChange"
                   @size-change="sizeChange"
                   @refresh-change="refreshChange"
                   @on-load="onLoad"
                   @sort-change="sortChange"
        >
          <template slot-scope="scope" slot="menuLeft">
            <el-button type="primary"
                       icon="el-icon-plus"
                       size="small"
                       @click="rowAdd()">新增</el-button>
            <el-button type="primary"
                       icon="el-icon-plus"
                       size="small"
                       @click="rowAdd()">权限管理</el-button>
          </template>
        </avue-crud>
      </basic-container>
      <!--新增弹窗-->
      <el-dialog title="选择成员"
                 append-to-body
                 destroy-on-close
                 :visible.sync="personnelBox">

      </el-dialog>
    </el-col>
  </el-row>

</template>

<script>
  import { getList, getDetail, add, update, remove } from "../../api/projectInforManage/projectPersonnelManage"

  export default {
    name: "projectPersonnelManage",
    data() {
      return {
        msg: '项目人员管理',
        loading: true,
        search: {},
        data: [],
        page: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        option: {
          height: 'auto',
          calcHeight: 80,
          tip: false,
          searchShow: true,
          searchMenuSpan: 6,
          border: true,
          selection: true,
          dialogType: 'drawer',
          dialogClickModal: false,
          addBtn: false,
          defaultSort:{
            prop: 'tenantId',
            order: 'descending'
          },
          column: [
            {
              label: "部门",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              sortable:true,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "头像",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "姓名",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "角色权限",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "所属地",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "手机",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "本月完成工作项",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
            {
              label: "状态",
              prop: "tenantId",
              type: "tree",
              addDisplay: false,
              editDisplay: false,
              span: 24,
              rules: [{
                required: true,
                message: "请输入所属租户",
                trigger: "click"
              }]
            },
          ]
        },
        form: {},
        // 新增弹窗
        personnelBox: false
      }
    },
    computed: {

    },
    methods: {
      sortChange(val) {
        console.log(val)
      },
      // 新增
      rowAdd() {
        this.personnelBox = true
      },
      // 弹窗打开之前
      beforeOpen(done, type) {
        if (["edit", "view"].includes(type)) {
          getDetail(this.form.id).then(res => {
            this.form = res.data.data;
          });
        }
        done();
      },
      // 保存
      rowSave(row, done, loading) {
        add(row).then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!"
          });
          done();
        }, error => {
          window.console.log(error);
          loading();
        });
      },
      // 更新
      rowUpdate(row, index, done, loading) {
        update(row).then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!"
          });
          done();
        }, error => {
          window.console.log(error);
          loading();
        });
      },
      // 删除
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
      searchReset() {
        this.query = {};
        this.onLoad(this.page);
      },
      searchChange(params, done) {
        this.query = params;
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
        this.loading = false;
        getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data;
          this.page.total = data.total;
          this.data = data.records;
          this.loading = false;
          this.selectionClear();
        });
      }
    }

  }
</script>

<style scoped>

</style>
