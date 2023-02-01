<template>
  <basic-container>
    <avue-crud
      v-if="hisCityData"
      ref="crud"
      :option="option"
      :table-loading="loading"
      :data="data"
      :page.sync="page"
      :permission="permissionList"
      :before-open="beforeOpen"
      v-model="form"
      :search.sync="query"
      :cell-style="cellStyle"
      :upload-after="uploadAfterProject"
      :upload-delete="uploadDeleteProject"
      :upload-error="uploadErrorProject"
      :upload-exceed="uploadExceedProject"
      :upload-preview="uploadPreview"
      @cell-click="cellClick"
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
      <template slot-scope="{}" slot="pageIdLabel">
        <span>wikiId&nbsp;</span>
        <el-tooltip class="item" effect="light" placement="right">
          <div slot="content">
            <el-image
              mode="widthFix"
              style="width: 100%; height: 100%"
              :src="imageWikiIdUrl">
            </el-image>
          </div>
          <i class="el-icon-question"/>
        </el-tooltip>
      </template>
      <!--  富文本编辑-->
      <template slot-scope="{type,disabled}" slot="projectIntroduceForm">
        <AvueUeditor v-model="form.projectIntroduce" v-bind="optionsAvueUeditor" />
      </template>
      <!-- 项目立项 ---- start-------->
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="handleInitItem">立项信息</el-button>
        <el-dialog
          :visible.sync="dialogFormInitItem"
          :append-to-body="true"
          :close-on-click-modal="false"
          title="项目立项"
          width="80%"
          class="avue-dialog avue-dialog--top"
          top="0">
          <el-form ref="formInitItem" :model="formInitItem" :rules="rulesInitItem" size="small" label-position="top">
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item label="项目名称" prop="projectName">
                  <el-input v-model="formInitItem.projectName" :disabled="disabledInitItem" maxlength="50" placeholder=""/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="项目负责人" prop="leader">
                  <el-input v-model="formInitItem.leader" :disabled="disabledInitItem" maxlength="50" placeholder=""/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="承办单位" prop="undertaker">
                  <el-input v-model="formInitItem.undertaker" :clearable="clearableInitItem" maxlength="50" placeholder="请输入承办单位"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="立项日期" prop="initiationDate">
                  <el-date-picker
                    v-model="formInitItem.initiationDate"
                    type="date"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    placeholder="选择日期"/>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <avue-form
                  :option="fileOptionInitItemOption"
                  v-model="fileFormInitItem"
                  :upload-after="uploadAfterInitItem"
                  :upload-delete="uploadDeleteInitItem"
                  :upload-error="uploadErrorInitItem"
                  :upload-exceed="uploadExceedInitItem"
                  :upload-preview="uploadPreview"
                />
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目背景" prop="background">
                  <AvueUeditor v-model="formInitItem.background" v-bind="optionsAvueUeditor" placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="研发内容" prop="developContent">
                  <AvueUeditor v-model="formInitItem.developContent" v-bind="optionsAvueUeditor" placeholder="项目简介或概览、项目背景、为什么要启动项目必要性说明" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目目标" prop="target">
                  <AvueUeditor v-model="formInitItem.target" v-bind="optionsAvueUeditor" placeholder="实施项目所要达到的期望结果，即项目所能交付的成果或服务，包括可测量的项目成功标准" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目成果" prop="achievement">
                  <AvueUeditor v-model="formInitItem.achievement" v-bind="optionsAvueUeditor" placeholder="请输入" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="效益分析" prop="benefitAnalysis">
                  <AvueUeditor v-model="formInitItem.benefitAnalysis" v-bind="optionsAvueUeditor" placeholder="[提示:产品开发前与投入使用后对公司其他部分的带动作用及质量、技术与管理等方面有哪些变化及显著效果]" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div class="avue-dialog__footer">
            <el-button size="small" @click="dialogFormInitItem=false">取 消</el-button>
            <el-button size="small" type="primary" @click="handleSubmitInitItem('formInitItem')">确 定</el-button>
          </div>
        </el-dialog>

      </template>
      <!-- 项目立项 ---- end------------>
      <!-- ====================================================================================================================================================== -->
      <!-- 项目启动 ---- start-------->
      <template slot="menuLeft">
        <el-button type="primary" size="small" @click="handleLaunchItem">启动信息</el-button>
        <el-dialog
          :visible.sync="dialogFormLaunchItem"
          :append-to-body="true"
          :close-on-click-modal="false"
          title="项目启动"
          width="80%"
          class="avue-dialog avue-dialog--top"
          top="0">
          <el-form ref="formLaunchItem" :model="formLaunchItem" :rules="rulesLaunchItem" size="small" label-position="top">
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item label="项目名称" prop="projectName">
                  <el-input v-model="formLaunchItem.projectName" :disabled="disabledLaunchItem" maxlength="50" placeholder=""/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="项目负责人" prop="leader">
                  <el-input v-model="formLaunchItem.leader" :disabled="disabledLaunchItem" maxlength="50" placeholder=""/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="计划开始日期" prop="planStart">
                  <el-date-picker
                    v-model="formLaunchItem.planStart"
                    :disabled="disabledLaunchItem"
                    type="date"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    placeholder=""/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="计划结束日期" prop="planEnd">
                  <el-date-picker
                    v-model="formLaunchItem.planEnd"
                    :disabled="disabledLaunchItem"
                    type="date"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    placeholder=""/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="启动日期" prop="startupTime">
                  <el-date-picker
                    v-model="formLaunchItem.startupTime"
                    type="date"
                    format="yyyy-MM-dd"
                    value-format="yyyy-MM-dd"
                    placeholder="选择日期"/>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目内容" prop="projectIntroduce">
                  <AvueUeditor v-model="formLaunchItem.projectIntroduce" v-bind="optionsAvueUeditor" :disabled="true" class="infoClass" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="启动信息" prop="message">
                  <AvueUeditor v-model="formLaunchItem.message" v-bind="optionsAvueUeditor" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="里程碑计划">
                  <el-table
                    :header-cell-class-name="headerCellClassName"
                    :data="milepostList"
                    border
                    size="mini"
                    style="width: 100%">
                    <el-table-column :index="indexMethod" type="index" align="center" label="序号" width="80"/>
                    <el-table-column prop="milepostName" align="center" label="名称" width=""/>
                    <el-table-column prop="milepostDesc" align="center" label="描述" width=""/>
                    <el-table-column :formatter="formatterMilepostState" prop="milepostState" align="center" label="状态" width="140"/>
                    <el-table-column prop="planStart" align="center" label="计划开始日期" width="140"/>
                    <el-table-column prop="planEnd" align="center" label="计划结束日期" width="140"/>
                  </el-table>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <avue-form
                  :option="fileOptionLaunchItemOption"
                  v-model="fileFormLaunchItem"
                  :upload-after="uploadAfterLaunchItem"
                  :upload-delete="uploadDeleteLaunchItem"
                  :upload-error="uploadErrorLaunchItem"
                  :upload-exceed="uploadExceedLaunchItem"
                  :upload-preview="uploadPreview"
                />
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
            <el-button size="small" type="primary" @click="handleSubmitLaunchItem('formLaunchItem')">确 定</el-button>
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
import { getList, updatePlus, add, update, remove, getInitInfoSelectById, saveProjectApproval, startUp, getLaunchInfoSelectById, getMilepostList } from '@/api/projectInfo/projectInfo'
// import option from "@/const/projectInfo/projectInfo";
import { otherFileUpload } from "../../api/resourcesharing/resourcefile";
import { getProjectCity } from '../../api/projectProgress/projectTaskAllView'
import { getDictionary } from '@/api/system/dict'
import { getProjectOption } from "@/api/projectInfo/projectInfo"
import { mapGetters } from 'vuex'

