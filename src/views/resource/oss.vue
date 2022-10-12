<template>
  <basic-container>
    <avue-crud :option="option" :table-loading="loading" :data="data" :page.sync="page" :permission="permissionList"
      v-model="form" ref="crud" @row-update="rowUpdate" @row-save="rowSave" @row-del="rowDel" :before-open="beforeOpen"
      @search-change="searchChange" @search-reset="searchReset" @selection-change="selectionChange"
      @current-change="currentChange" @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad">
      <!-- <template slot="menuLeft">
        <el-button type="danger" size="small" icon="el-icon-delete" plain v-if="permission.oss_delete"
          @click="handleDelete">删 除
        </el-button>
      </template> -->
      <!-- 项目立项 ---- start-->
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleInitItem">立项
        </el-button>
        <el-dialog title="新增项目立项" :visible.sync="dialogFormInitItem" append-to-body="true" width="50%">
          <div class="dialog-div">
            <!-- <avue-form :option="InitItemOption" :model="formInitItem" @submit="submitInitItem" @cancel="cancelInitItem" @reset-change="handleResetInitItem"></avue-form> -->

            <el-form size="small" :model="formInitItem" label-position="top">
              <el-row :gutter="30">
                <el-col :span="8">
                  <el-form-item label="项目名称" prop="projectName">
                    <el-input v-model="formInitItem.projectName" :disabled="disabledInitItem" :clearable="clearable" placeholder="项目名称"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="项目负责人" prop="projectLeader">
                    <el-input v-model="formInitItem.projectLeader" :disabled="disabledInitItem" :clearable="clearable" placeholder="项目负责人"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="承办单位" prop="undertaker">
                    <el-input v-model="formInitItem.undertaker" :clearable="clearable" placeholder="请输入"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item  label="立项日期" prop="initDate">
                    <el-date-picker v-model="formInitItem.initDate" type="date" placeholder="选择日期">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item  label="可研报告" prop="report">
                    <el-upload class="upload-demo" action="https://jsonplaceholder.typicode.com/posts/"
                               :on-preview="handlePreview" :on-remove="handleRemove" :before-remove="beforeRemove" multiple :limit="3"
                               :on-exceed="handleExceed" :file-list="fileList">
                      <el-button size="small" type="primary">选择文件</el-button>
                      <div slot="tip" class="el-upload__tip">支持格式：.rar .zip .doc .docx .pdf ，单个文件不能超过20MB</div>
                    </el-upload>
                  </el-form-item>
                </el-col>
               
                  <template>
  <el-table
    :data="tableData"
    border
    style="width: 100%">
    <el-table-column
      prop="date"
      label="日期"
      width="180">
    </el-table-column>
    <el-table-column
      prop="name"
      label="姓名"
      width="180">
    </el-table-column>
    <el-table-column
      prop="address"
      label="地址">
    </el-table-column>
  </el-table>
</template>

                <el-col :span="24">
                  <el-form-item  label="项目背景" prop="projectBackground">
                    <el-input type="textarea" v-model="formInitItem.projectBackground" :autosize="{ minRows: 3, maxRows: 4}" placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item  label="研发内容" prop="rdContent">
                    <el-input type="textarea" v-model="formInitItem.rdContent" :autosize="{ minRows: 3, maxRows: 4}" placeholder="项目简介或概览、项目背景、为什么要启动项目必要为什么">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item  label="项目目标" prop="projectObjectives">
                    <el-input type="textarea" v-model="formInitItem.projectObjectives" :autosize="{ minRows: 3, maxRows: 4}" placeholder="实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item  label="项目成果" prop="projectAchievement">
                    <el-input type="textarea" v-model="formInitItem.projectAchievement" :autosize="{ minRows: 3, maxRows: 4}" placeholder="请输入">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item  label="效益分析" prop="benefitAnalysis">
                    <el-input type="textarea" v-model="formInitItem.benefitAnalysis" :autosize="{ minRows: 3, maxRows: 4}" placeholder="[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]">
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>

            </el-form>
            <div slot="footer" class="dialog-footer" style="float: right;">
              <el-button size="small" @click="dialogFormInitItem = false">取 消</el-button>
              <el-button size="small" type="primary" @click="dialogFormInitItem = false">确 定</el-button>
            </div>
          </div>
        </el-dialog>
      </template>
      <!-- 项目立项 ---- end-->
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleMilepost">里程碑计划
        </el-button>
        <el-dialog title="新增里程碑计划" :visible.sync="MilepostBox" append-to-body="true" width="70%">

        </el-dialog>
      </template>


      <template slot-scope="scope" slot="menu">
        <el-button type="text" icon="el-icon-video-play" size="small" @click="handleDebug(scope.row)">调试
        </el-button>
        <el-button type="text" icon="el-icon-circle-check" size="small" v-if="permission.oss_enable"
          @click.stop="handleEnable(scope.row)">启用
        </el-button>
      </template>
      <template slot-scope="{row}" slot="status">
        <el-tag>{{row.statusName}}</el-tag>
      </template>
      <template slot-scope="{row}" slot="category">
        <el-tag>{{row.categoryName}}</el-tag>
      </template>
    </avue-crud>
    <el-dialog title="对象存储上传调试" append-to-body :visible.sync="box" width="550px">
      <avue-form ref="form" :option="debugOption" v-model="debugForm" @submit="handleSubmit" />
    </el-dialog>

  </basic-container>
