<template>
  <basic-container>
    <avue-crud :option="option"
               :table-loading="loading"
               :data="data"
               :page.sync="page"
               :permission="permissionList"
               :before-open="beforeOpen"
               v-model="form"
               :cell-style="cellStyle"
               @cell-click="cellClick"
               ref="crud"
               :upload-after="uploadAfterProject"
               :upload-delete="uploadDeleteProject"
               :upload-error="uploadErrorProject"
               :upload-exceed="uploadExceedProject"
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
      <!-- 项目名称点击跳转-->
      <!--<template slot="projectName" slot-scope="{row}">
        <el-link type="primary" :underline="false" @click="goPath(row.id)">{{ row.projectName }}</el-link>
      </template>-->
      <!--  富文本编辑-->
      <template slot-scope="{type,disabled}" slot="projectIntroduceForm">
        <AvueUeditor v-model="form.projectIntroduce" />
      </template>
      <!-- 项目立项 ---- start-------->
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="handleInitItem">立项信息</el-button>
        <el-dialog title="项目立项" width="80%" @close="closeInitItemDialog" class="avue-dialog avue-dialog--top" top="0"
          :visible.sync="dialogFormInitItem" :append-to-body="true" :close-on-click-modal="false">
          <el-form size="small" ref="formInitItem" :model="formInitItem" label-position="top" :rules="rulesInitItem">
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item label="项目名称" prop="projectName">
                  <el-input v-model="formInitItem.projectName" :disabled="disabledInitItem" placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="项目负责人" prop="leader">
                  <el-input v-model="formInitItem.leader" :disabled="disabledInitItem" placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="承办单位" prop="undertaker">
                  <el-input v-model="formInitItem.undertaker" :clearable="clearableInitItem" placeholder="请输入承办单位"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="立项日期" prop="initiationDate">
                  <el-date-picker v-model="formInitItem.initiationDate"
                                  type="date"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd"
                                  placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <avue-form :option="fileOptionInitItemOption" v-model="fileFormInitItem"
                  :upload-after="uploadAfterInitItem" :upload-delete="uploadDeleteInitItem"
                           :upload-error="uploadErrorInitItem"
                           :upload-exceed="uploadExceedInitItem">
                </avue-form>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目背景" prop="background">
                  <!--<el-input type="textarea" v-model="formInitItem.background" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明">
                  </el-input>-->
                  <AvueUeditor v-model="formInitItem.background" placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="研发内容" prop="developContent">
                  <!--<el-input type="textarea" v-model="formInitItem.developContent" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明">
                  </el-input>-->
                  <AvueUeditor v-model="formInitItem.developContent" placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目目标" prop="target">
                  <!--<el-input type="textarea" v-model="formInitItem.target" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准">
                  </el-input>-->
                  <AvueUeditor v-model="formInitItem.target" placeholder="实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目成果" prop="achievement">
                  <!--<el-input type="textarea" v-model="formInitItem.achievement" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="请输入">
                  </el-input>-->
                  <AvueUeditor v-model="formInitItem.achievement" placeholder="请输入" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="效益分析" prop="benefitAnalysis">
                  <!--<el-input type="textarea" v-model="formInitItem.benefitAnalysis" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]">
                  </el-input>-->
                  <AvueUeditor v-model="formInitItem.benefitAnalysis" placeholder="[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div class="avue-dialog__footer">
            <el-button size="small" @click="dialogFormInitItem=false">取 消</el-button>
            <el-button size="small" @click="handleSubmitInitItem('formInitItem')" type="primary">确 定</el-button>
          </div>
        </el-dialog>

      </template>
      <!-- 项目立项 ---- end------------>
      <!-- ====================================================================================================================================================== -->
      <!-- 项目启动 ---- start-------->
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="handleLaunchItem">启动信息</el-button>
        <el-dialog title="项目启动" width="80%" @close="closeLaunchItemDialog" class="avue-dialog avue-dialog--top" top="0"
                   :visible.sync="dialogFormLaunchItem" :append-to-body="true" :close-on-click-modal="false">
          <el-form size="small" ref="formLaunchItem" :model="formLaunchItem" label-position="top" :rules="rulesLaunchItem">
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item label="项目名称" prop="projectName">
                  <el-input v-model="formLaunchItem.projectName" :disabled="disabledLaunchItem" placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="项目负责人" prop="leader">
                  <el-input v-model="formLaunchItem.leader" :disabled="disabledLaunchItem" placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="计划开始日期" prop="planStart">
                  <el-date-picker v-model="formLaunchItem.planStart"
                                  type="date"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd"
                                  :disabled="disabledLaunchItem"
                                  placeholder="">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="计划结束日期" prop="planEnd">
                  <el-date-picker v-model="formLaunchItem.planEnd"
                                  type="date"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd"
                                  :disabled="disabledLaunchItem"
                                  placeholder="">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="启动日期" prop="startupTime">
                  <el-date-picker v-model="formLaunchItem.startupTime"
                                  type="date"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd"
                                  placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目内容" prop="projectIntroduce">
                  <!--<el-input type="textarea" v-model="formLaunchItem.projectIntroduce" :disabled="disabledLaunchItem" :autosize="{ minRows: 3, maxRows: 4}"
                            placeholder="">
                  </el-input>-->
                  <AvueUeditor v-model="formLaunchItem.projectIntroduce" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="启动信息" prop="message">
                  <!--<el-input type="textarea" v-model="formLaunchItem.message" :autosize="{ minRows: 3, maxRows: 4}"
                            placeholder="请输入启动信息">
                  </el-input>-->
                  <AvueUeditor v-model="formLaunchItem.message" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="里程碑计划">
                  <el-table
                    border size="mini"
                    :header-cell-class-name="headerCellClassName"
                    :data="milepostList"
                    style="width: 100%">
                    <el-table-column type="index" align="center" label="序号" width="80" :index="indexMethod"></el-table-column>
                    <el-table-column prop="milepostName" align="center" label="名称" width=""></el-table-column>
                    <el-table-column prop="milepostDesc" align="center" label="描述" width=""></el-table-column>
                    <el-table-column prop="milepostState" align="center" label="状态" :formatter="formatterMilepostState" width="140"></el-table-column>
                    <el-table-column prop="planStart" align="center" label="计划开始日期" width="140"></el-table-column>
                    <el-table-column prop="planEnd"  align="center" label="计划结束日期" width="140"></el-table-column>
                  </el-table>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <avue-form :option="fileOptionLaunchItemOption" v-model="fileFormLaunchItem"
                           :upload-after="uploadAfterLaunchItem" :upload-delete="uploadDeleteLaunchItem"
                           :upload-error="uploadErrorLaunchItem"
                           :upload-exceed="uploadExceedLaunchItem">
                </avue-form>
              </el-col>
              <el-col :span="24">
                <el-form-item label="附件信息：">
                  <template v-for="item in enclosureFileList">
                    <p @click="downloadFile(item.link,item.originalName)">{{ item.originalName }}</p>
                  </template>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div class="avue-dialog__footer">
            <el-button size="small" @click="dialogFormLaunchItem=false">取 消</el-button>
            <el-button size="small" @click="handleSubmitLaunchItem('formLaunchItem')" type="primary">确 定</el-button>
          </div>
        </el-dialog>

      </template>
      <!-- 项目启动 ---- end------------>
      <!-- ===================================================================================================================================================== -->
      <!--  里程碑计划- ------>
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="goPathMilepost">里程碑计划</el-button>
      </template>
      <!--  需求计划- ------>
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="goPathNeedPlan">需求计划</el-button>
      </template>
      <!--  项目人员管理 ------>
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="goPathItemPerson">项目人员管理</el-button>
      </template>
      <!--  项目计划管理 ------>
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="goPathItemPlan">项目计划管理</el-button>
      </template>

    </avue-crud>
  </basic-container>