export default {
  data() {
    return {
      form: {
        fileList: []
      },
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      query: {cityKey: this.cityDataFirstKey},
      selectionList: [],
      imageWikiIdUrl: '/img/bg/graphic-wikiid.png',
      option: {
        dialogWidth: '80%',
        height: 'auto',
        calcHeight: 30,
        tip: false,
        searchShow: true,
        searchMenuSpan: 6,
        border: true,
        indexLabel: '序号',
        index: true,
        viewBtn: false,
        selection: true,
        dialogClickModal: false,
        emptyBtnText: '重置',
        emptyBtnIcon: 'el-icon-refresh-left',
        span: 8,
        gutter: 30,
        menuWidth: 160,
        delBtn: true,
        editBtn: true,
        labelPosition: 'top',
        overHidden: true,
        column: [
          {
            label: 'ID',
            prop: 'id',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '项目编号',
            prop: 'projectNo',
            type: 'input',
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false,
            minWidth: 140,
            overHidden: true
          },
          {
            label: '项目名称',
            prop: 'projectName',
            type: 'input',
            search: true,
            minWidth: 150,
            maxlength: 50,
            overHidden: true,
            order: 15,
            span: 12,
            searchLabel: '',
            searchLabelWidth: 5,
            searchPlaceholder: '项目名称',
            rules: [{
              required: true,
              message: '请输入项目名称',
              trigger: 'blur'
            }],
            slot: true
          },
          {
            label: '项目类型',
            prop: 'projectType',
            type: 'select',
            order:8,
            span: 12,
            search:true,
            searchLabel: '',
            searchLabelWidth: 5,
            searchPlaceholder: '项目类型',
            dicUrl: '/api/blade-system/dict/dictionary?code=project_type',
            props:{
              label:'dictValue',
              value:'dictKey'
            },
            dataType: 'number',
            rules: [{
              required: true,
              message: '请输入项目类型',
              trigger: 'blur'
            }]
          },
          {
            label: '项目简称',
            prop: 'projectShortName',
            type: 'input',
            minWidth: 120,
            maxlength: 50,
            order: 14,
            span: 12,
            overHidden: true,
            rules: [{
              required: true,
              message: '请输入项目简称',
              trigger: 'blur'
            }]
          },
          {
            label: '所属地',
            prop: 'cityKey',
            type: 'select',
            order: 16,
            span:12,
            search: true,
            addDisabled:false,
            searchLabel: '',
            searchLabelWidth: 5,
            searchPlaceholder: '所属地',
            // dataType: "string",
            // dicUrl: '/api/blade-system/dict/dictionary?code=cities',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dicData: this.cityData,
            // hide: true
          },
          {
            label: '项目经理',
            prop: 'projectManager',
            type: 'select',
            minWidth: 100,
            order: 13,
            span: 12,
            dicUrl: '/api/blade-projectInfo/projectInfo/roleUserId',
            dicMethod: 'get',
            props: {
              label: 'realName',
              value: 'id'
            },
            // dataType: "number",
            rules: [{
              required: true,
              message: '请选择项目经理',
              trigger: 'change'
            }]
          },
          { 
            label: 'wikiId',
            prop: 'pageId',
            type: 'input',
            labelslot:true,
            order:13,
            span:12,
            rules: [{
              required: true,
              message: 'wikiId不能为空',
              trigger: 'blur'
            }]
          },
          {
            label: '客户名称',
            prop: 'customer',
            type: 'input',
            minWidth: 180,
            maxlength: 50,
            order: 12,
            span: 12
          },
          {
            label: '计划开始日期',
            prop: 'planStart',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            minWidth: 100,
            order: 11,
            span: 12,
            rules: [{
              required: true,
              message: '请选择计划开始日期',
              trigger: 'change'
            }],
            change: ({ column, value }) => {
              if (Date.parse(value) > Date.parse(this.form.planEnd)) {
                this.form.planEnd = ''
              }
            }
          },
          {

            label: '计划结束日期',
            prop: 'planEnd',
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
            minWidth: 100,
            order: 10,
            span: 12,
            rules: [{
              required: true,
              message: '请选择计划结束日期',
              trigger: 'change'
            }],
            pickerOptions: {
              disabledDate: this.disabledDate
            }
          },
          {
            label: '项目状态',
            prop: 'projectState',
            type: 'select',
            // solt:true,
            minWidth: 100,
            span: 12,
            dicUrl: '/api/blade-system/dict/dictionary?code=project_state',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
            dataType: 'number',
            order: 9,
            rules: [{
              required: true,
              message: '项目状态不能为空',
              trigger: 'blur'
            }],
          },

          {
            label: '是否星标',
            prop: 'starTarget',
            // type: "select",
            type: 'radio',
            solt: true,
            minWidth: 70,
            span: 12,
            value: 1,
            dicData: [{
              label: '是',
              value: 0
            }, {
              label: '否',
              value: 1
            }],
            dataType: 'number',
            order: 7,
            formatter: (val, value, label) => {
              return value == 0 ? '是' : '否'
            }
          },
          {
            label:'是否自动安排',
            prop:'autoPlan',
            type:'radio',
            order: 6,
            hide:true,
            solt: true,
            minWidth: 70,
            value:0,
            dicData: [{
              label: '是',
              value: 1
            }, {
              label: '否',
              value: 0
            }],
            dataType: 'number',
            formatter: (val, value, label) => {
              return value == 1 ? '是' : '否'
            }
          },
          {

            label: '备注',
            prop: 'remark',
            type: 'textarea',
            minRows: 5,
            maxlength: 200,
            showWordLimit: true,
            hide: true,
            span: 24,
            order: 5,
            row: true
          },
          {

            label: '项目介绍',
            prop: 'projectIntroduce',
            // type: "textarea",
            minRows: 5,
            // maxlength:500,
            overHidden: true,
            hide: true,
            span: 24,
            order: 4,
            row: true,
            formslot: true// 自定义
          },

          // {
          //   label: '开发语言',
          //   prop: 'developLanguage',
          //   type: 'select',
          //   multiple:true,
          //   allowCreate:true,
          //   filterable:true,
          //   props:{
          //         value:"label"
          //       }
          // },

          {
            label: '开发语言',
            prop: 'developLanguage',
            // type:'select',
            type: 'checkbox',
            span: 24,
            hide: true,

            // multiple: true,
            // allowCreate:true,
            // filterable:true,

            dicData: [{
              label: 'C/C++'
              // value:'0'
            }, {
              label: 'Java'
              // value:1
            }, {
              label: 'PHP'
              // value:2
            }, {
              label: 'Python'
              // value:3
            }, {
              label: 'Go'
              // value:4
            }, {
              label: 'Node.js'
              // value:5
            }],
            props: {
              value: 'label'
            },
            order: 3,
            row: true,
            clearable: false
          },
          {
            label: '其他语言',
            prop: 'elseDevelopLanguage',
            type: 'input',
            span: 24,
            maxlength: 50,
            hide: true,
            order: 2,
            placeholder: '请输入其他语言，用","隔开'
          },
          {
            label: '上传附件',
            prop: 'fileList',
            type: 'upload',
            // limit: 1,
            fileSize: 20000,
            accept: '.rar,.zip,.doc,.docx,.pdf',
            loadText: '附件上传中，请稍等',
            // listType: 'picture-card',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            propsHttp: {
              res: 'data',
              url: 'link',
              name: 'originalName'
            },
            action: '/api/blade-resource/oss/endpoint/put-file-attach',
            httpRequest: (config => {
              config.type = 'info'
              this.uploadFile(config)
            }),
            hide: true,
            span: 24,
            order: 1,
            row: true
          },
          {
            label: '租户ID',
            prop: 'tenantId',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '创建人',
            prop: 'createUser',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '创建部门',
            prop: 'createDept',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '创建时间',
            prop: 'createTime',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '修改人',
            prop: 'updateUser',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '修改时间',
            prop: 'updateTime',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '状态',
            prop: 'status',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          },
          {
            label: '是否已删除',
            prop: 'isDeleted',
            type: 'input',
            hide: true,
            addDisplay: false,
            editDisplay: false,
            viewDisplay: false
          }
        ]
      },
      data: [],
      milepostStateOption: [], //
      // 项目立项部分代码---start---
      dialogFormInitItem: false, // 项目立项弹框
      clearableInitItem: true,
      disabledInitItem: true, // 项目立项中的禁用
      // 立项form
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
        benefitAnalysis: ''
      }, // 项目立项的表单
      initProjectId: '', // 项目立项的项目id值
      fileListInitItem: [],// 可研报告附件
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
              name: 'originalName'
            },
            fileSize: 20000,
            accept: '.rar,.zip,.doc,.docx,.pdf',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            action: '/api/blade-resource/oss/endpoint/put-file-attach',
            httpRequest: (config => {
              config.type = 'report'
              this.uploadFile(config)
            }),
          }
        ]
      },
      fileFormInitItem: {},//附件
      rulesInitItem: {
        initiationDate: [
          { required: true, message: '请选择立项日期', trigger: 'change' }
        ]
      },
      // 项目立项部分代码---end---

      // 项目启动部分代码---start---
      dialogFormLaunchItem: false, // 项目启动弹框
      clearableLaunchItem: true,
      disabledLaunchItem: true, // 项目启动中的禁用
      formLaunchItem: {
        id: '',
        projectId: '',
        projectName: '',
        leader: '',
        planStart: '',
        planEnd: '',
        projectIntroduce: '',
        startupTime: '',
        message: ''
      }, // 项目启动的表单
      launchItemProjectId: '', // 项目启动的项目id值
      fileListInstructions: [], // 需求规格说明书 文件
      fileListSummary: [], // 开工会议纪要 文件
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
              name: 'originalName'
            },
            fileSize: 20000,
            accept: '.rar,.zip,.doc,.docx,.pdf',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            action: '/api/blade-resource/oss/endpoint/put-file-attach',
            httpRequest: (config => {
              config.type = 'Instructions'
              this.uploadFile(config)
            }),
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
              name: 'originalName'
            },
            fileSize: 20000,
            accept: '.rar,.zip,.doc,.docx,.pdf',
            tip: '支持格式:.rar .zip .doc .docx .pdf, 单个文件不能超过20MB',
            action: '/api/blade-resource/oss/endpoint/put-file-attach',
            httpRequest: (config => {
              config.type = 'Summary'
              this.uploadFile(config)
            }),
          }
        ]
      },
      fileFormLaunchItem: {},
      rulesLaunchItem: {
        startupTime: [
          { required: true, message: '请选择启动日期', trigger: 'change' }
        ]
      },
      milepostList: [], // 启动里面的里程碑列表数据
      enclosureFileList: [], // 启动里的附件信息列表
      // 项目启动部分代码---end---

      fileListProject: [],
      selectedProjectId: '', // 选中的项目id
      selectedProjectName: '', // //选中的项目名称
      headerCellClassName: 'headerCellClassName', // 样式name
      optionsAvueUeditor: {
        // 普通图片上传
        action: '/api/blade-resource/oss/endpoint/put-file-attach',
        customConfig: {
          // 编辑器不自动被内容撑高
          autoHeightEnabled: true,
          // 初始容器高度
          initialFrameHeight: 240,
          elementPathEnabled: false,
          wordCount: false,
          enableAutoSave: false,
          // 初始容器宽度
          initialFrameWidth: '100%'
        }, // wangEditor编辑的配置
        propsHttp: {
          res: 'data',
          url: 'link',
          name: 'originalName'
        }
      },
      userId: '', // 登陆用户的id值,
      flag: false,// 判断跳转菜单
      hisCityData: false
    }
  },
  computed: {
    ...mapGetters(['permission', 'projectId', 'projectName', 'userInfo', 'menu']),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectInfo_add, false),
        viewBtn: this.vaildData(this.permission.projectInfo_view, false),
        delBtn: this.vaildData(this.permission.projectInfo_delete, false),
        editBtn: this.vaildData(this.permission.projectInfo_edit, false)
      }
    },
    ids() {
      const ids = []
      this.selectionList.forEach(ele => {
        ids.push(ele.id)
      })
      return ids.join(',')
    }
  },
  mounted() {
    this.userId = this.userInfo.user_id
  },
  created() {
    this.getCityData()
  },
  methods: {
    //获取当前城市
    getCityData() {
      return new Promise((resolve) => {
        getProjectCity().then(res => {
          const column = this.findObject(this.option.column, 'cityKey')
          column.dicData = res.data.data
          if(column.dicData.length > 0) {
            this.query.cityKey = column.dicData[0].dictKey
          }
          this.hisCityData = true
          resolve()
          return
        })
      })
    },
    indexMethod(index) {
      return index + 1
    },
    // 列表中直接修改项目状态调用的接口
    changeProjectState(row) {
      const obj = {
        id: row.id,
        projectState: row.projectState
      }
      update(obj).then(() => {
        this.onLoad(this.page)
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
      }, error => {
        console.log(error)
      })
    },
    //  上传附件 上传后（作废）
    uploadAfterProject(res, done, loading, column) {
      this.fileListProject.push(res)
      done()
    },
    uploadFile(config) {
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
        const item = {
          label: data.originalName,
          value: data.link
        }
        if(config.type == 'info') {
          this.fileListProject.push(data)
          this.form.fileList.push(item)
        } else if(config.type == 'report') {
          this.fileListInitItem.push(data)
          this.fileFormInitItem.fileList.push(item)
        } else if(config.type == 'Instructions') {
          data.fileType = '2'
          this.fileListInstructions.push(data)
          this.fileFormLaunchItem.fileListInstructions.push(item)
        } else if(config.type == 'Summary') {
          data.fileType = '3'
          this.fileListSummary.push(data)
          this.fileFormLaunchItem.fileListSummary.push(item)
        }
        this.$message.success("上传成功");
        loading.close()
      }).catch((err) => {
        this.$message.error(err)
        loading.close()
      })
    },
    // 上传失败
    uploadErrorProject(error, column) {
      this.$message.error(error)
    },
    // 上传附件 删除后
    uploadDeleteProject(file, column) {
      return new Promise((resolve, reject) => {
        this.$confirm("此操作将删除该文件, 是否继续?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.form.fileList.splice(Number(file.uid), 1)
            this.fileListProject.splice(Number(file.uid), 1)
            resolve();	//resolve 使用resolve才会执行删除操作
          })
          .catch(() => {
            reject();
          });
      });
    },
    // 上传附件 超出上传限制回调
    uploadExceedProject(limit, files, fileList, column) {
      this.$message.error('超出上传限制文件数量')
    },

    // 立项部分 ------start ---------------------
    // 点击立项按钮
    handleInitItem() {
      if (this.selectionList.length === 0) {
        this.$message.warning('请选择一条数据')
        return
      }
      if (this.selectionList.length > 1) {
        this.$message.warning('只能选择一条数据')
        return false
      }
      this.formInitItem = {}
      this.fileFormInitItem.fileList = []
      this.fileListInitItem = []
      // 根据项目id获取当前所选择的项目的立项信息
      this.initProjectId = this.selectionList[0].id
      const projectName = this.selectionList[0].projectName
      const projectManager = this.selectionList[0].$projectManager // 翻译后的数据
      getInitInfoSelectById(this.initProjectId).then((res) => {
        this.dialogFormInitItem = true
        const resData = res.data.data
        this.formInitItem = resData

        this.formInitItem.projectName = projectName
        this.formInitItem.leader = projectManager
        // 处理 报告
        const file = JSON.stringify(resData.bladeFile) // 打印值和实际值不一样，当打印的对象和数组在打印后进行了赋值修改等操作，就会造成此现象
        const fileBoolean = !(JSON.parse(file).length = 0)
        const fileArr = []
        if (fileBoolean) {
          JSON.parse(file).forEach(e => {
            fileArr.push({label: e.originalName, value: e.link})
            this.fileFormInitItem.fileList = fileArr
          })
          this.fileListInitItem = JSON.parse(file)
        }
      }, error => {
        window.console.log(error)
      })
    },
    // 项目立项 弹出框 报告 上传后（作废）
    uploadAfterInitItem(res, done, loading, column) {
      this.fileListInitItem.push(res)
      done()
    },
    // 上传失败
    uploadErrorInitItem(error, column) {
      this.$message.error(error)
    },
    // 项目立项 弹出框 报告 删除后
    uploadDeleteInitItem(file, column) {
      // 清空上传
      // this.fileListInitItem = null
      // this.fileFormInitItem.fileList = []
      // return this.$confirm('是否确定移除该附件？');
      return new Promise((resolve, reject) => {
        this.$confirm("此操作将删除该文件, 是否继续?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            this.fileFormInitItem.fileList.splice(Number(file.uid), 1)
            this.fileListInitItem.splice(Number(file.uid), 1)
            resolve();	//resolve 使用resolve才会执行删除操作
          })
          .catch(() => {
            reject();
          });
      });
    },
    // 项目立项 弹出框 报告 超出上传限制回调
    uploadExceedInitItem() {
      this.$message.error('超出上传限制文件数量')
    },
    // 项目立项 预览下载
    uploadPreview(file,column,done) {
      this.downloadFile(file.url, file.name)
    },

    // 立项弹出框点击确定按钮
    handleSubmitInitItem(formName) {
      let fileListCopy =[]
      fileListCopy = this.fileListInitItem && JSON.parse(JSON.stringify(this.fileListInitItem))
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const formObj = {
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
            bladeFile: fileListCopy
          }
          saveProjectApproval(formObj).then(() => {
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            this.dialogFormInitItem = false
          }, error => {
            window.console.log(error)
          })
        } else {
          return false
        }
      })
    },
    // 清空表格多选
    clearSelectionList() {
      this.selectionList.forEach((item) => {
        this.$refs.crud.toggleRowSelection(item, false)// 通过crud里ref的方法,将每一项设为false
      })
    },
    // 立项弹出框 清空回调
    handleResetInitItem() {
      this.dialogFormInitItem = false
    },
    // 立项部分 --------- end ---------------------
    // ----------------------------------------------------------------------
    // 启动部分 ------start ---------------------
    // 点击启动按钮
    handleLaunchItem() {
      if (this.selectionList.length === 0) {
        this.$message.warning('请选择一条数据')
        return
      }
      if (this.selectionList.length > 1) {
        this.$message.warning('只能选择一条数据')
        return false
      }
      this.getStateDictionary()
      this.formLaunchItem = {}
      this.fileFormLaunchItem.fileListInstructions = []
      this.fileFormLaunchItem.fileListSummary = []
      this.fileListInstructions = []
      this.fileListSummary = []
      this.enclosureFileList = []
      // 根据项目id获取当前所选择的项目的启动信息
      this.launchItemProjectId = this.selectionList[0].id
      const projectName = this.selectionList[0].projectName
      const projectManager = this.selectionList[0]['$projectManager']
      const planStart = this.selectionList[0].planStart
      const planEnd = this.selectionList[0].planEnd
      const projectIntroduce = this.selectionList[0].projectIntroduce
      getLaunchInfoSelectById(this.launchItemProjectId).then((res) => {
        this.dialogFormLaunchItem = true
        const resData = res.data.data
        if (resData) this.formLaunchItem = resData
        this.formLaunchItem.projectName = projectName
        this.formLaunchItem.leader = projectManager
        this.formLaunchItem.planStart = planStart
        this.formLaunchItem.planEnd = planEnd
        this.formLaunchItem.projectIntroduce = projectIntroduce
        // 处理 上传后的文件
        const fileArrayList = resData && resData.fileArrayList
        fileArrayList && fileArrayList.map((item) => {
          if (item.fileType == '2') {
            this.fileFormLaunchItem.fileListInstructions.push({ label: item.originalName, value: item.link })
            this.fileListInstructions.push(item)
          } else if (item.fileType == '3') {
            this.fileFormLaunchItem.fileListSummary.push({ label: item.originalName, value: item.link })
            this.fileListSummary.push(item)
          } else {
            this.enclosureFileList.push(item)
          }
        })
        console.log('剩余的附件信息列表this.enclosureFileList==》', this.enclosureFileList)
      }, error => {
        window.console.log(error)
      })
      // 获取启动里面的里程碑的列表数据
      const obj = {
        projectId: this.launchItemProjectId
      }
      // 获取里程碑计划列表
      getMilepostList('1', '20', obj).then((res) => {
        const data = res.data.data
        this.milepostList = data.records
      }, error => {
        window.console.log(error)
      })
    },
    // 项目启动 弹出框 报告 上传后（作废）
    uploadAfterLaunchItem(res, done, loading, column) {
      if (column.prop == 'fileListInstructions') {
        res.fileType = '2'
        this.fileListInstructions.push(res)
      } else if (column.prop == 'fileListSummary') {
        res.fileType = '3'
        this.fileListSummary.push(res)
      } else {
        res.fileType = ''
        this.fileListInstructions = []
        this.fileListSummary = []
      }
      done()
    },
    // 上传失败
    uploadErrorLaunchItem(error, column) {
      this.$message.error(error)
    },
    // 项目启动 弹出框 报告 删除后
    uploadDeleteLaunchItem(file, column) {
      return new Promise((resolve, reject) => {
        this.$confirm("此操作将删除该文件, 是否继续?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        })
          .then(() => {
            if (column.prop == 'fileListInstructions') {
              this.fileFormLaunchItem.fileListInstructions.splice(Number(file.uid), 1)
              this.fileListInstructions.splice(Number(file.uid), 1)
            } else if (column.prop == 'fileListSummary') {
              this.fileFormLaunchItem.fileListSummary.splice(Number(file.uid), 1)
              this.fileListSummary.splice(Number(file.uid), 1)
            } else {
              this.fileFormLaunchItem.fileListInstructions.splice(Number(file.uid), 1)
              this.fileListInstructions.splice(Number(file.uid), 1)
              this.fileFormLaunchItem.fileListSummary.splice(Number(file.uid), 1)
              this.fileListSummary.splice(Number(file.uid), 1)
            }
            resolve();	//resolve 使用resolve才会执行删除操作
          })
          .catch(() => {
            reject();
          });
      });
    },
    // 项目启动 弹出框 报告 超出上传限制回调
    uploadExceedLaunchItem(limit, files, fileList, column) {
      this.$message.error('超出上传限制文件数量')
    },

    // 启动弹出框点击确定按钮
    handleSubmitLaunchItem(formName) {
      let fileListInstructionsCopy = []
      fileListInstructionsCopy = [...this.fileListInstructions]
      let fileListSummaryCopy = []
     fileListSummaryCopy = [...this.fileListSummary]
      let fileArrayList = []
      fileArrayList = fileListInstructionsCopy.concat(fileListSummaryCopy)
      // if (fileListInstructionsCopy) fileArrayList.push(fileListInstructionsCopy)
      // if (fileListSummaryCopy) fileArrayList.push(fileListSummaryCopy)
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const formObj = {
            id: this.formLaunchItem.id,
            projectId: this.launchItemProjectId,
            message: this.formLaunchItem.message,
            startupTime: this.formLaunchItem.startupTime,
            fileArrayList: fileArrayList
          }
          startUp(formObj).then(() => {
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            this.dialogFormLaunchItem = false
          }, error => {
            window.console.log(error)
          })
        } else {
          return false
        }
      })
    },
    // 启动弹出框 清空回调
    handleResetLaunchItem() {
      this.dialogFormLaunchItem = false
    },
    // 状态
    formatterMilepostState(row) {
      return this.selectSetDicLabel(this.milepostStateOption, row.milepostState)
    },
    // 获取里程碑状态
    getStateDictionary() {
      getDictionary({ code: 'milepost_state' }).then(res => {
        this.milepostStateOption = res.data.data
      })
    },
    // 启动，附件信息，点击可下载
    downloadFile(link, originalName) { // link是文件的下载链接
      const xhr = new XMLHttpRequest()
      xhr.open('GET', link, true)
      xhr.responseType = 'blob'
      xhr.onload = function() {
        if (this.status === 200) {
          const blob = new Blob([this.response])
          const blobUrl = window.URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = blobUrl
          a.download = originalName
          a.click()
          window.URL.revokeObjectURL(blobUrl)
        }
      }
      xhr.send()
    },
    // 启动部分 --------- end ---------------------
    // ------------------------------------------------------------------------------------------

    rowSave(row, done, loading) {
      let fileListCopy = {}
      fileListCopy = this.fileListProject && JSON.parse(JSON.stringify(this.fileListProject))
      row.bladeFile = fileListCopy
      add(row).then(() => {
        this.onLoad(this.page)
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        this.$store.dispatch('SetPageId', row.pageId)
        done()
      }, error => {
        loading()
        window.console.log(error)
      })
    },
    rowUpdate(row, index, done, loading) {
      let fileListCopy = {}
      fileListCopy = this.fileListProject && JSON.parse(JSON.stringify(this.fileListProject))
      row.bladeFile = fileListCopy
      update(row).then(() => {
        this.onLoad(this.page)
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        this.$store.dispatch('SetPageId', row.pageId)
        done()
      }, error => {
        loading()
        console.log(error)
      })
    },
    rowDel(row) {
      this.$confirm('确定将选择数据删除?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return remove(row.id)
        })
        .then(() => {
          if(row.id == this.projectId) {
            getProjectOption({size: 10, current: 1,}).then(res => {
              const data = res.data.data
              if (data.records.length > 0){
                this.$store.dispatch('SetProjectId', data.records[0].id).then(() => {
                  this.$store.dispatch('SetProjectName', data.records[0].projectName)
                })
              }
            })
          }
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        })
    },
    handleDelete() {
      if (this.selectionList.length === 0) {
        this.$message.warning('请选择至少一条数据')
        return
      }
      this.$confirm('确定将选择数据删除?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return remove(this.ids)
        })
        .then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.$refs.crud.toggleSelection()
        })
    },
    beforeOpen(done, type) {
      if (['add'].includes(type)) {
        // this.form.projectManager = this.userId// 默认选中当前登陆账号的经理
        this.form.developLanguage = ''
        this.fileListProject = []
        this.form.fileList = []
      }
      if (['edit', 'view'].includes(type)) {
        this.form.developLanguage = ''
        updatePlus(this.form.id).then(res => {
          const resData = res.data.data
          this.form = res.data.data
          // 处理 上传附件
          const file = JSON.stringify(resData.bladeFile) // 打印值和实际值不一样，当打印的对象和数组在打印后进行了赋值修改等操作，就会造成此现象
          const fileBoolean = !(JSON.parse(file).length = 0)
          const fileArr = []
          if (fileBoolean) {
            JSON.parse(file).forEach(e => {
              fileArr.push({label: e.originalName, value: e.link})
              this.form.fileList = fileArr
            })
            this.fileListProject = JSON.parse(file)
          }
        })
      }
      done()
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
    selectionChange(list) {
      this.selectionList = list
    },
    selectionClear() {
      this.selectionList = []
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
    onLoad(page, params = {}) {
      this.loading = true
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.loading = false
        this.selectionClear()
      })
    },

    // 页面头部按钮点击跳转页面 公共部分
    getSelectedProjectId(path) {
      if (this.selectionList.length === 0) {
        this.$message.warning('请选择一条数据')
        return
      }
      if (this.selectionList.length > 1) {
        this.$message.warning('只能选择一条数据')
        return false
      }
      this.selectedProjectId = this.selectionList[0].id
      this.selectedProjectName = this.selectionList[0].projectName
      this.$store.dispatch('SetProjectName', this.selectedProjectName).then(() => {
        this.$store.dispatch('SetProjectId', this.selectedProjectId).then(() => {
          this.$router.push({ path: path })
        })
      })
      console.log('projectId，projectName==>', this.projectId, this.projectName)
    },
    // 里程碑计划
    goPathMilepost() {
      const path = '/projectInforManage/projectMilepost'
      if (this.judgeMenu(this.menu, path) === true) {
        this.getSelectedProjectId('/projectInforManage/projectMilepost')
      } else {
        this.$message.warning('该用户没有权限，请项目经理授权')
      }
    },
    // 需求计划
    goPathNeedPlan() {
      const path = '/projectInforManage/projectDemand'
      if (this.judgeMenu(this.menu, path) === true) {
        this.getSelectedProjectId('/projectInforManage/projectDemand')
      } else {
        this.$message.warning('该用户没有权限，请项目经理授权')
      }
    },
    // 项目人员管理
    goPathItemPerson() {
      const path = '/projectInforManage/projectPersonnelManage'
      if (this.judgeMenu(this.menu, path) === true) {
        this.getSelectedProjectId('/projectInforManage/projectPersonnelManage')
      } else {
        this.$message.warning('该用户没有权限，请项目经理授权')
      }
    },
    // 项目计划管理--跳转任务维护页面
    goPathItemPlan() {
      const path = '/projectProgressManage/projectTaskMaintain'
      if (this.judgeMenu(this.menu, path) === true) {
        this.getSelectedProjectId('/projectProgressManage/projectTaskMaintain')
      } else {
        this.$message.warning('该用户没有权限，请项目经理授权')
      }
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
        const path = '/taskPanel/projectManager'// 项目经理页面 路径
        const projectId = row.id
        const projectName = row.projectName
        if (this.judgeMenu(this.menu, path) === true) {
          this.$store.dispatch('SetProjectName', projectName).then(() => {
            this.$store.dispatch('SetProjectId', projectId).then(() => {
              this.$router.push({ path: path })
            })
          })
        } else {
          this.$message.warning('该用户没有权限，请项目经理授权')
        }
      }
    },
    // 项目结束日期<开始日期限制
    disabledDate(time) {
      if (this.form.planStart) {
        return time.getTime() < Date.parse(this.form.planStart) - 8.64e7
      }
    }
  }
}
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
  .infoClass .w-e-content-mantle {
    background-color: #EBEEF5;
  }
</style>
