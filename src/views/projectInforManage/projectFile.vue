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
  import { otherFileUpload } from "../../api/resourcesharing/resourcefile";

  export default {
    name:"projectFile",
    data() {
      return {
        fileType:[],
        form: {},
        query: {
          projectId: this.$store.getters.projectId,
        },
      uploadFile: {},
        loading: true,
        page: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        selectionList: [],
        option: {
          height:'auto',
          calcHeight: 30,
          tip: false,
          searchShow: true,
          searchMenuSpan: 6,
          border: true,
          index: true,
          viewBtn: false,
          editBtn:false,
          delBtn:false,
          selection: true,
          dialogClickModal: false,
          column: [
            {
              label:'主键ID',
              prop:'id',
              hide:true,
              addDisplay: false,
              editDisplay: false,
              viewDisplay: false,
            },
            {
              label:'文件ID',
              prop:'attachId',
              hide:true,
              addDisplay: false,
              editDisplay: false,
              viewDisplay: false,
            },
            {
              label:'文档类别',
              prop:'fileType',
              type: "select",
              order:1,
              searchLabel:'',
              searchLabelWidth:4,
              searchPlaceholder:'请选择文档类别',
              search:true,
              dicUrl:"/api/blade-system/dict/dictionary?code=file_type",
              props:{
                label: 'dictValue',
                value: 'dictKey'
              },
              rules: [{
                required: true,
                message: '文档类别不能为空',
                trigger: '[change, blur]'
              }]
            },
            {
              label: "上传附件",
              prop: "fileList",
              type: 'upload',
              limit: 1,
              fileSize: 20000,
              accept:'.rar,.zip,.doc,.docx,.pdf',
              loadText: '附件上传中，请稍等',
              // listType: 'picture-card',
              tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
              propsHttp: {
                res: 'data',
                url: 'link',
                name: 'originalName',
              },
              action: "/api/blade-resource/oss/endpoint/put-file-attach",
              hide:true,
              span: 24,
              row: true,
              rules: [{
                required: true,
                message: '附件不能为空',
                trigger: '[change, blur]'
              }],
              httpRequest: (config => {
                this.upload(config)
              }),

            },
            {
              label:'文档名称',
              prop:'fileName',
              order:2,
              search:true,
              searchLabel:'',
              searchLabelWidth:4,
              searchPlaceholder:'请选择文档名称',
              // type: input,
              addDisplay: false,

            },
            {
              label:'上传时间',
              prop:'createTime',
              // type: input,
              addDisplay: false,

            },
            {
              label:'上传人',
              prop:'createUserName',
              // type: input,
              addDisplay: false,

            },
          ]
        },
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
      upload(config) {
        const isRightSize = (config.file.size|| 0) / 1024 / 1024 < 20
        if (!isRightSize) {
          this.$message.error('文件大小超过 ' + 20 + 'MB')
          return
        }
        const loading = this.$loading({
          lock: true,
          text: '导入中，若数据量过大，则时间较长，在此期间请勿操作，请等待......',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        //上传文件的需要formdata类型;所以要转
        let FormDatas = new FormData()
        FormDatas.append('file',config.file);
        otherFileUpload(FormDatas).then(res=>{
          const data = res.data.data
          const item = [{
            label: data.originalName,
            value: data.link
          }]
          this.uploadFile = data
          this.form.fileList = item
          this.$message.success("上传成功");
          loading.close()
        }).catch((err) => {
          this.$message.error(err)
          loading.close()
        })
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