</template>

<script>
// import { getList, getDetail, add, update, remove, enable } from "@/api/resource/oss";
import { mapGetters } from "vuex";
import func from "@/util/func";

export default {
  data() {
    return {
      value1:"",
      textarea2:"",
      formLabelWidth: '120px',
      InitiationBox: false,
      form1: {

        name: '',
        region: '',
        date1: '',
        date2: '',
        delivery: false,
        type: [],
        resource: '',
        desc: ''
      },
      form: {},
      query: {},
      loading: true,
      box: false,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      selectionList: [],
      option: {
        height: 'auto',
        calcHeight: 30,
        tip: false,
        searchShow: true,
        searchMenuSpan: 6,
        border: true,
        index: true,
        viewBtn: true,
        selection: true,
        menuWidth: 350,
        labelWidth: 100,
        dialogWidth: 880,
        dialogClickModal: false,
        column: [
          {
            label: "分类",
            type: "radio",
            value: 1,
            span: 24,
            width: 100,
            searchLabelWidth: 50,
            row: true,
            dicUrl: "/api/blade-system/dict/dictionary?code=oss",
            props: {
              label: "dictValue",
              value: "dictKey"
            },
            dataType: "number",
            slot: true,
            prop: "category",
            search: true,
            rules: [{
              required: true,
              message: "请选择分类",
              trigger: "blur"
            }]
          },
          {
            label: "资源编号",
            prop: "ossCode",
            span: 24,
            width: 120,
            search: true,
            rules: [{
              required: true,
              message: "请输入资源编号",
              trigger: "blur"
            }]
          },
          {
            label: "资源地址",
            prop: "endpoint",
            span: 24,
            rules: [{
              required: true,
              message: "请输入资源地址",
              trigger: "blur"
            }]
          },
          {
            label: "空间名",
            prop: "bucketName",
            span: 24,
            width: 120,
            rules: [{
              required: true,
              message: "请输入空间名",
              trigger: "blur"
            }]
          },
          {
            label: "accessKey",
            prop: "accessKey",
            span: 24,
            search: true,
            width: 200,
            overHidden: true,
            rules: [{
              required: true,
              message: "请输入accessKey",
              trigger: "blur"
            }]
          },
          {
            label: "secretKey",
            prop: "secretKey",
            span: 24,
            width: 200,
            overHidden: true,
            rules: [{
              required: true,
              message: "请输入secretKey",
              trigger: "blur"
            }]
          },
          {
            label: "appId",
            prop: "appId",
            span: 24,
            hide: true,
            display: false,
          },
          {
            label: "region",
            prop: "region",
            span: 24,
            hide: true,
            display: false,
          },
          {
            label: "是否启用",
            prop: "status",
            span: 24,
            width: 80,
            align: "center",
            slot: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
          },
          {
            label: "备注",
            prop: "remark",
            span: 24,
            hide: true,
          },
        ]
      },
      data: [],
      debugForm: {
        code: '',
      },
      debugOption: {
        submitText: "提交",
        column: [
          {
            label: "资源编号",
            prop: "code",
            disabled: true,
            span: 24,
          },
          {
            label: "上传背景",
            prop: "backgroundUrl",
            type: 'upload',
            listType: 'picture-img',
            dataType: 'string',
            action: '/api/blade-resource/oss/endpoint/put-file',
            propsHttp: {
              res: 'data',
              url: 'link',
            },
            span: 24,
          },
        ]
      },


      dialogFormInitItem: false,//项目立项弹框
      clearable: true,
      disabledInitItem: true,//项目立项中的禁用
      formInitItem:{},//项目立项的表单
      // InitItemOption: {
      //   labelPosition: 'top',
      //   gutter: "30",
      //   menuPosition: 'right',
      //   submitText: '确定',
      //   emptyText: '取消',
      //   column: [
      //     {
      //       label: "项目名称",
      //       prop: "projectName",
      //       span: 8,
      //       disabled: true,
      //     },
      //     {
      //       labelWidth: 100,
      //       label: "项目负责人",
      //       prop: "projectLeader",
      //       span: 8,
      //       disabled: true,
      //     },
      //     {
      //       label: "承办单位",
      //       prop: "undertaker",
      //       span: 8,
      //       rules: [{
      //         required: true,
      //         message: "请输入承办单位",
      //         trigger: "blur"
      //       }]
      //     },
      //     {
      //       label: "立项日期",
      //       prop: "initDate",
      //       type: "date",
      //       span: 8,
      //       valueFormat: "yyyy-MM-dd",
      //       rules: [{
      //         required: true,
      //         message: "选择日期",
      //         trigger: "blur"
      //       }]
      //     },
      //     {
      //       label: "可研报告",
      //       prop: "report",
      //       type: 'upload',
      //       span: 24,
      //       loadText: '附件上传中，请稍等',
      //       // listType: 'picture-card',
      //       tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
      //       propsHttp: {
      //         res: 'data',
      //         // home: url,
      //         url: 'fileUrl',
      //         name: "file"
      //       },
      //       action: '/api/common/fileRecord/uploadFile',
      //     },
      //     {
      //       label: '项目背景',
      //       prop: 'projectBackground',
      //       type: 'textarea',
      //       placeholder: '项目简介或概览、项目背景、为什么要启动项目必要性说明',
      //       span: 23,
      //       rules: [{
      //         required: true,
      //         message: "请输入项目背景",
      //         trigger: "blur"
      //       }]
      //     },
      //     {
      //       label: '研发内容',
      //       prop: 'rdContent',
      //       type: 'textarea',
      //       placeholder: '项目简介或概览、项目背景、为什么要启动项目必要为什么',
      //       span: 23,
      //       rules: [{
      //         required: true,
      //         message: "请输入研发内容",
      //         trigger: "blur"
      //       }]
      //     },
      //     {
      //       label: '项目目标',
      //       prop: 'projectObjectives',
      //       type: 'textarea',
      //       placeholder: '实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准',
      //       span: 23,
      //       rules: [{
      //         required: true,
      //         message: "请输入项目目标",
      //         trigger: "blur"
      //       }]
      //     },
      //     {
      //       label: '项目成果',
      //       prop: 'projectAchievement',
      //       type: 'textarea',
      //       placeholder: '请输入',
      //       span: 23,
      //       rules: [{
      //         required: true,
      //         message: "请输入项目成果",
      //         trigger: "blur"
      //       }]
      //     },
      //     {
      //       label: '效益分析',
      //       prop: 'benefitAnalysis',
      //       type: 'textarea',
      //       placeholder: '[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]',
      //       span: 23,
      //       rules: [{
      //         required: true,
      //         message: "请输入效益分析",
      //         trigger: "blur"
      //       }]
      //     },
      //   ]
      // },
    };
  },
  watch: {
    'form.category'() {
      const category = func.toInt(this.form.category);
      this.$refs.crud.option.column.filter(item => {
        if (item.prop === "appId") {
          item.display = category === 4;
        }
        if (item.prop === "region") {
          item.display = category === 4;
        }
      });
    },
    'debugForm.code'() {
      const column = this.findObject(this.debugOption.column, "backgroundUrl");
      column.action = `/api/blade-resource/oss/endpoint/put-file?code=${this.debugForm.code}`;
    }
  },
  computed: {
    ...mapGetters(["userInfo", "permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.oss_add),
        viewBtn: this.vaildData(this.permission.oss_view),
        delBtn: this.vaildData(this.permission.oss_delete),
        editBtn: this.vaildData(this.permission.oss_edit)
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
  methods: {
    //点击立项按钮
    handleInitItem() {
      this.dialogFormInitItem = true;
    },
    //立项弹出框点击确定按钮
    submitInitItem(form,done) {
      console.log('form==>',form);
      done();
    },
    //立项弹出框点击取消按钮
    cancelInitItem() {

    },
    handleResetInitItem() {

    },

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
    handleEnable(row) {
      this.$confirm("是否确定启用这条配置?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          return enable(row.id);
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
    handleDebug(row) {
      this.box = true;
      this.debugForm.code = row.ossCode;
      this.debugForm.backgroundUrl = '';
    },
    handleSubmit(form, done) {
      this.$message({
        type: "success",
        message: `获取到图片地址:[${form.backgroundUrl}]`
      });
      done();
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
      /*this.loading = true;
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });*/
    }
  }
};
</script>
<style>
.fujian {
  margin-left: 50px;
}

.fujian .keyan {
  margin-bottom: 6px;
}
.xmbj{
  margin-left: 50px;
}
  /*dialog弹出框样式*/
  .dialog-div {
    width: 100%;
    overflow: hidden;
    padding: 0 30px;
    box-sizing: border-box;
  }
</style>
