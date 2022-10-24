<template>
  <basic-container>
    <avue-crud :option="option" :table-loading="loading" :data="data" :page.sync="page" :permission="permissionList"
      :before-open="beforeOpen" v-model="form" ref="crud" @row-update="rowUpdate" @row-save="rowSave" @row-del="rowDel"
      @search-change="searchChange" @search-reset="searchReset" @selection-change="selectionChange"
      @current-change="currentChange" @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad"
      :upload-after="uploadAfterAdditem"
        :upload-delete="uploadDeleteAdditem" :upload-exceed="uploadExceedInAdditem">
      <!-- <avue-form ref="form" v-model="fileFormInitItem" :option="option1" :upload-after="uploadAfterInitItem"
        :upload-delete="uploadDeleteInitItem" :upload-exceed="uploadExceedInitItem">
        <template slot="menuForm">
          <el-button icon="el-icon-user" type="primary" @click="handleSubmit">确定</el-button>
          <el-button icon="el-icon-delete" @click="handleEmpty">取消</el-button>
        </template>
      </avue-form> -->


      <template slot="projectState" slot-scope="{row}">
        <el-select v-model="row.projectState" @change="changeProjectState(row)">
          <el-option label="未开始" :value="0"></el-option>
          <el-option label="进行中" :value="1"></el-option>
          <el-option label="进度延迟" :value="2"></el-option>
          <el-option label="延迟完成" :value="3"></el-option>
          <el-option label="完成" :value="4"></el-option>
        </el-select>
      </template>
      <template slot-scope="{row,index}" slot="menu">
        <el-button type="primary" size="mini" icon="el-icon-edit" @click="$refs.crud.rowEdit(row,index)">编辑</el-button>
        <el-button type="danger" size="mini" icon="el-icon-delete" @click="$refs.crud.rowDel(row,index)">删除</el-button>
      </template>

      <!-- <template slot="menuLeft">
        <el-button type="danger"
                   size="small"
                   icon="el-icon-delete"
                   plain
                   v-if="permission.projectInfo_delete"
                   @click="handleDelete">删 除
        </el-button>
      </template> -->

      <!-- 项目立项 ---- start-------->
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="handleInitItem">立项信息</el-button>
        <el-dialog title="项目立项" @close="closeInitItemDialog" class="avue-dialog avue-dialog--top" top="0"
          :visible.sync="dialogFormInitItem" append-to-body="true">
          <el-form size="small" ref="formInitItem" :model="formInitItem" label-position="top" :rules="rulesInitItem">
            <el-row :gutter="30">
              <el-col :span="8">
                <el-form-item label="项目名称" prop="projectName">
                  <el-input v-model="formInitItem.projectName" :disabled="disabledInitItem" placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目负责人" prop="leader">
                  <el-input v-model="formInitItem.leader" :disabled="disabledInitItem" placeholder=""></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="承办单位" prop="undertaker">
                  <el-input v-model="formInitItem.undertaker" :clearable="clearable" placeholder="请输入承办单位"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="立项日期" prop="initiationDate">
                  <el-date-picker v-model="formInitItem.initiationDate" type="date" format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd" placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <avue-form :option="fileOptionInitItemOption" v-model="fileFormInitItem"
                  :upload-after="uploadAfterInitItem" :upload-delete="uploadDeleteInitItem"
                  :upload-exceed="uploadExceedInitItem">
                </avue-form>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目背景" prop="background">
                  <el-input type="textarea" v-model="formInitItem.background" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="研发内容" prop="developContent">
                  <el-input type="textarea" v-model="formInitItem.developContent" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目目标" prop="target">
                  <el-input type="textarea" v-model="formInitItem.target" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目成果" prop="achievement">
                  <el-input type="textarea" v-model="formInitItem.achievement" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="请输入">
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="效益分析" prop="benefitAnalysis">
                  <el-input type="textarea" v-model="formInitItem.benefitAnalysis" :autosize="{ minRows: 3, maxRows: 4}"
                    placeholder="[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]">
                  </el-input>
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
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleMilepost">里程碑计划
        </el-button>
        <el-dialog title="新增里程碑计划" :visible.sync="dialogMilepost" append-to-body="true" width="60%">
          <avue-form :option="MilepostOption" :model="formMilepost">

            <template slot-scope="{disabled,size}" slot="list">
              <div>
                <el-tag>{{}}</el-tag>
                <avue-curd :option="ListOption" v-model="formMilepost.list" placeholder="这里是自定的表单"></avue-curd>
              </div>
            </template>

          </avue-form>


          <!-- <avue-crud ref="crud" :option="option6" :data="data" @row-update="addUpdate" @row-save="rowSave"  >
          <avue-form :option="MilepostOption" :model="formMilepost">
          </avue-form>
          </avue-crud> -->
          <!-- <el-form size="small" :model="formInitItem" label-position="top">
            <el-row :gutter="30">
              <el-col :span="8">
                <el-form-item label="项目名称" prop="projectName">
                  <el-input v-model="formInitItem.projectName" :disabled="disabledInitItem" :clearable="clearable"
                    placeholder="项目名称"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="项目负责人" prop="projectLeader">
                  <el-input v-model="formInitItem.projectLeader" :disabled="disabledInitItem" :clearable="clearable"
                    placeholder="项目负责人"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="20">
                <el-form-item label="项目内容" prop="projectIntroduce">
                  <el-input v-model="formInitItem.undertaker" :clearable="clearable" placeholder="请输入"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="开始日期" prop="initDate">
                  <el-date-picker v-model="formInitItem.initDate" type="date" placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="结束日期" prop="initDate">
                  <el-date-picker v-model="formInitItem.initDate" type="date" placeholder="选择日期">
                  </el-date-picker>
                </el-form-item>
              </el-col> -->
          <!-- <el-col :span="24">
                <el-form-item label="里程碑计划">


                  <el-table :data="tableData" border style=" width:95%">
                    <el-table-column prop="index" label="序号" width="60">
                    </el-table-column>
                    <el-table-column prop="taskName" label="名称" width="180">
                    </el-table-column>
                    <el-table-column prop="taskContent" label="描述" width="180">
                    </el-table-column>
                    <el-table-column prop="tasktate" type="select" label="状态">

                      <el-select v-model="value">
                        <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                      </el-select>

                    </el-table-column>
                    <el-table-column prop="planBeginTime" label="计划开始日期">
                    </el-table-column>
                    <el-table-column prop="planEndTime" label="计划结束日期">
                    </el-table-column>
                  </el-table>

                </el-form-item>
              </el-col> -->
          <!-- </el-row> -->
          <!-- </el-form> -->


        </el-dialog>
      </template>
      <!-- ===================================================================================================================================================== -->
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleStartover">启动
        </el-button>
        <el-dialog title="新增启动 " :visible.sync="dialogFormStartover" append-to-body="true" width="60%">
          <div class="dialog-div">
            <avue-form :option="StartoverOption" :model="formStartover"></avue-form>
          </div>
        </el-dialog>
      </template>
    </avue-crud>
  </basic-container>
