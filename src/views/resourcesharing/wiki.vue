<template>
  <basic-container>
    <avue-crud :option="option" :table-loading="loading" :data="data" :search.sync="query" :page.sync="page"
      :permission="permissionList" :before-open="beforeOpen" v-model="form" ref="crud" @row-update="rowUpdate"
      @row-save="rowSave" @row-del="rowDel" @search-change="searchChange" @search-reset="searchReset"
      @selection-change="selectionChange" @current-change="currentChange" @size-change="sizeChange"
      @refresh-change="refreshChange" @on-load="onLoad">
      <template slot="menu" slot-scope="{ row, size, type, index }">
        <el-button :size="size" icon="el-icon-download" type="text" @click="rowDownLoad(row)">下载</el-button>
      </template>
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="handlUpload(row)">上传
        </el-button>
        <el-button type="primary" size="small" @click="handlwiki(row)">跳转到wiki
        </el-button>
      </template>
    </avue-crud>
    <el-dialog title="wiki数据导入" append-to-body :visible.sync="excelBox" width="555px">
      <avue-form
        :option="excelOption"
        v-model="excelForm"
        :upload-after="uploadAfter">
      </avue-form>
    </el-dialog>
  </basic-container>
</template>
<script>
import { getList, getUpload, UploadFile } from "../../api/resourcesharing/wiki";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      form: {},
      query: {
        // pageId: this.$store.getters.pageId,
        projectId: this.$store.getters.projectId,
      },
      excelBox: false,
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      selectionList: [],
      option: {
        height: "calc(70vh)",
        tip: false,
        border: true,
        index: true,
        indexLabel: "序号",
        indexWidth: "80",
        defaultExpandAll: true,
        searchBtnText: "查询",
        searchBtnIcon: "el-icon-search",
        emptyBtnText: "重置",
        emptyBtnIcon: "el-icon-refresh-left",
        searchSize: "mini",
        searchShow: true,
        searchMenuSpan: 6,
        align: "center",
        addBtn: false,
        editBtn: false,
        delBtn: false,
        column: [
          {
            label: "文档名称",
            prop: "title",
            type: "input",
          },
          {
            label: "文档类型",
            prop: "mediaType",
            type: "input",
          },
        ],
      },
      excelOption: {
        submitBtn: false,
        emptyBtn: false,
        column: [
          {
            label: "拖拽上传",
            prop: "File",
            type: "upload",
            span: 24,
            dragFile: true,
            propsHttp: {
              url: "url",
              name: "name",
              res: "data",
            },
            data: {
              projectId: this.$store.getters.projectId,
            },
            accept: '.rar,.zip,.doc,.docx,.pdf,.ppt,.xls,.xlsx',
            tip: "支持格式.jpg .png .rar .zip .doc .docx .pdf .ppt",
            action: "/api/wiki/attachment/upload",
            httpRequest: (config => {
              this.uploadFile(config)
            }),
          },
        ],
      },
      avatar: "",
      data: [],
    };
  },
  computed: {
    ...mapGetters(["permission", "projectId"]),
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
        this.query.projectId = val;
        this.onLoad(this.page, this.query);
      }
    },
    $route() {
      console.log("route");
    },
  },
  methods: {
    //跳转wiki
    handlwiki() {
      // console.log(this.$store.getters.pageId)
      window.open(
        "http://wiki.cmlinker.cn/pages/viewpage.action?pageId=" +
        this.$store.getters.pageId
      );
    },
    //下载
    rowDownLoad(row) {
      getUpload(row.id).then((res) => {
        console.log(res);
        try {
          //这里res是返回的blob对象
          let blob = new Blob([res.data], { type: res.data.type }); //application/vnd.openxmlformats-officedocument.spreadsheetml.sheet这里表示xlsx类型 // 下载类型大全 https://blog.csdn.net/yin_you_yu/article/details/116261304
          let downloadElement = document.createElement("a");
          let href = window.URL.createObjectURL(blob); //创建下载的链接
          downloadElement.href = href;
          let time = new Date().valueOf();
          downloadElement.download = row.title; //下载后文件名
          document.body.appendChild(downloadElement);
          downloadElement.click(); //点击下载
          document.body.removeChild(downloadElement); //下载完成移除元素
          window.URL.revokeObjectURL(href); //释放掉blob对象
        } catch (e) { }
      });
    },
    uploadFile(config) {
      const loading = this.$loading({
        lock: true,
        text: '导入中，若数据量过大，则时间较长，在此期间请勿操作，请等待......',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      //上传文件的需要formdata类型;所以要转
      let FormDatas = new FormData()
      FormDatas.append('file',config.file);
      FormDatas.append('projectId',this.projectId);
      UploadFile(FormDatas).then(res=>{
        this.excelBox = false;
        this.onLoad(this.page);
        loading.close()
        this.$message.success("上传成功");
      }).catch(() => {
        loading.close()
      })
    },
    uploadAfter(res, done, loading,column) {
      this.excelBox = false;
      this.onLoad(this.page);
      done()
    },
    handlUpload() {
      this.excelBox = true;
    },
    rowSave(row, done, loading) {
      add(row).then(
        () => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          done();
        },
        (error) => {
          loading();
          window.console.log(error);
        }
      );
    },
    rowUpdate(row, index, done, loading) {
      update(row).then(
        () => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          done();
        },
        (error) => {
          loading();
          console.log(error);
        }
      );
    },
    rowDel(row) {
      this.$confirm("确定将选择数据删除?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return remove(row.id);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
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
        type: "warning",
      })
        .then(() => {
          return remove(this.ids);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          this.$refs.crud.toggleSelection();
        });
    },
    beforeOpen(done, type) {
      if (["edit", "view"].includes(type)) {
        getDetail(this.form.id).then((res) => {
          this.form = res.data.data;
        });
      }
      done();
    },
    searchReset() {
      this.query = {
        projectId: this.projectId,
      };
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      this.query = params;
      this.page.currentPage = 1;
      this.query.projectId = this.projectId;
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
      //   console.log(this.query.pageId)
      //   if(this.query.pageId === undefined) {
      //   this.loading = false;
      //   return
      //  }
      this.loading = true;
      getList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
      });
    },
  },
};
</script>

<style>

</style>
