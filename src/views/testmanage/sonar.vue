<template>
    <basic-container>
      <avue-crud 
        :option="option" 
        :cell-style="cellStyle" 
        @cell-click="cellClick" 
        :table-loading="loading" 
        :data="data"
        :page.sync="page" 
        :search.sync="query" 
        :permission="permissionList" 
        :before-open="beforeOpen"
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
          <el-button type="primary" size="small" icon="el-icon-delete" @click="handleDelete">删 除
          </el-button>
          <el-button type="primary" size="small" icon="el-icon-upload2" @click="handleImport(row)">导入
          </el-button>
          <el-button type="primary" size="small" icon="el-icon-download" @click="handleExport(row)">导出
          </el-button>
          <el-button type="primary" size="small" icon="el-icon-download" @click="handleTemplate(row)">下载模板
          </el-button>
        </template> -->
        <template slot-scope="{row,index}" slot="menu">
          <!-- <el-button type="text" size="mini" icon="el-icon-edit" @click="$refs.crud.rowEdit(row, index)">编辑</el-button> -->
          
          <!-- <el-button type="text" size="mini" icon="el-icon-delete" @click="$refs.crud.rowDel(row, index)">删除</el-button> -->
  
          <el-button type="text" size="mini"  @click="riskTracking(row)">统计</el-button>
        </template>
        <template slot="logForm" slot-scope="scope">
          <avue-crud
            :option="dynamicOption"
            :data="dynamicData"
            :page.sync="dynamicPage"
            @current-change="logCurrentChange"
            @size-change="logSizeChange"
          />
        </template>
      </avue-crud>
      <el-dialog
        width="80%"
        top="0"
        v-dialogDrag
        :visible.sync="detailBox"
        title="sonar报告统计信息"
        append-to-body
        :close-on-click-modal="false"
        class="avue-dialog avue-dialog--top"
        @opened="dialogOpened"
      >
      <template>
      <el-table
        :data="tableData"
        style="width: 100%">
        <el-table-column
          prop="authorName"
          label="人员姓名"
          width="240">
        </el-table-column>
        <el-table-column
          prop="problemTotal"
          label="总问题"
          width="240">
        </el-table-column>
        <el-table-column
          prop="bugs"
          width="240"
          label="bug数量">
        </el-table-column>
        <el-table-column
          prop="loopholies"
          width="240"
          label="漏洞数量">
        </el-table-column>
        <el-table-column
          prop="violations"
          width="240"
          label="违规数量">
        </el-table-column>
        <el-table-column
          prop="scanTime"
          label="扫描时间">
        </el-table-column>
      </el-table>
      <el-pagination align='center' 
        @size-change="handleSizeChange" 
        @current-change="handleCurrentChange"
        :current-page="detailsPage.current" 
        :page-size="detailsPage.size" 
        layout="total,  prev, pager, next, jumper" 
        :total="total">
        </el-pagination>
    </template>
    <!-- <el-pagination align='center' @size-change="handleSizeChange" @current-change="handleCurrentChange" 
              :current-page="currentPage" 
              :page-size="pageSize" 
              layout="prev, pager, next"
              :total="tableData.length">
              </el-pagination> -->
      <!-- <avue-crud :data="sikData" :option="sikOption" ></avue-crud> -->
      </el-dialog>
    </basic-container>
  </template>
  
  <script>
    import {getList,getDetail,getStatistics,getDetailsList} from "../../api/testmanage/sonar"; 
  //   import option from "../../const/projectInfo/projectRisk";
  import { mapGetters } from "vuex";
  import func from "@/util/func";
  import { exportBlob } from "@/api/common";
  import { getToken } from '@/util/auth';
  import { downloadXls } from "@/util/util";
  import { dateNow } from "@/util/date";
  import NProgress from 'nprogress';
  import 'nprogress/nprogress.css';
  export default {
    data() {
      return {
        excelBox: false,
        detailBox:false,
        rowId:'',
        data: [],
        form: {},
        query: {
            pmsProjectId: this.$store.getters.projectId
        },
        total:10,
        loading: true,
        detailsPage:{
            size:10,
            
            current:1,
        },
        page: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        currentPage: 1, // 当前页码
        total: 20, // 总条数
        pageSize: 2, // 每页的数据条数
        selectionList: [],
        tableData: [{
              date: '2016-05-02',
              name: '王小虎',
              address: '上海市普陀区金沙江路 1518 弄'
            }, {
              date: '2016-05-04',
              name: '王小虎',
              address: '上海市普陀区金沙江路 1517 弄'
            }, {
              date: '2016-05-01',
              name: '王小虎',
              address: '上海市普陀区金沙江路 1519 弄'
            }, {
              date: '2016-05-03',
              name: '王小虎',
              address: '上海市普陀区金沙江路 1516 弄'
            }],
        option: {
          height:'auto',
          editBtn: false,
          viewBtn:true,
          menuWidth:300,
            calcHeight: 30,
            tip: false,
            searchShow: true,
            // cellBtn:true,
            searchMenuSpan: 6,
            // delBtn: true,
            border: true,
            index: true,
            // viewBtn: true,
            selection: true,
            dialogClickModal: false,
            addBtn:false,        
        column: [
        // {
        //   label: "ID",
        //   prop: "id",
        //   type: "input",
        // },
        // {
        //   label: "项目id",
        //   prop: "projectId",
        //   type: "input",
        // },
        {
            labelWidth: 110,
            label: "扫描时间",
            prop: "scanTime",
            type: 'date',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            search: true,
            searchPlaceholder:'请选择扫描时间',
            span:8,
            width:120
        },
        {
            labelWidth: 110,
            label: "扫描库",
            prop: "gitProjectName",
            type: "input",
            search: true,
            span:8,
            searchPlaceholder:'',
        },
        {
            labelWidth: 110,
            label: "总数",
            prop: "problemTotal",
            type: "input",
            span: 8,
        },
        {
            labelWidth: 110,
            label: "bug数量",
            prop: "bugs",
            type: "input",
            // search: true,
            showWordLimit: true,
            overHidden: true,
            span: 8,
        },
        {
            labelWidth: 110,
            label: "漏洞数量",
            prop: "loopholies",
            type: "input",
            showWordLimit: true,
            overHidden: true,
            span: 8,
        },
        {
            labelWidth: 110,
            label: "违规数量",
            prop: "violations",
            type: "input",
            hide: true,
            addDisplay: false,
            span: 8,
        },
        {
            labelWidth: 110,
            gutter:120,
            label: "复杂度数量",
            prop: "complexity",
            type: "input",
            addDisplay: false,
            editDisplay: false,
            span:8
        },
        // {
        //   label: "创建部门",
        //   prop: "createDept",
        //   type: "input",
        // },
        {
            labelWidth: 110,
            label: "项目整体状态",
            prop: "state",
            type: "input",
            addDisplay: false,
            editDisplay: false,
            span:8
        },
        {
            labelWidth: 110,
            gutter:120,
            row:true,
            label: "问题描述",
            prop: "message",
            type: "textarea",
            span:24,
            hide: true,
            addDisplay: false,
        },
        {
                gutter:120,
                labelWidth: 110,
                label: '风险跟踪',
                prop: 'log',
                span: 24,
                hide: true,
                addDisplay: false,
                editDisplay: false,
                formslot: true
                },
        // {
        //   label: "修改人",
        //   prop: "updateUser",
        //   type: "input",
        // },
        // {
        //   label: "修改时间",
        //   prop: "updateTime",
        //   type: "input",
        // },
        // {
        //   label: "状态",
        //   prop: "status",
        //   type: "input",
        // },
        // {
        //   label: "是否已删除",
        //   prop: "isDeleted",
        //   type: "input",
        // },
        // {
        //         labelWidth: 120,
        //         label: '操作日志',
        //         prop: 'log',
        //         span: 24,
        //         hide: true,
                
        //         addDisplay: false,
        //         formslot: true
        //     }
        ]
        },
        dynamicPage: {
        pageSize: 10,
        currentPage: 1
      },
      dynamicData: [],
      dynamicOption: {
        height: 'calc(45vh)',
        tip: false,
        border: true,
        index: true,
        selection: false,
        searchShow: false,
        addBtn: false,
        delBtn: false,
        cellBtn: false,
        menu: false,
        column: [
          {
            minWidth: 180,
            label: '问题描述',
            prop: 'message',
            type: 'input',
          },
          {
            minWidth: 70,
            label: '问题发生位置',
            prop: 'component',
            overHidden: true,
          },
          {
            minWidth: 70,
            label: '代码开始行',
            prop: 'startLine',
          },
          {
            minWidth: 70,
            label: '问题类型',
            prop: 'category',
            type: 'input',
          },
          {
            minWidth: 70,
            label: '开发者姓名',
            prop: 'authorName',
            type: 'input',
          },
          {
            minWidth: 100,
            label: '开发者ID',
            prop: 'authorId',
            type: 'input',
          },
        //   {
        //     minWidth: 120,
        //     label: '操作时间',
        //     prop: 'createTime',
        //     type: 'dateTime',
        //     format: 'yyyy-MM-dd HH:mm:ss',
        //     overHidden: true
        //   }
        ]
      },
  
  
  
        excelForm: {},
        excelOption: {
          submitBtn: false,
          emptyBtn: false,
          column: [
            {
              label: '模板上传',
              prop: 'excelFile',
              type: 'upload',
              drag: true,
              loadText: '模板上传中，请稍等',
              span: 24,
              propsHttp: {
                res: 'data'
              },
              data: {
                projectId: this.$store.getters.projectId
              },
              tip: '请上传 .xls,.xlsx 标准格式文件',
              action: "/api/projectRisk/projectRisk/importRisk"
            },
  
            {
              label: '模板下载',
              prop: 'excelTemplate',
              formslot: true,
              span: 24,
            }
          ]
        },
        avatar: '',
      };
    },
    computed: {
      ...mapGetters(['projectId']),
      ...mapGetters(["permission"]),
      permissionList() {
        return {
          addBtn: this.vaildData(this.permission.projectDemand_add, false),
          viewBtn: this.vaildData(this.permission.projectDemand_view, false),
          delBtn: this.vaildData(this.permission.projectDemand_delete, false),
          editBtn: this.vaildData(this.permission.projectDemand_edit, false)
        };
      },
      ids() {
        let ids = [];
        this.selectionList.forEach(ele => {
          ids.push(ele.id);
        });
        return ids.join(",");
      },
      $route: function () {
        this.$store.dispatch('SetHide', true)
      },
    },
    watch: {
      'excelForm.isCovered'() {
        if (this.excelForm.isCovered !== '') {
          const column = this.findObject(this.excelOption.column, "excelFile");
          column.action = `/api/projectRisk/projectRisk/importRisk?isCovered=${this.excelForm.isCovered}`;
        }
      },
  
      projectId(val) {
        this.query.pmsProjectId = val
        this.onLoad(this.page, this.query)
      },
      '$route'() {
        console.log('route')
      }
    },
    methods: {
        //统计分页
        handleCurrentChange(val) {
                    console.log(`当前页: ${val}`);
                    this.detailsPage.current = val;
                    getStatistics( this.detailsPage.current,this.detailsPage.size,this.rowId).then(res =>{
                    console.log('res',res)
                        this.tableData = res.data.data.records
                        this.total = res.data.data.total
                    })
                },
    //   initData() {
      //   getSelectedPersonnel(this.query.projectId).then(res => {
      //     const column = this.findObject(this.option.column, 'ownerId')
      //     const checkcolumn = this.findObject(this.option.column, 'checkId')
      //     const createUsercolumn = this.findObject(this.dynamicOption.column, 'createUser')
      //     column.dicData = res.data.data
      //     checkcolumn.dicData = res.data.data
      //     createUsercolumn.dicData = res.data.data
      //   })
      // },
      
      // beforeOpen(done, type) {
      //   if (['edit', 'view'].includes(type)) {
      //     getDetail(this.form.id).then(res => {
      //       this.form = res.data.data
      //       this.form.taskName = this.row.taskName
      //       if (this.form.ownerId == 0 || this.form.ownerId == -1) {
      //         this.form.ownerId = ''
      //       }
      //     })
      //     this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 重置分页
      //     this.getLogList(this.dynamicPage)
      //   }
      //   done()
      // },
      //统计
      riskTracking(row){
        // console.log('统计',row)
        this.rowId = row.id
        getStatistics( this.detailsPage.current,this.detailsPage.size,this.rowId).then(res =>{
          console.log('res',res)
            this.tableData = res.data.data.records
            this.total = res.data.data.total
        })
        this.detailBox = true;
      },
      //扫描结果
      getDetailsList(dynamicPage) {
        getDetailsList(dynamicPage.currentPage, dynamicPage.pageSize, this.form.id).then(res => {
          console.log('res',res)
          const data = res.data.data
          this.dynamicData = data.records
          this.dynamicPage.total = data.total
        })
      },
      logCurrentChange(currentPage) {
        this.dynamicPage.currentPage = currentPage
        this.getDetailsList(this.dynamicPage)
      },
      logSizeChange(pageSize) {
        this.dynamicPage.pageSize = pageSize
        this.getDetailsList(this.dynamicPage)
      },
      sfktFormateT(row){
        console.log('row',row.riskLevel)
        if (row.riskLevel == 1) {
          return "重大风险";
        } else if(row.riskLevel == 2){
          return "高风险";
        }else if(row.riskLevel == 3){
          return "一般风险";
        }else if(row.riskLevel == 4){
          return "低风险";
        }else{
          return "其他"
        }
      },
      sfktFormate(row, index) {
        console.log(row)
        if (row.riskType == 1) {
          return "需求风险";
        } else if(row.riskType == 2){
          return "计划编制风险";
        }
        else if(row.riskType == 3){
          return "组织和管理风险";
        }
        else if(row.riskType == 4){
          return "人员风险";
        }
        else if(row.riskType == 5){
          return "开发环境风险";
        }
        else if(row.riskType == 6){
          return "客户风险";
        }
        else if(row.riskType == 7){
          return "产品风险";
        }
        else if(row.riskType == 8){
          return "设计和实现风险";
        }
        else if(row.riskType == 9){
          return "过程风险";
        }
        else{
          return "其他";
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
      // 列表 单元格点击需求名称，跳转页面
      cellClick(row, column) {
        if (column.property === 'demandName') {
          let path = '/projectProgressManage/projectAssignTaskList';//指定任务列表 路径
          let rowId = row.id;
          this.$router.push({ path: path, query: { rowId: rowId,type: 'demandId' } });
        }
      },
      //导出
    //   handleExport() {
    //     const demandName = func.toStr(this.query.demandName);
    //     const projectId = func.toStr(this.projectId);
    //     this.$confirm("是否导出项目风险数据?", "提示", {
    //       confirmButtonText: "确定",
    //       cancelButtonText: "取消",
    //       type: "warning"
    //     }).then(() => {
    //       NProgress.start();
    //       exportBlob(`/api/projectRisk/projectRisk/exportRisk?${this.website.tokenHeader}=${getToken()}&projectId=${projectId}`).then(res => {
    //         downloadXls(res.data, `项目风险数据${dateNow()}.xlsx`);
    //         NProgress.done();
    //       })
    //     });
    //   },
      //点击下载模板
    //   handleTemplate() {
    //     exportBlob(`/api/projectRisk/projectRisk/exportRiskTemplate?${this.website.tokenHeader}=${getToken()}`).then(res => {
    //       downloadXls(res.data, "项目风险模板.xlsx");
    //     })
    //   },
      //导入弹窗
    //   handleImport() {
    //     this.excelBox = true;
    //   },
      uploadBefore(file, done, loading, column) {
        const columnFile = this.findObject(this.excelOption.column, 'excelFile')
        columnFile.data.projectId = this.projectId // 更新导入projectId
        var newFile = new File([file], file.name, { projectId: this.projectId })
        done(newFile)
      },
      //导入之后的代码
      uploadAfter(res, done, loading, column) {
        window.console.log(column);
        this.excelBox = false;
        this.refreshChange();
        done();
      },
      rowSave(row, done, loading) {
        row.projectId = this.projectId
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
    //   handleDelete() {
    //     if (this.selectionList.length === 0) {
    //       this.$message.warning("请选择至少一条数据");
    //       return;
    //     }
    //     this.$confirm("确定将选择数据删除?", {
    //       confirmButtonText: "确定",
    //       cancelButtonText: "取消",
    //       type: "warning"
    //     })
    //       .then(() => {
    //         return remove(this.ids);
    //       })
    //       .then(() => {
    //         this.onLoad(this.page);
    //         this.$message({
    //           type: "success",
    //           message: "操作成功!"
    //         });
    //         this.$refs.crud.toggleSelection();
    //       });
    //   },
      beforeOpen(done, type) {
        if (["edit", "view"].includes(type)) {
          getDetail(this.form.id).then(res => {
            this.form = res.data.data;
          });
        }
          this.dynamicPage = { pageSize: 10, currentPage: 1, riskId:this.form.id } // 重置分页
          this.getDetailsList(this.dynamicPage)
        done();
      },
      searchReset() {
        this.query = {
          projectId: this.projectId
        }
        this.onLoad(this.page);
      },
      searchChange(params, done) {
        this.query = params;
        // this.query.projectId = this.projectId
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
        if(!this.query.pmsProjectId) {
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
    },
    beforeRouteLeave(to, form, next) {
      this.$store.dispatch('SetHide', false)
      next()
    }
  
  };
  </script>
  
  <style>
    .el-upload-list__item-name{
      display: none;
    }
  </style>
  