</template>

<script>
import { getList, getDetail, add, update, remove, getInitInfoSelectById, saveProjectApproval } from "@/api/projectInfo/projectInfo";
import option from "@/const/projectInfo/projectInfo";
import { mapGetters } from "vuex";

export default {
  data() {
    return {

      ListOption: {
        column: [
          {
            labelWidth: 100,
            formslot: true,
            label: "里程碑名称",
            prop: "milepostName",
            type: "input",
            search: true,
          },

          {
            labelWidth: 100,
            formslot: true,
            label: "里程碑描述",
            prop: "milepostDesc",
            type: "input",

          },
          {
            labelWidth: 100,
            formslot: true,
            label: "里程碑状态",
            prop: "milepostState",
            type: "select",
            slot: true,
            dicData: [
              {
                label: "启动",
                value: 0
              }, {
                label: "未启动",
                value: 1
              }, {
                label: "延期",
                value: 2
              }, {
                label: "终止",
                value: 3
              },
            ]
          },
          {
            labelWidth: 100,
            formslot: true,
            label: "计划开始日期",
            prop: "planStart",
            type: "datetime",
            format: 'yyyy-MM-dd',
            valueFormat: "yyyy-MM-dd",
          },
          {
            labelWidth: 100,
            formslot: true,
            label: "计划结束日期",
            prop: "planEnd",
            type: "datetime",
            format: 'yyyy-MM-dd',
            valueFormat: "yyyy-MM-dd",
          },
        ]
      },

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

      // option1: {
      //   labelPosition: 'top',
      //   column: [
      //     {
      //       label: "ID",
      //       prop: "id",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "项目编号",
      //       prop: "projectNo",
      //       type: "input",
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "项目名称",
      //       prop: "projectName",
      //       type: "input",
      //       search: true,
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "项目简称",
      //       prop: "projectShortName",
      //       type: "input",
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "项目状态",
      //       prop: "projectState",
      //       type: "select",

      //       solt: true,
      //       dicData: [{
      //         label: '未开始',
      //         value: 0
      //       }, {
      //         label: '进行中',
      //         value: 1
      //       }, {
      //         label: '进度延迟',
      //         value: 2
      //       }, {
      //         label: '延迟完成',
      //         value: 3
      //       }, {
      //         label: '完成',
      //         value: 4
      //       }]
      //     },


      //     {
      //       labelPosition: "top",
      //       label: "项目经理",
      //       prop: "projectManager",
      //       type: "input",
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "客户名称",
      //       prop: "customer",
      //       type: "input",

      //     },
      //     {
      //       labelPosition: "top",
      //       label: "计划开始日期",
      //       prop: "planStart",
      //       type: "date",
      //       format: 'yyyy-MM-dd HH:mm:ss',
      //       valueFormat: 'yyyy-MM-dd HH:mm:ss',
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "计划结束日期",
      //       prop: "planEnd",
      //       type: "date",
      //       format: 'yyyy-MM-dd HH:mm:ss',
      //       valueFormat: 'yyyy-MM-dd HH:mm:ss',
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "备注",
      //       prop: "remark",
      //       type: "input",
      //       hide: true,
      //       span: 16,
      //     },
      //     {
      //       labelPosition: "top",
      //       label: "项目介绍",
      //       prop: "projectIntroduce",
      //       type: "textarea",
      //       overHidden: true,
      //       span: 24,
      //     },

      //     // {
      //     //   label: '开发语言',
      //     //   prop: 'developLanguage',
      //     //   type: 'select',
      //     //   multiple:true,
      //     //   allowCreate:true,
      //     //   filterable:true,
      //     //   props:{
      //     //         value:"label"
      //     //       }
      //     // },

      //     {
      //       labelPosition: "top",
      //       label: '开发语言',
      //       prop: 'developLanguage',
      //       type: 'checkbox',
      //       span: 16,
      //       dicData: [{
      //         label: 'C/C++',
      //         // value:'0'
      //       }, {
      //         label: 'Java',
      //         // value:1
      //       }, {
      //         label: 'PHP',
      //         // value:2
      //       }, {
      //         label: 'Python',
      //         // value:3
      //       }, {
      //         label: 'Go',
      //         // value:4
      //       }, {
      //         label: 'Node.js',
      //         // value:5
      //       }],
      //       props: {
      //         value: "label"
      //       }
      //     },
      //     // {
      //     //   label:"其他",
      //     //   prop:'developLanguage',
      //     //   type:"input",
      //     //   span:8,
      //     //   hide:true,
      //     // },
      //     {
      //       label: "上传附件",
      //       prop: "report",
      //       type: 'upload',
      //       hide: true,
      //       span: 24,
      //       loadText: '附件上传中，请稍等',
      //       // listType: 'picture-card',
      //       tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
      //       propsHttp: {
      //         res: 'data',
      //         // home: url,
      //         url: 'link',
      //         name: "originalName"
      //       },
      //       action: "/api/blade-resource/oss/endpoint/put-file-attach",
      //     },
      //     {
      //       label: "租户ID",
      //       prop: "tenantId",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "创建人",
      //       prop: "createUser",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "创建部门",
      //       prop: "createDept",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "创建时间",
      //       prop: "createTime",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "修改人",
      //       prop: "updateUser",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "修改时间",
      //       prop: "updateTime",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "状态",
      //       prop: "status",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //     {
      //       label: "是否已删除",
      //       prop: "isDeleted",
      //       type: "input",
      //       hide: true,
      //       addDisplay: false,
      //       editDisplay: false,
      //       viewDisplay: false,
      //     },
      //   ]
      // },

      dialogFormStartover: false,
      formStartover: {},
      StartoverOption: {
        column: [
          {
            label: "项目名称",
            prop: "projectName",
            type: "input",
            span: 7,
            disabled: true,
          }, {
            label: "项目负责人",
            prop: "projectperson",
            type: "input",
            span: 7,
            disabled: true,
          }, {
            label: "项目内容",
            prop: "projectcontent",
            type: "input",
            span: 21,
            disabled: true,
          }, {
            label: "开始日期",
            prop: "StartTime",
            type: "date",
            span: 7,
            valueFormat: "yyyy-MM-dd",

          }, {
            label: "结束日期",
            prop: "Endtime",
            type: "date",
            valueFormat: "yyyy-MM-dd",
            span: 7,
          }, {
            label: "启动时间",
            prop: "actualBeginTime",
            type: "date",
            valueFormat: "yyyy-MM-dd",
            span: 21,
          },
        ]
      },



      dialogMilepost: false,//里程碑弹窗
      formMilepost: { list: "" },
      MilepostOption: {
        column: [
          {
            label: "项目名称",
            prop: "projectName",
            type: "input",
            span: 8,
            disabled: true,
          }, {
            label: "项目负责人",
            prop: "projectperson",
            type: "input",
            span: 8,
            disabled: true,
          }, {
            label: "项目内容",
            prop: "projectcontent",
            type: "input",
            span: 20,
            disabled: true,
          }, {
            label: "开始日期",
            prop: "StartTime",
            type: "date",
            span: 8,
            valueFormat: "yyyy-MM-dd",

          }, {
            label: "结束日期",
            prop: "Endtime",
            type: "date",
            valueFormat: "yyyy-MM-dd",
            span: 8,

          },
        ]
      },

      //项目立项部分代码---start---
      dialogFormInitItem: false,//项目立项弹框
      clearable: true,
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
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            span: 23,
            propsHttp: {
              res: 'data',
              url: 'link',
              name: 'originalName',
            },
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

    };
  },
  computed: {
    ...mapGetters(["permission"]),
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
  methods: {
      // 项目新增 弹出框 报告 上传后
      uploadAfterAdditem(res, done, loading, column) {
      // console.log('上传后res==>',res);
      this.reportAdditem = res;
      done();
    },
    // 项目立项 弹出框 报告 删除后
    uploadDeleteAdditem(file, column) {
      // console.log(file,column);
      //清空上传
      this.reportAdditem = null;
      this.form.report = [];
    },
    //项目立项 弹出框 报告 超出上传限制回调
    uploadExceedAdditem(limit, files, fileList, column) {
      // console.log(limit, files, fileList, column);
      this.$message.error('超出上传限制文件数量');
    },


    //项目状态调用的接口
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
        done();
      }, error => {
        loading();
        console.log(error);
      });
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
        this.formInitItem = resData;

        this.formInitItem.projectName = projectName;
        this.formInitItem.leader = projectManager;
        if (file) {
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
    // 项目立项 弹出框 报告 删除后
    uploadDeleteInitItem(file, column) {
      // console.log(file,column);
      //清空上传
      this.fileListInitItem = null;
      this.fileFormInitItem.fileList = [];
    },
    //项目立项 弹出框 报告 超出上传限制回调
    uploadExceedInitItem(limit, files, fileList, column) {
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
      this.clearSelectionList();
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

    handleStartover() {
      this.dialogFormStartover = true
    },
    //点击里程碑按钮
    handleMilepost() {
      this.dialogMilepost = true
    },


    rowSave(row, done, loading) {
      console.log(row.developLanguage);
      row.developLanguage = row.developLanguage.join(',')
      
      add(row).then(() => {
        this.form.report = [];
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
      console.log(row.developLanguage);
      debugger
      row.developLanguage = row.developLanguage.join(',')
      debugger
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
          this.form.developLanguage = this.form.developLanguage && this.form.developLanguage.split(',');
          console.log(this.form.developLanguage);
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