</template>

<script>
import { getList, getDetail, updatePlus,add, update, remove, getInitInfoSelectById, saveProjectApproval,startUp,getLaunchInfoSelectById, getMilepostList} from "@/api/projectInfo/projectInfo";
import option from "@/const/projectInfo/projectInfo";
import { mapGetters } from "vuex";
const milepostStateOption = [
  {label:"未开始",value:0},
  {label:"进行中",value:1},
  {label:"进度延迟",value:2},
  {label:"延迟完成",value:3},
  {label:"完成",value:4}];
export default {
  data() {
    return {
      form: {},
      query: {},
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      selectionList: [],
      option: option,
      data: [],
      milepostStateOption: milepostStateOption,//
      //项目立项部分代码---start---
      dialogFormInitItem: false,//项目立项弹框
      clearableInitItem: true,
      disabledInitItem: true,//项目立项中的禁用
      formInitItem: {
        id: '',
        projectName: null,
        leader: '',
        undertaker: null,
        initiationDate: '',
        background: '',
        developContent: '',
        target: '',
        achievement: '',
        benefitAnalysis: '',
      },//项目立项的表单
      initProjectId: '',//项目立项的项目id值
      fileListInitItem: null,
      fileOptionInitItemOption: {
        labelPosition: 'top',
        submitBtn: false,
        emptyBtn: false,
        labelWidth: 120,
        disabled: false,
        column: [
          {
            label: '可研报告',
            prop: 'fileList',
            type: 'upload',
            // drag: true,
            disabled: false,
            loadText: '上传中，请稍等',
            span: 23,
            propsHttp: {
              res: 'data',
              url: 'link',
              name: 'originalName',
            },
            limit: 1,
            fileSize: 20000,
            accept:'.rar,.zip,.doc,.docx,.pdf',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            action: "/api/blade-resource/oss/endpoint/put-file-attach",
          },
        ]
      },
      fileFormInitItem: {},
      rulesInitItem: {
        initiationDate: [
          { required: true, message: '请选择立项日期', trigger: 'change' },
        ],
      },
      //项目立项部分代码---end---

      //项目启动部分代码---start---
      dialogFormLaunchItem: false,//项目启动弹框
      clearableLaunchItem: true,
      disabledLaunchItem: true,//项目启动中的禁用
      formLaunchItem: {
        id: '',
        projectId: '',
        projectName: '',
        leader: '',
        planStart: '',
        planEnd: '',
        projectIntroduce: '',
        startupTime: '',
        message: '',
      },//项目启动的表单
      launchItemProjectId: '',//项目启动的项目id值
      fileListInstructions: null,//需求规格说明书 文件
      fileListSummary: null,//开工会议纪要 文件
      fileOptionLaunchItemOption: {
        labelPosition: 'top',
        submitBtn: false,
        emptyBtn: false,
        labelWidth: 120,
        disabled: false,
        column: [
          {
            label: '需求规格说明书',
            prop: 'fileListInstructions',
            type: 'upload',
            // drag: true,
            disabled: false,
            loadText: '上传中，请稍等',
            span: 24,
            propsHttp: {
              res: 'data',
              url: 'link',
              name: 'originalName',
            },
            limit: 1,
            fileSize: 20000,
            accept:'.rar,.zip,.doc,.docx,.pdf',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            action: "/api/blade-resource/oss/endpoint/put-file-attach",
          },
          {
            label: '开工会议纪要',
            prop: 'fileListSummary',
            type: 'upload',
            // drag: true,
            disabled: false,
            loadText: '上传中，请稍等',
            span: 24,
            propsHttp: {
              res: 'data',
              url: 'link',
              name: 'originalName',
            },
            limit: 1,
            fileSize: 20000,
            accept:'.rar,.zip,.doc,.docx,.pdf',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            action: "/api/blade-resource/oss/endpoint/put-file-attach",
          },
        ]
      },
      fileFormLaunchItem: {},
      rulesLaunchItem: {
        startupTime: [
          { required: true, message: '请选择启动日期', trigger: 'change' },
        ],
      },
      milepostList: [],//启动里面的里程碑列表数据
      enclosureFileList: [],//启动里的附件信息列表
      //项目启动部分代码---end---

      fileListProject: null,
      selectedProjectId:'',//选中的项目id
      selectedProjectName: '',////选中的项目名称
      headerCellClassName: 'headerCellClassName',//样式name
    };
  },
  computed: {
    ...mapGetters(["permission",'projectId','projectName']),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectInfo_add, false),
        viewBtn: this.vaildData(this.permission.projectInfo_view, false),
        delBtn: this.vaildData(this.permission.projectInfo_delete, false),
        editBtn: this.vaildData(this.permission.projectInfo_edit, false)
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
  mounted() {

  },
  methods: {
    indexMethod(index) {
      return index + 1;
    },
    //列表中直接修改项目状态调用的接口
    changeProjectState(row) {
      let obj = {
        id: row.id,
        projectState: row.projectState,
      }
      update(obj).then(() => {
        this.onLoad(this.page);
        this.$message({
          type: "success",
          message: "操作成功!"
        });
      }, error => {
        console.log(error);
      });
    },
    //  上传附件 上传后
    uploadAfterProject(res, done, loading, column) {
      // console.log('上传后res==>',res);
      this.fileListProject = res;
      done();
    },
    //上传失败
    uploadErrorProject(error, column) {
      this.$message.error(error);
      // console.log(error, column);
    },
    // 上传附件 删除后
    uploadDeleteProject(file, column) {
      // console.log(file,column);
      //清空上传
      this.fileListProject = null;
      this.form.fileList = [];
    },
    //上传附件 超出上传限制回调
    uploadExceedProject(limit, files, fileList, column) {
      // console.log(limit, files, fileList, column);
      this.$message.error('超出上传限制文件数量');
    },



    // 立项部分 ------start ---------------------
    //点击立项按钮
    handleInitItem() {
      let that = this;
      // console.log('this.selectionList==>',this.selectionList);
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择一条数据");
        return;
      }
      if (this.selectionList.length > 1) {
        this.$message.warning("只能选择一条数据");
        return false;
      }
      this.formInitItem = {};
      this.fileFormInitItem.fileList = [];
      this.fileListInitItem = null;
      //根据项目id获取当前所选择的项目的立项信息
      this.initProjectId = this.selectionList[0].id;
      let projectName = this.selectionList[0].projectName;
      let projectManager = this.selectionList[0].projectManager;
      // console.log('projectId==>',this.initProjectId);
      getInitInfoSelectById(this.initProjectId).then((res) => {
        this.dialogFormInitItem = true;
        let resData = res.data.data;
        //处理 报告
        let file = resData.bladeFile;
        let fileBoolean =  (Object.keys(file).length == 0) ? false:true;
        this.formInitItem = resData;

        this.formInitItem.projectName = projectName;
        this.formInitItem.leader = projectManager;
        if (file && fileBoolean) {
          this.fileFormInitItem.fileList = [{ label: file.originalName, value: file.link }];
          this.fileListInitItem = file;
        }
        // console.log('this.formInitItem==>',this.formInitItem);
        // console.log('this.fileListInitItem==>',this.fileListInitItem);
      }, error => {
        window.console.log(error);
      });

    },
    // 项目立项 弹出框 报告 上传后
    uploadAfterInitItem(res, done, loading, column) {
      // console.log('上传后res==>',res);
      this.fileListInitItem = res;
      done();
    },
    //上传失败
    uploadErrorInitItem(error, column) {
      this.$message.error(error);
      // console.log(error, column);
    },
    // 项目立项 弹出框 报告 删除后
    uploadDeleteInitItem(file, column) {
      // console.log(file,column);
      //清空上传
      this.fileListInitItem = null;
      this.fileFormInitItem.fileList = [];
    },
    //项目立项 弹出框 报告 超出上传限制回调
    uploadExceedInitItem() {
      // console.log(limit, files, fileList, column);
      this.$message.error('超出上传限制文件数量');
    },

    //立项弹出框点击确定按钮
    handleSubmitInitItem(formName) {
      let that = this;
      // console.log('file==>',this.fileListInitItem);
      let fileListCopy = {};
      fileListCopy = this.fileListInitItem && JSON.parse(JSON.stringify(this.fileListInitItem));
      // console.log('fileListCopy==>',fileListCopy);
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let formObj = {
            id: this.formInitItem.id,
            projectId: this.initProjectId,
            projectName: this.formInitItem.projectName,
            leader: this.formInitItem.leader,
            achievement: this.formInitItem.achievement,
            background: this.formInitItem.background,
            benefitAnalysis: this.formInitItem.benefitAnalysis,
            undertaker: this.formInitItem.undertaker,
            initiationDate: this.formInitItem.initiationDate,
            developContent: this.formInitItem.developContent,
            target: this.formInitItem.target,
            bladeFile: fileListCopy,
          }
          // console.log('保存时的参数=》',formObj);
          saveProjectApproval(formObj).then(() => {
            this.$message({
              type: "success",
              message: "操作成功!"
            });
            this.dialogFormInitItem = false;
            // this.$refs.crud.clearSelection();//清空用户选择
          }, error => {
            window.console.log(error);
          });
        } else {
          // console.log('error submit!!');
          return false;
        }
      });
    },
    //立项弹窗关闭
    closeInitItemDialog() {
      // this.clearSelectionList();
    },
    //清空表格多选
    clearSelectionList() {
      this.selectionList.forEach((item) => {
        this.$refs.crud.toggleRowSelection(item, false);//通过crud里ref的方法,将每一项设为false
      });
    },
    //立项弹出框 清空回调
    handleResetInitItem() {
      this.dialogFormInitItem = false;
    },
    // 立项部分 --------- end ---------------------
