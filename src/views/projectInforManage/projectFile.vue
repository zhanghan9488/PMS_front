<template>
  <basic-container>
    <avue-crud :option="option"
               :table-loading="loading"
               :data="data"
               :page.sync="page"
               :permission="permissionList"
               :before-open="beforeOpen"
               :upload-exceed="uploadExceedFile"
               :upload-after="uploadAfter"
               :upload-preview="uploadPreview"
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
               @on-load="onLoad">
      <!-- <template slot="menuLeft">
        <el-button type="danger"
                   size="small"
                   icon="el-icon-delete"
                   plain
                   v-if="permission.projectFile_delete"
                   @click="handleDelete">删 除
        </el-button>
      </template> -->
      <template slot="menu" slot-scope="{ row, size, type, index }">
        <el-button :size="size" icon="el-icon-download" type="text" @click="rowDownLoad(row)">下载</el-button>
        <el-button v-if="permission.projectFile_delete" :size="size" icon="el-icon-delete" type="text" @click="rowDel(row, index)">删除</el-button>
     </template>
     <!-- <el-col :span="24">
                <el-form-item label="附件信息：">
                  <template v-for="item in enclosureFileList">
                    <p @click="downloadFile(item.link,item.FileName)">{{ item.FileName}}</p>
                  </template>
                </el-form-item>
              </el-col> -->
    </avue-crud>
  </basic-container>
</template>

<script>
  import {getList, getDetail, add, update, remove} from "../../api/projectinitiation/projectFile";
  import option from "../../const/projectinitiation/projectFile";
  import { downloadFileBlob } from "../../util/util"
  import {mapGetters} from "vuex";

  export default {
    name:"projectFile",
    data() {
      return {
        fileType:[],
        form: {},
        query: {
      projectId: this.$store.getters.projectId,
      uploadFile: {}
    },
        loading: true,
        page: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        selectionList: [],
        option: option,
        data: []
      };
    },
    computed: {
      ...mapGetters(["permission","projectId"]),
      permissionList() {
        return {
          addBtn: this.vaildData(this.permission.projectFile_add, false),
          viewBtn: this.vaildData(this.permission.projectFile_view, false),
          delBtn: this.vaildData(this.permission.projectFile_delete, false),
          editBtn: this.vaildData(this.permission.projectFile_edit, false)
        };
      },
      ids() {
      let ids = [];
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
      this.query.projectId = val
      this.onLoad(this.page, this.query)
    }
  },
  '$route'() {
    console.log('route')
  }
},
    methods: {
      //下载
      rowDownLoad(row) {
          downloadFileBlob(row.attachUrl, row.fileName)
        },

  //     uploadPreview(file,column,done) {
  //     this.downloadFile(file.url, file.name)
  //   },
  //     downloadFile(link, originalName) { // link是文件的下载链接
  //   const xhr = new XMLHttpRequest()
  //   xhr.open('GET', link, true)
  //   xhr.responseType = 'blob'
  //   xhr.onload = function() {
  //     if (this.status === 200) {
  //       const blob = new Blob([this.response])
  //       const blobUrl = window.URL.createObjectURL(blob)
  //       const a = document.createElement('a')
  //       a.href = blobUrl
  //       a.download = originalName
  //       a.click()
  //       window.URL.revokeObjectURL(blobUrl)
  //     }
  //   }
  //   xhr.send()
  // },
      uploadExceedFile() {
        this.$message.error('超出上传限制文件数量')
      },
      // 文件上传回调
      uploadAfter (res, done, loading,column) {
        this.uploadFile = res
        done()
      },
      rowSave(row, done, loading) {
        row.projectId=this.projectId
        row.bladeFile = {
          fileType: row.fileType,
          ...this.uploadFile
        }
        add(row).then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!"
          });
          this.uploadFile = {}
          done();
        }, error => {
          loading();
          window.console.log(error);
          this.uploadFile = {}
        });
      },
      rowUpdate(row, index, done, loading) {
        row.projectId=this.projectId
        update(row).then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!"
          });
          done();
          this.uploadFile = {}
        }, error => {
          loading();
          console.log(error);
          this.uploadFile = {}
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
        this.query = { projectId: this.projectId};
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
      currentChange(currentPage){
        this.page.currentPage = currentPage;
      },
      sizeChange(pageSize){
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
    }
  };
</script>

<style>
</style>
