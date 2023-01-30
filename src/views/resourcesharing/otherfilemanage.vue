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
      :cell-style="cellStyle"
      @cell-click="cellClick"
      @search-change="searchChange"
      @search-reset="searchReset"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @row-del="rowDel"
      @on-load="onLoad"
    >
      <template slot-scope="{row}" slot="menuLeft">
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleFileAdd()">新增文档</el-button>
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleVideoAdd()">新增视频</el-button>
      </template>
      <template slot-scope="{row}" slot="menu">
        <el-button type="text" size="mini" icon="el-icon-edit" @click="rowEdit(row)">编辑</el-button>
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
            :option="type == 1 ? optionForm : optionVideo"
            v-model="fileForm"
            :upload-preview="uploadPreviewFile"
            :upload-delete="uploadDeleteFile"
            :upload-exceed="uploadExceedFile"
          >
          </avue-form>
          <el-progress
            v-if="progress"
            :percentage="progressPercent"
            :status="importStatus"
          ></el-progress>
        </el-col>
      </el-row>
      <div class="avue-dialog__footer">
        <el-button size="mini" @click="visible=false">取 消</el-button>
        <el-button size="mini" type="primary" @click="submitFile">确 定</el-button>
      </div>
    </el-dialog>
    <!--在线播放-->
    <el-dialog
      v-dialogDrag
      :visible.sync="showVideo"
      append-to-body
      :fullscreen="true"
    >
        <show-video v-if="showVideo" ref="video" :src-url="videoSrc"/>
    </el-dialog>
  </basic-container>
</template>

