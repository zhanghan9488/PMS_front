<template>
  <basic-container>
    <avue-crud :option="option" :table-loading="loading" :data="data" :page.sync="page" :permission="permissionList"
      :before-open="beforeOpen" v-model="form" ref="crud" @row-update="rowUpdate" @row-save="rowSave" @row-del="rowDel"
      @search-change="searchChange" @search-reset="searchReset" @selection-change="selectionChange"
      @current-change="currentChange" @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad">
      <avue-form ref="form" v-model="form" :option="option1">
        <template slot="menuForm">
          <el-button icon="el-icon-user" type="primary" @click="handleSubmit">确定</el-button>
          <el-button icon="el-icon-delete" @click="handleEmpty">取消</el-button>
        </template>
      </avue-form>


      <template slot="projectState" slot-scope="{row}">
        <el-select v-model="row.projectState">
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
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleInitItem">立项
        </el-button>
        <el-dialog title="新增项目立项" :visible.sync="dialogFormInitItem" append-to-body="true" width="60%">
          <div class="dialog-div">
            <avue-form :option="InitItemOption" :model="formInitItem" @submit="submitInitItem" @cancel="cancelInitItem"
              @reset-change="handleResetInitItem">
            </avue-form>
          </div>
        </el-dialog>
      </template>
      <!-- ====================================================================================================================================================== -->
      <template slot="menuLeft">
        <el-button type="primary" size="small" icon="el-icon-plus" @click="handleMilepost">里程碑计划
        </el-button>
        <el-dialog title="新增里程碑计划" :visible.sync="dialogMilepost" append-to-body="true" width="60%">
          <avue-form :option="MilepostOption" :model="formMilepost">

            <template slot-scope="{disabled,size}" slot="list">
              <div>
                <el-tag>{{}}</el-tag>
                <avue-curd  :option="ListOption" v-model="formMilepost.list"
                  placeholder="这里是自定的表单"></avue-curd>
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
import { getList, getDetail, add, update, remove } from "@/api/projectInfo/projectInfo";
import option from "@/const/projectInfo/projectInfo";
// import { mapGetters } from "vuex";

export default {
  data() {
    return {

      ListOption: {
        column: [
          {
            labelWidth: 100,
            formslot:true,
            label: "里程碑名称",
            prop: "milepostName",
            type: "input",
            search: true,
          },

          {
            labelWidth: 100,
            formslot:true,
            label: "里程碑描述",
            prop: "milepostDesc",
            type: "input",

          },
          {
            labelWidth: 100,
             formslot:true,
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
             formslot:true,
            label: "计划开始日期",
            prop: "planStart",
            type: "datetime",
            format: 'yyyy年MM月dd日 HH时mm分ss秒',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
          },
          {
            labelWidth: 100,
             formslot:true,
            label: "计划结束日期",
            prop: "planEnd",
            type: "datetime",
            format: 'yyyy年MM月dd日 HH时mm分ss秒',
            valueFormat: 'yyyy-MM-dd HH:mm:ss'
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

      option1: {
        labelPosition: 'top',
        column: [
          {
            label: "项目名称",
            prop: "projectName",
            type: "input",
          }, {
            label: "项目简称",
            prop: "projectShortName",
            type: "input",
          }, {
            label: "项目经理",
            prop: "projectManager",
            type: "input",
          }, {
            label: "项目状态",
            prop: "projectState",
            type: "input",
          }, {
            label: "客户名称",
            prop: "customer",
            type: "input",
          }, {
            label: "计划开始日期",
            prop: "planStart",
            type: "date",
          }, {
            label: "计划结束日期",
            prop: "planEnd",
            type: "input",
          }, {
            label: "备注",
            prop: "remark",
            type: "input",
          }, {
            label: "项目介绍",
            prop: "projectIntroduce",
            type: "input",
          },

        ]
      },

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
      formMilepost: {list:""},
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



      dialogFormInitItem: false,//项目立项弹框
      clearable: true,
      disabledInitItem: true,//项目立项中的禁用
      formInitItem: {},//项目立项的表单
      InitItemOption: {
        labelPosition: 'top',
        gutter: "30",
        menuPosition: 'right',
        submitText: '确定',
        emptyText: '取消',
        column: [
          {
            label: "项目名称",
            prop: "projectName",
            span: 8,
            disabled: true,
          },
          {
            labelWidth: 100,
            label: "项目负责人",
            prop: "projectLeader",
            span: 8,
            disabled: true,
          },
          {
            label: "承办单位",
            prop: "undertaker",
            span: 8,
            rules: [{
              required: true,
              message: "请输入承办单位",
              trigger: "blur"
            }]
          },
          {
            label: "立项日期",
            prop: "initDate",
            type: "date",
            span: 8,
            valueFormat: "yyyy-MM-dd",
            rules: [{
              required: true,
              message: "选择日期",
              trigger: "blur"
            }]
          },
          {
            label: "可研报告",
            prop: "report",
            type: 'upload',
            span: 24,
            loadText: '附件上传中，请稍等',
            // listType: 'picture-card',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            propsHttp: {
              res: 'data',
              // home: url,
              url: 'fileUrl',
              name: "file"
            },
            action: '/api/common/fileRecord/uploadFile',
          },
          {
            label: '项目背景',
            prop: 'projectBackground',
            type: 'textarea',
            placeholder: '项目简介或概览、项目背景、为什么要启动项目必要性说明',
            span: 23,
            rules: [{
              required: true,
              message: "请输入项目背景",
              trigger: "blur"
            }]
          },
          {
            label: '研发内容',
            prop: 'rdContent',
            type: 'textarea',
            placeholder: '项目简介或概览、项目背景、为什么要启动项目必要为什么',
            span: 23,
            rules: [{
              required: true,
              message: "请输入研发内容",
              trigger: "blur"
            }]
          },
          {
            label: '项目目标',
            prop: 'projectObjectives',
            type: 'textarea',
            placeholder: '实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准',
            span: 23,
            rules: [{
              required: true,
              message: "请输入项目目标",
              trigger: "blur"
            }]
          },
          {
            label: '项目成果',
            prop: 'projectAchievement',
            type: 'textarea',
            placeholder: '请输入',
            span: 23,
            rules: [{
              required: true,
              message: "请输入项目成果",
              trigger: "blur"
            }]
          },
          {
            label: '效益分析',
            prop: 'benefitAnalysis',
            type: 'textarea',
            placeholder: '[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]',
            span: 23,
            rules: [{
              required: true,
              message: "请输入效益分析",
              trigger: "blur"
            }]
          },
        ]
      },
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

    handleStartover() {
      this.dialogFormStartover = true
    },
    //点击里程碑按钮 
    handleMilepost() {
      this.dialogMilepost = true
    },
    //点击立项按钮
    handleInitItem() {
      this.dialogFormInitItem = true;
    },
    //立项弹出框点击确定按钮
    submitInitItem(form, done) {
      console.log('form==>', form);
      done();
    },
    //立项弹出框点击取消按钮
    cancelInitItem() {

    },
    handleResetInitItem() {

    },


    rowSave(row, done, loading) {
      row.developLanguage = row.developLanguage.join(',')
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
