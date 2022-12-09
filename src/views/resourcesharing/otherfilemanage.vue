<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="data"
      :table-loading="loading"
      :page.sync="page"
      :search.sync="query"
      @search-change="searchChange"
      @search-reset="searchReset"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot-scope="{row}" slot="menuLeft">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleFileAdd()">新增文档</el-button>
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleVideoAdd()">新增视频</el-button>
      </template>
      <template slot-scope="{row}" slot="menu">
        <el-button type="text" size="mini" icon="el-icon-download" @click="rowDownLoad(row)">下载</el-button>
      </template>
    </avue-crud>
    <!--新增文档-->
    <el-dialog
      :title="title"
      v-dialogDrag
      :visible.sync="visible"
      class="avue-dialog"
      append-to-body
      width="40%">
      <el-row>
        <el-col>
          <avue-form
            ref="form"
            :option="optionForm"
            v-model="fileForm"
            :upload-after="uploadAfter"
            :upload-preview="uploadPreview"
            :upload-delete="uploadDelete"
          ></avue-form>
        </el-col>
      </el-row>
      <div class="avue-dialog__footer">
        <el-button size="mini" @click="visible=false">取 消</el-button>
        <el-button size="mini" type="primary" @click="submitFile">确 定</el-button>
      </div>
    </el-dialog>

  </basic-container>
</template>

<script>
  import { getOtherFileList } from "../../api/resourcesharing/resourcefile"
  import { downloadFileBlob } from "../../util/util"

  export default {
    name: "OtherFileManage",
    data() {
      return {
        msg: '其他资料管理',
        loading: false,
        page: {
          pageSize: 10,
          currentPage: 1
        },
        query: {

        },
        form: {},
        data: [],
        option: {
          height: 'calc(65vh - 20px)',
          tip: false,
          border: true,
          index: true,
          indexLabel: '序号',
          indexWidth: '80',
          defaultExpandAll: true,
          searchBtnText: '查询',
          searchBtnIcon: 'el-icon-search',
          emptyBtnText: '重置',
          emptyBtnIcon: 'el-icon-refresh-left',
          searchSize: 'mini',
          searchShow: true,
          searchMenuSpan: 4,
          addBtn: false,
          menu: true,
          menuWidth: 120,
          column: [
            {
              label: '资料名称',
              prop: 'projectName',
              overHidden: true,
              minWidth: 120,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入项目名称'
            },
            {
              label: '资料类型',
              prop: 'fileTypeName',
              minWidth: 150,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入文档类别'
            },
            {
              label: '附件信息',
              prop: 'fileName',
              overHidden: true,
              minWidth: 400,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入文档名称'
            },
            {
              label: '上传时间',
              prop: 'createTime',
              type: 'date',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              minWidth: 100,
            },
            {
              label: '上传人',
              prop: 'createUserName',
              minWidth: 100,
            },
          ]

        },
        title: '',
        visible: false,
        fileForm: {},
        fileArr: [], // 附件上传后暂存
        optionForm: {
          labelPosition: 'top',
          submitBtn: false,
          emptyBtn: false,
          column: [
            {
              label:'资料名称',
              prop:'projectName',
              type:'input',
              span: 13,
            },
            {
              label:'资料类别',
              prop:'fileType',
              type:'select',
              span: 13,
              dicUrl: '/api/blade-system/dict/dictionary?code=other_file_type',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number',
              rules: [{
                required: true,
                message: "请输入资料类别",
                trigger: "[blur,change]"
              }]
            },
            {
              label: '附件上传',
              prop: 'fileAttach',
              type: 'upload',
              loadText: '附件上传中，请稍等',
              span: 24,
              propsHttp: {
                url:'url',
                name:'originalName',
                res: 'data'
              },
              fileSize: 20000,
              accept: '.rar,.zip,.doc,.docx,.pdf,.xls,.xlsx',
              tip: '支持格式:.rar .zip .doc .docx .pdf .xls .xlsx单个文件不能超过20MB',
              action: '/api/blade-resource/oss/endpoint/put-file-attach'
            },
          ]
        }
      }
    },
    methods: {
      searchReset() {
        this.query = {}
        this.onLoad(this.page)
      },
      searchChange(params, done) {
        this.query = params
        this.page.currentPage = 1
        this.onLoad(this.page, params)
        done()
      },
      currentChange(currentPage) {
        this.page.currentPage = currentPage
      },
      sizeChange(pageSize) {
        this.page.pageSize = pageSize
      },
      refreshChange() {
        this.onLoad(this.page, this.query)
      },
      // 获取数据
      onLoad(page, params = {}) {
        this.loading = true
        getOtherFileList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data
          this.page.total = data.total
          this.data = data.records
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      },
      handleFileAdd() {
        this.visible = true
        this.title = '新增文档'

      },
      submitFile() {
        //如果存在验证不通过，msg为错误信息
        this.$refs.form.validate((valid, done,msg) => {
          if (valid) {
            console.log(this.fileForm, 'fileForm')
            done()
          } else {
            console.log('error submit!!');
            return false;
          }
        })
      },
      handleVideoAdd() {

      },
      rowDownLoad(row) {
        downloadFileBlob(row.attachUrl, row.fileName)
      },
      uploadAfter(res, done, loading,column) {
        this.fileArr.push(res)
        loading
      },
      uploadPreview() {

      },
      uploadDelete(file,column) {
        return new Promise((resolve, reject) => {
          this.$confirm("此操作将删除该文件, 是否继续?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              this.fileForm.fileVO.splice(Number(file.uid), 1)
              this.fileArr.splice(Number(file.uid), 1)
              resolve();	//resolve 使用resolve才会执行删除操作
            })
            .catch(() => {
              reject();
            });
        });
      }
    }
  }
</script>

<style scoped>

</style>
