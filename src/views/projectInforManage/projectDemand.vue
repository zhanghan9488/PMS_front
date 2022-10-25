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
  </basic-container>
</template>

<script>
import { getList, getDetail, add, update, remove } from "@/api/projectDemand/projectDemand";
import option from "@/const/projectDemand/projectDemand";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      data: [

      ],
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
    projectId(val) {
      this.query.projectId = val
      this.onLoad(this.page, this.query)
    }
  },
  methods: {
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
      projectId: this.projectId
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