// ----------------------------------------------------------------------
    // 启动部分 ------start ---------------------
    //点击启动按钮
    handleLaunchItem() {
      // console.log('this.selectionList==>',this.selectionList);
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择一条数据");
        return;
      }
      if (this.selectionList.length > 1) {
        this.$message.warning("只能选择一条数据");
        return false;
      }
      this.formLaunchItem = {};
      this.fileFormLaunchItem.fileListInstructions = [];
      this.fileFormLaunchItem.fileListSummary = [];
      this.fileListInstructions = null;
      this.fileListSummary = null;
      this.enclosureFileList = [];
      //根据项目id获取当前所选择的项目的启动信息
      this.launchItemProjectId = this.selectionList[0].id;
      let projectName = this.selectionList[0].projectName;
      let projectManager = this.selectionList[0]['$projectManager'];
      let planStart = this.selectionList[0].planStart;
      let planEnd = this.selectionList[0].planEnd;
      let projectIntroduce = this.selectionList[0].projectIntroduce;
      // console.log('基本信息==>',this.launchItemProjectId,projectName,projectManager,planStart,planEnd);
      getLaunchInfoSelectById(this.launchItemProjectId).then((res) => {
        this.dialogFormLaunchItem = true;
        // console.log('res==>',res);
        let resData = res.data.data;
        if(resData) this.formLaunchItem = resData;
        // console.log('this.formLaunchItem==>',this.formLaunchItem);
        this.formLaunchItem.projectName = projectName;
        this.formLaunchItem.leader = projectManager;
        this.formLaunchItem.planStart = planStart;
        this.formLaunchItem.planEnd = planEnd;
        this.formLaunchItem.projectIntroduce = projectIntroduce;
        //处理 上传后的文件
        let fileArrayList = resData && resData.fileArrayList;
        fileArrayList && fileArrayList.map((item)=>{
          if(item.fileType == '2') {
            this.fileFormLaunchItem.fileListInstructions = [{ label: item.originalName, value: item.link }];
            this.fileListInstructions = item;
          }else if(item.fileType == '3') {
            this.fileFormLaunchItem.fileListSummary = [{ label: item.originalName, value: item.link }];
            this.fileListSummary = item;
          }else {
            this.enclosureFileList.push(item);
          }
        });
        console.log('剩余的附件信息列表this.enclosureFileList==》',this.enclosureFileList);
      }, error => {
        window.console.log(error);
      });
      //获取启动里面的里程碑的列表数据
      let obj = {
        projectId: this.launchItemProjectId
      }
      //获取里程碑计划列表
      getMilepostList('1','20',obj).then((res) => {
        const data = res.data.data;
        this.milepostList = data.records;
      }, error => {
        window.console.log(error);
      });

    },
    // 项目启动 弹出框 报告 上传后
    uploadAfterLaunchItem(res, done, loading, column) {
      // console.log('上传后res==>',res,column);
      if(column.prop == 'fileListInstructions') {
        this.fileListInstructions = res;
        this.fileListInstructions.fileType = '2';
      }else if(column.prop == 'fileListSummary'){
        this.fileListSummary = res;
        this.fileListSummary.fileType = '3';
      }else{}
      done();
    },
    //上传失败
    uploadErrorLaunchItem(error, column) {
      this.$message.error(error);
      // console.log(error, column);
    },
    // 项目启动 弹出框 报告 删除后
    uploadDeleteLaunchItem(file, column) {
      // console.log(file,column);
      //清空上传
      if(column.prop == 'fileListInstructions') {
        this.fileListInstructions = null;
        this.fileFormLaunchItem.fileListInstructions = [];
      }else if(column.prop == 'fileListSummary'){
        this.fileListSummary = null;
        this.fileFormLaunchItem.fileListSummary = [];
      }else{}

    },
    //项目启动 弹出框 报告 超出上传限制回调
    uploadExceedLaunchItem(limit, files, fileList, column) {
      // console.log(limit, files, fileList, column);
      this.$message.error('超出上传限制文件数量');
    },

    //启动弹出框点击确定按钮
    handleSubmitLaunchItem(formName) {
      let fileListInstructionsCopy = {};
      fileListInstructionsCopy = this.fileListInstructions && JSON.parse(JSON.stringify(this.fileListInstructions));
      let fileListSummaryCopy = {};
      fileListSummaryCopy = this.fileListSummary && JSON.parse(JSON.stringify(this.fileListSummary));
      let fileArrayList = [];
      if(fileListInstructionsCopy) fileArrayList.push(fileListInstructionsCopy);
      if(fileListSummaryCopy) fileArrayList.push(fileListSummaryCopy);
      // console.log('fileArrayList==>',fileArrayList);
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let formObj = {
            id: this.formLaunchItem.id,
            projectId: this.launchItemProjectId,
            message: this.formLaunchItem.message,
            startupTime: this.formLaunchItem.startupTime,
            fileArrayList: fileArrayList,
          }
          // console.log('保存时的参数=》',formObj);
          startUp(formObj).then(() => {
            this.$message({
              type: "success",
              message: "操作成功!"
            });
            this.dialogFormLaunchItem = false;
            // this.$refs.crud.clearSelection();//清空用户选择
          }, error => {
            window.console.log(error);
          });
        } else {
          // console.log('error submit!!');
          return false;
        }
      });
    },
    //启动弹窗关闭
    closeLaunchItemDialog() {
      // this.clearSelectionList();
    },
    //启动弹出框 清空回调
    handleResetLaunchItem() {
      this.dialogFormLaunchItem = false;
    },
    //状态
    formatterMilepostState(row) {
      return milepostStateOption.find(o=>row.milepostState==o.value).label;
    },
    //启动，附件信息，点击可下载
    downloadFile(link,originalName) {  //link是文件的下载链接
      // console.log('下载的文件地址和文件名==》',link,originalName);
      const xhr = new XMLHttpRequest();
      xhr.open('GET', link, true);
      xhr.responseType = 'blob';
      xhr.onload = function() {
        if (this.status === 200) {
          const blob = new Blob([this.response]);
          const blobUrl = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = originalName;
          a.click();
          window.URL.revokeObjectURL(blobUrl);
        }
      };
      xhr.send();
    },
    // 启动部分 --------- end ---------------------
  // ------------------------------------------------------------------------------------------

    rowSave(row, done, loading) {
      row.developLanguage = row.developLanguage && row.developLanguage.join(',');
      let fileListCopy = {};
      fileListCopy = this.fileListProject && JSON.parse(JSON.stringify(this.fileListProject));
      // console.log('fileListCopy==>',fileListCopy);
      row.bladeFile = fileListCopy;
      // delete row.fileList;
      // console.log('新增提交时候的row=>',row);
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
      row.developLanguage = row.developLanguage && row.developLanguage.join(',');
      let fileListCopy = {};
      fileListCopy = this.fileListProject && JSON.parse(JSON.stringify(this.fileListProject));
      // console.log('fileListCopy==>',fileListCopy);
      row.bladeFile = fileListCopy;
      // delete row.fileList;
      // console.log('修改提交时候的row=>',row);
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
        updatePlus(this.form.id).then(res => {
          let resData = res.data.data;
          this.form = res.data.data;
          //处理语言
          this.form.developLanguage = resData.developLanguage && resData.developLanguage.split(',');
          //处理 上传附件
          let file = resData.bladeFile;
          let fileBoolean =  (Object.keys(file).length == 0) ? false:true;
          if (file && fileBoolean) {
            this.form.fileList = [{ label: file.originalName, value: file.link }];
            this.fileListProject = file;
          }
          // console.log(this.form.fileList);
        });
      }
      done();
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
      // this.$refs.crud.toggleSelection();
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
    },

    //页面头部按钮点击跳转页面 公共部分
    getSelectedProjectId(path) {
      // console.log('this.selectionId==>',this.selectionList[0].id);
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择一条数据");
        return;
      }
      if (this.selectionList.length > 1) {
        this.$message.warning("只能选择一条数据");
        return false;
      }
      this.selectedProjectId = this.selectionList[0].id;
      this.selectedProjectName = this.selectionList[0].projectName;
      this.$store.dispatch("SetProjectName",this.selectedProjectName).then(() => {
        this.$store.dispatch('SetProjectId', this.selectedProjectId).then(()=>{
          this.$router.push({path: path});
        });
      });
      console.log('projectId，projectName==>',this.projectId,this.projectName);
    },
    //里程碑计划
    goPathMilepost() {
      this.getSelectedProjectId('/projectInforManage/projectMilepost');
    },
    //需求计划
    goPathNeedPlan() {
      this.getSelectedProjectId('/projectInforManage/projectDemand');
    },
    //项目人员管理
    goPathItemPerson() {
      this.getSelectedProjectId('/projectInforManage/projectPersonnelManage');
    },
    //项目计划管理--跳转任务维护页面
    goPathItemPlan() {
      this.getSelectedProjectId('/projectProgressManage/projectTaskMaintain');
    },

    // 行样式
    cellStyle({ columnIndex }) {
      if (columnIndex === 3) {
        return {
          color: '#409EFF',
          cursor: 'pointer'
        }
      }
    },
    // 列表 单元格点击 项目名称，跳转页面
    cellClick(row, column) {
      if (column.property === 'projectName') {
        let path = '/taskPanel/projectManager';//项目经理页面 路径
        let projectId = row.id;
        let projectName = row.projectName;
        this.$store.dispatch("SetProjectName",projectName).then(() => {
          this.$store.dispatch('SetProjectId', projectId).then(()=>{
            this.$router.push({path: path});
          });
        });
      }
    },
  }
};
</script>

<style scoped>
  .el-date-editor.el-input {
    width: 100% !important;
  }
</style>
<style>
  .headerCellClassName {
    background-color: #eeeeee!important;
  }
</style>