<script>
  import { getOtherFileList, otherFileAdd, otherFileDel, otherFileUpload } from "../../api/resourcesharing/resourcefile"
  import { downloadFileBase64 } from "../../util/util"
  import ShowVideo from "../../components/showvideo"

  export default {
    name: "OtherFileManage",
    components: {ShowVideo},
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
          editBtn: false,
          menu: true,
          menuWidth: 300,
          column: [
            {
              label: '资料名称',
              prop: 'fileName',
              overHidden: true,
              minWidth: 120,
              span: 12,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入资料名称'
            },
            {
              label: '资料类型',
              prop: 'fileType',
              type:'select',
              span: 12,
              dicUrl: '/api/blade-system/dict/dictionary?code=other_file_type',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number',
              minWidth: 150,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入资料类型'
            },
            {
              label: '附件信息',
              prop: 'originalFileName',
              overHidden: true,
              minWidth: 400,
              span: 12,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入附件信息'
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
        type: 1, // 文档1 视频2
        title: '',
        visible: false,
        showVideo: false,
        videoSrc: '',
        fileForm: {},
        fileArr: {}, // 附件上传后暂存
        optionForm: {
          labelPosition: 'top',
          submitBtn: false,
          emptyBtn: false,
          column: [
            {
              label:'资料名称',
              prop:'fileName',
              type:'input',
              span: 13,
              rules: [{
                required: true,
                message: "请输入资料名称",
                trigger: "[blur,change]"
              }]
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
              prop: 'file',
              type: 'upload',
              loadText: '附件上传中，请稍等',
              span: 24,
              propsHttp: {
                url:'url',
                name:'originalName',
                res: 'data'
              },
              limit: 1,
              accept: '.rar,.zip,.doc,.docx,.pdf,.ppt,.xls,.xlsx',
              tip: '支持格式:.rar .zip .doc .docx .pdf .ppt .xls .xlsx',
              action: '/api/blade-resource/oss/endpoint/put-file-attach',
              httpRequest: (config => {
                config.type = 'file'
                this.uploadFile(config)
              }),
            },
          ]
        },
        optionVideo: {
          labelPosition: 'top',
          submitBtn: false,
          emptyBtn: false,
          column: [
            {
              label:'资料名称',
              prop:'fileName',
              type:'input',
              span: 13,
              rules: [{
                required: true,
                message: "请输入资料名称",
                trigger: "[blur,change]"
              }]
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
              label: '视频',
              prop: 'video',
              type: 'upload',
              fileType:'video',
              listType: 'picture-img',
              loadText: '附件上传中，请稍等',
              span: 24,
              propsHttp: {
                url:'url',
                name:'originalName',
                res: 'data'
              },
              limit: 1,
              accept: 'video/mp4',
              tip: '支持格式:.mp4',
              action: '/api/blade-resource/oss/endpoint/put-file-attach',
              httpRequest: (config => {
                config.type = 'video'
                this.uploadFile(config)
              }),
              // formslot:true,
            },
          ]
        },
        progress: false,
        progressPercent: 0,
        importStatus: "",
      }
    },
    methods: {
      uploadFile(config) {
        this.progress = true
        const loading = this.$loading({
          lock: true,
          text: '导入中，若数据量过大，则时间较长，在此期间请勿操作，请等待......',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        //上传文件的需要formdata类型;所以要转
        let FormDatas = new FormData()
        FormDatas.append('file',config.file);
        this.progressPercent = 0
        const uploadEvent = (progressEvent) => {
          this.progressPercent = Number(
            ((progressEvent.loaded / progressEvent.total) * 100).toFixed(2)
          );
        };
        otherFileUpload(FormDatas, uploadEvent).then(res=>{
          const data = res.data.data
          this.fileArr = data
          if(config.type == 'file') {
            const item = [{
                label: data.originalName,
                value: data.link
              }]
            this.fileForm.file = item
          } else if(config.type == 'video') {
            this.fileForm.video = data.link
            this.$set(this.fileForm, 'video', data.link)
            console.log(this.fileForm,'this.fileForm')
          }
          loading.close()
          this.$message.success("上传成功");
          this.importStatus = "success";
        }).catch(() => {
          loading.close()
          this.importStatus = "exception";
        })
      },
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
        this.type = 1
        this.visible = true
        this.title = '新增文档'
        this.fileArr = {}
        this.fileForm.file = {}
        this.fileForm.video = {}
        this.fileForm.fileVO = {}
        this.fileForm.fileName = ''
        this.fileForm.fileType = ''
        this.fileForm.id = ''
        this.fileForm.createUser = ''
        this.fileForm.createUserName = ''
        this.progressPercent = 0

      },
      handleVideoAdd() {
        this.type = 2
        this.visible = true
        this.title = '新增视频'
        this.fileArr = {}
        this.fileForm.video = {}
        this.fileForm.file = {}
        this.fileForm.fileVO = {}
        this.fileForm.fileName = ''
        this.fileForm.fileType = ''
        this.fileForm.id = ''
        this.fileForm.createUser = ''
        this.fileForm.createUserName = ''
        this.progressPercent = 0
      },
      submitFile() {
        //如果存在验证不通过，msg为错误信息
        this.$refs.form.validate((valid, done,msg) => {
          if (valid) {
            this.fileArr.fileType = this.fileForm.fileType
            this.fileArr.fileTypeName = this.fileForm.$fileType
            this.fileForm.fileVO =  this.fileArr
            otherFileAdd(this.fileForm).then(res => {
              this.onLoad(this.page)
              this.$message({
                type: 'success',
                message: '操作成功!'
              })
              this.visible = false
            }, error => {
              console.log(error)
            })
            done()
          } else {
            console.log('error submit!!');
            return false;
          }
        })
      },
      rowDel(row) {
        this.$confirm('确定将选择数据删除?', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            return otherFileDel(row.id)
          })
          .then(() => {
            this.onLoad(this.page)
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
          })
      },
      rowDownLoad(row) {
        downloadFileBase64(row.attachUrl, row.originalFileName)
      },
      uploadPreviewFile(file,column,done) {
        if (column.prop == 'video') {
          this.$confirm('是否查看视频').then(()=>{
            done()//默认执行打开方法
          });
        }
      },
      uploadDeleteFile(file,column) {
        return new Promise((resolve, reject) => {
          this.$confirm("此操作将删除该文件, 是否继续?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              if(column.prop == 'fileAttach') {
                this.fileForm.fileAttach = {}
              } else if (column.prop == 'video'){
                this.fileForm.video = {}
              }
              this.fileForm.fileVO = {}
              this.fileArr = {}
              resolve();	//resolve 使用resolve才会执行删除操作
            })
            .catch(() => {
              reject();
            });
        });
      },
      uploadExceedFile() {
        this.$message.error('超出上传限制文件数量')
      },
      // 行样式 备注
      cellStyle({ row, column }) {
        if (column.property === 'originalFileName') {
          // 匹配 视频
          if (row.originalFileName.indexOf('mp4') !== -1) {
            return {
              color: '#409EFF'
              // cursor: 'pointer'
            }
          }
        }
      },
      // 任务查看
      cellClick(row, column) {
        if (column.property === 'originalFileName') {
          // 匹配 视频
         if(row.originalFileName.indexOf('mp4') !== -1) {
           this.showVideo = true
           this.videoSrc = row.attachUrl
         }
        }
      },
      rowEdit(row) {
        this.visible = true
        this.fileForm = row
        if(row.originalFileName.indexOf('mp4') !== -1) {
          this.title = '编辑视频'
          this.type = 2
          this.fileForm.video = row.attachUrl
        } else  {
          this.title = '编辑文档'
          this.type = 1
          this.fileForm.file = row.originalFileName
        }
        this.fileArr = {
          attachId: row.attachId,
          link: row.attachUrl,
          originalName: row.originalName,
        }
      }
    }
  }
</script>

<style scoped>
</style>
