<template>
    <basic-container>
      <el-row>
        <el-col>
          <avue-crud      
            v-if="hisCityData"   
            ref="crud"
            v-model="form"
            :option="option"
            :search.sync="query"
            :data="data"
            :table-loading="loading"
            :page.sync="page"
            :before-open="beforeOpen"
            @row-save="rowSave"
            @row-update="rowUpdate"
            @search-change="searchChange"
            @search-reset="searchReset"
            @current-change="currentChange"
            @size-change="sizeChange"
            @refresh-change="refreshChange"
            @on-load="onLoad"
            :cell-style="cellStyle"
            @cell-click="cellClick"
          >
          <template slot="menuLeft">
          <el-button  type="primary" size="small" icon="el-icon-upload2" @click="handleExport(row)">导出</el-button>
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
        </el-col>
      </el-row>
    </basic-container>
  </template>
  
  <script>
  import { getList} from '../../api/testmanage/totaldefects'
  import { getProjectCity } from '../../api/projectProgress/projectTaskAllView'

//   import { getSelectedPersonnel } from '../../api/projectInforManage/projectPersonnelManage'
//   import { getTreeList } from '../../api/projectProgress/projectTaskMaintain'
//   import { validatenull } from '@/util/validate'
  import { mapGetters } from 'vuex'
  import { downloadXls } from '@/util/util'
  import { dateNow } from '@/util/date'
  import { getToken } from '@/util/auth'
  import { exportBlob } from '@/api/common'
  import NProgress from 'nprogress'
  import 'nprogress/nprogress.css'
  import func from '@/util/func'
  
  export default {
    name: 'DefectManage',
    data() {
      return {
        msg: '缺陷管理',
        loading: false,
        page: {
          pageSize: 10,
          currentPage: 1
        },
        selectionList: [],
        hisCityData: false,
        query: { 
             checkTimeStart: this.getMonth('s', 0),
             checkTimeEnd: this.getMonth('e', 0),
             cityValue: this.cityDataFirstKey

        },
        form: {},
        data: [],
        option: {
          height: 'calc(63vh)',
          tip: false,
          border: true,
          index: true,
          indexLabel: '序号',
          indexWidth: 92,
          selection: true,
          defaultExpandAll: true,
          searchBtnText: '查询',
          searchBtnIcon: 'el-icon-search',
          emptyBtnText: '重置',
          emptyBtnIcon: 'el-icon-refresh-left',
          searchSize: 'mini',
          searchShow: true,
          searchMenuSpan: 4,
          searchSpan: 4,
          menu:false,
          addBtn: false,
          editBtn: false,
          delBtn: false,
          cellBtn: false,
          menuWidth: 180,
          dialogWidth: '70%',
          column: [
          {
            minWidth:110,
            label: '所属地',
            prop: 'cityValue',
            type: 'select',
            order: 16,
            search: true,
            searchLabel: '',
            searchLabelWidth: 5,
            searchPlaceholder: '所属地',
            // dataType: "number",
            // dicUrl: '/api/blade-system/dict/dictionary?code=cities',
            props: {
              label: 'dictValue',
              value: 'dictValue'
            },
            dicData: this.cityData,
            // hide: true

          },
          {
            minWidth:110,
              label: '负责人',
              prop: 'ownerName',
              labelWidth: 120,
              type: 'input',
              minWidth: 70,
              search:true,
              searchLabel:'',
              searchLabelWidth:1,
              searchPlaceholder:'负责人',
              overHidden: true,
            //   dicData: [],
            //   props: {
            //     label: 'realName',
            //     value: 'userId'
            //   }
            },
            {
              minWidth:110,
                label:'所属项目名称',
                prop:'projectName',
                type:'input',
                search:true,
                searchLabel:'',
                searchLabelWidth:4,
                searchPlaceholder:'项目名称'
            },
            {
              label: '缺陷概要',
              prop: 'defectSummary',
              labelWidth: 120,
              minWidth: 180,
              overHidden: true,
              maxlength: 50,
              searchPlaceholder: '请输入缺陷概要',
              search: true,
              searchLabel: '',
              searchLabelWidth: '1px',
              disabled: true
            },
            {
              minWidth:110,
            label: '检出开始日期',
            prop: 'checkTimeStart',
            type: 'date',
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            hide: true,
            search: true,
            searchSpan: 4,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择开始日期',
            searchValue: ''

          },
          {
            minWidth:110,
            label: '检出结束日期',
            prop: 'checkTimeEnd',
            type: 'date',
            dataType: 'string',
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd HH:mm:ss',
            hide: true,
            search: true,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '请选择结束日期',
            searchValue: '',
            pickerOptions: {
              disabledDate: this.disabledDate
            }
          },
            {
              minWidth:110,
              label: '缺陷状态',
              prop: 'defectState',
              type: 'select',
              search: true,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '缺陷状态',
              dicUrl: '/api/blade-system/dict/dictionary?code=defect_state',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number',
              labelWidth: 120,
            //   dicFormatter: (res) => {
            //     res.data.map(e => {
            //       if (e.dictKey != 1 && e.dictKey != 2 && e.dictKey != 6) {
            //         e.disabled = true
            //       }
            //     })
            //     return res.data
            //   }
            },
            {
              minWidth:120,
              label: '缺陷分类',
              prop: 'defectClassification',
              type: 'select',
              search: true,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '缺陷分类',
              dicUrl: '/api/blade-system/dict/dictionary?code=defect_classification',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number',
              labelWidth: 120,
            },
            {
              minWidth:110,
              label: '缺陷级别',
              prop: 'defectLevel',
              type: 'select',
              search: true,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '缺陷级别',
              dicUrl: '/api/blade-system/dict/dictionary?code=defect_level',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number',
              labelWidth: 120,
            },
            {
              minWidth:110,
              label: '检出日期',
              prop: 'checkTime',
              type: 'date',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              overHidden: true,
              labelWidth: 120,
              clearable: false,
              disabled: true
            },
            {
              minWidth:110,
              label: '检出人',
              prop: 'checkName',
              labelWidth: 120,
              minWidth: 150,
              search: true,
            searchLabel: '',
            searchLabelWidth: 1,
            searchPlaceholder: '检出人',
              type: 'input',
            //   dicData: [],
            //   props: {
            //     label: 'realName',
            //     value: 'userId'
            //   },
              clearable: false,
              disabled: true
            },
            {
              minWidth:110,
              label: '处理日期',
              prop: 'dealTime',
              type: 'date',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              overHidden: true,
              labelWidth: 120,
              clearable: false,
              disabled: true
            },
            {
              minWidth:110,
              label: '确认日期',
              prop: 'confirmTime',
              type: 'date',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              overHidden: true,
              labelWidth: 120,
              minWidth: 120,
              clearable: false,
              disabled: true
            },
        ]},
            
        dynamicPage: {
          pageSize: 10,
          currentPage: 1
        },
        dynamicData: [],
        dynamicOption: {
          height: 'calc(40vh)',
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
              minWidth: 100,
              label: '操作类型',
              prop: 'type',
              type: 'select',
              dicUrl: '/api/blade-system/dict/dictionary?code=defect_type',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number'
            },
            {
              minWidth: 400,
              label: '缺陷处理状况',
              prop: 'dealDesc',
              overHidden: true
            },
            {
              minWidth: 300,
              label: '操作内容',
              prop: 'content',
              html: true,
              formatter: (val) => {
                return '<span style="white-space: pre-wrap">' + val.content + '</span>'
              },
              formslot: true
            },
            {
              minWidth: 100,
              label: '操作人',
              prop: 'createUser',
              type: 'select',
              dicData: [],
              props: {
                label: 'realName',
                value: 'userId'
              }
            },
            {
              minWidth: 120,
              label: '操作时间',
              prop: 'createTime',
              type: 'dateTime',
              format: 'yyyy-MM-dd HH:mm:ss',
              overHidden: true
            }
          ]
        },
        obj: {}
      }
    },
    computed: {
      ...mapGetters(['userInfo']),
      $route: function() {
        this.$store.dispatch('SetHide', true)
      }
    },
    created() {
    this.getCityData()
  },
    methods: {
    //     cellStyle({ column, columnIndex }) {
    //   if (column.property === 'defectSummary') {
    //     return {
    //       color: '#409EFF'
    //     }
    //   }
    // },
    // cellClick(row, column) {
    //   if (column.property === 'defectSummary') {
    //     const path = '/taskPanel/projectManager'// 项目经理页面 路径
    //     const projectId = row.id
    //     const projectName = row.projectName
    //     if (this.judgeMenu(this.menu, path) === true) {
    //       this.$store.dispatch('SetProjectName', projectName).then(() => {
    //         this.$store.dispatch('SetProjectId', projectId).then(() => {
    //           this.$router.push({ path: path })
    //         })
    //       })
    //     } else {
    //       this.$message.warning('该用户没有权限，请项目经理授权')
    //     }
    //   }
    // },
        //获取所属地数据
        getCityData() {
      return new Promise((resolve) => {
        getProjectCity().then(res => {
          const column = this.findObject(this.option.column, 'cityValue')
          column.dicData = res.data.data
          if (column.dicData.length > 0) {
            this.query.cityValue = column.dicData && column.dicData[0].dictValue
          }
          this.hisCityData = true
          resolve()
          return
        })
      })
    },
      // 切换项目时，获取负责人数据
    
      // openInit
     
      beforeOpen(done, type) {
        if (['add'].includes(type)) {
          this.form.checkTime = this.getDay(0)
          this.form.defectState = 1
          this.form.checkId = String(this.userInfo.user_id) // 默认当前用户
        }
        if (['edit', 'view'].includes(type)) {
          getDetail(this.form.id).then(res => {
            this.form = res.data.data
            if(this.form.ownerId == 0 || this.form.ownerId == -1) {
              this.form.ownerId = ''
            }
          })
          this.dynamicPage = { pageSize: 10, currentPage: 1, descs: 'id' } // 重置分页
          this.getLogList(this.dynamicPage)
        }
        done()
      },
    //   handleEdit(row, index) {
    //     if(row.defectState != 5) {
    //       this.$refs.crud.rowEdit(row, index)
    //     } else {
    //       this.$refs.crud.rowView(row, index)
    //     }
    //   },
      // 保存
      rowSave(row, done, loading) {
        this.form.projectId = this.projectId // 项目id
        this.form.id = undefined // id置空
        this.form.defectType = 0
        this.form.checkName = this.form.$checkId
        this.form.ownerName = this.form.$ownerId
        add(this.form).then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          done()
        }, error => {
          window.console.log(error)
          loading()
        })
      },
      // 更新
      rowUpdate(row, index, done, loading) {
        this.form.defectType = 1
        this.form.checkName = this.form.$checkId
        this.form.ownerName = this.form.$ownerId
        update(this.form).then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          done()
        }, error => {
          window.console.log(error)
          loading()
        })
      },
      // 作废
    //   handleVoid(row) {
    //     this.$confirm('确定将选择数据作废?', {
    //       confirmButtonText: '确定',
    //       cancelButtonText: '取消',
    //       type: 'warning'
    //     })
    //       .then(() => {
    //         return toVoid(row.id)
    //       })
    //       .then(() => {
    //         this.onLoad(this.page)
    //         this.$message({
    //           type: 'success',
    //           message: '操作成功!'
    //         })
    //       })
    //   },
      //导出
      handleExport() {
        const cityValue = func.toStr(this.query.cityValue);
        const projectName = func.toStr(this.query.projectName);
        const defectSummary = func.toStr(this.query.defectSummary);
        const checkTimeStart = func.toStr(this.query.checkTimeStart);
        const checkTimeEnd = func.toStr(this.query.checkTimeEnd);
        const ownerName = func.toStr(this.query.ownerName);
        const checkName = func.toStr(this.query.checkName);
        const defectState = func.toStr(this.query.defectState);

        this.$confirm("是否导出全员缺陷管理数据?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          NProgress.start();
          exportBlob(`/api/blade-projectDefect/projectDefect/exportAllUserDefect?${this.website.tokenHeader}=${getToken()}&cityValue=${cityValue}&projectName=${projectName}&defectSummary=${defectSummary}&checkTimeStart=${checkTimeStart}&checkTimeEnd=${checkTimeEnd}&ownerName=${ownerName}&checkName=${checkName}&defectState=${defectState}`).then(res => {
            downloadXls(res.data, `全员缺陷管理数据表${dateNow()}.xlsx`);
            NProgress.done();
          })
        });
      },
      selectionChange(list) {
        this.selectionList = list
      },
      searchReset() {
        this.query = {
            checkTimeStart: '',
            checkTimeEnd: '',
            }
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
      onLoad(page, params = {}) {
        this.loading = true
        getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
      });
    },
      // 操作日志分页
      getLogList(dynamicPage) {
        defectLog(dynamicPage.currentPage, dynamicPage.pageSize, dynamicPage.descs, this.form.id).then(res => {
          const data = res.data.data
          this.dynamicData = data.records
          this.dynamicPage.total = data.total
        })
      },
      logCurrentChange(currentPage) {
        this.dynamicPage.currentPage = currentPage
        this.getLogList(this.dynamicPage)
      },
      logSizeChange(pageSize) {
        this.dynamicPage.pageSize = pageSize
        this.getLogList(this.dynamicPage)
      },
      getMonth(type, months) {
            var d = new Date();
            var year = d.getFullYear();
            var month = d.getMonth() + 1;
            if (Math.abs(months) > 12) {
                months = months % 12;
            };
            if (months != 0) {
                if (month + months > 12) {
                    year++;
                    month = (month + months) % 12;
                } else if (month + months < 1) {
                    year--;
                    month = 12 + month + months;
                } else {
                    month = month + months;
                };
            };
            month = month < 10 ? "0" + month : month;
            var date = d.getDate();
            var firstday = year + "-" + month + "-" + "01";
            var lastday = "";
            if (month == "01" || month == "03" || month == "05" || month == "07" || month == "08" || month == "10" || month == "12") {
                lastday = year + "-" + month + "-" + 31;
            } else if (month == "02") {
                if ((year % 4 == 0 && year % 100 != 0) || (year % 100 == 0 && year % 400 == 0)) {
                    lastday = year + "-" + month + "-" + 29;
                } else {
                    lastday = year + "-" + month + "-" + 28;
                };
            } else {
                lastday = year + "-" + month + "-" + 30;
            };
            var day = "";
            if (type == "s") {
                day = firstday;
            } else {
                day = lastday;
            };
            return day + ' 00:00:00';
        },
      // 根据任务获取负责人
    //   getDicSelectText(type, value) {
    //     if (validatenull(value)) {
    //       return ''
    //     }
    //     const bl = this.$refs.crud.DIC.hasOwnProperty(type)
    //     if (bl) {
    //       this.loopDicData(this.$refs.crud.DIC[type], value)
    //       if (!validatenull(this.obj)) {
    //         return this.obj.ownerId
    //       }
    //     }
    //     return ''
    //   },
    //   loopDicData(data, value) {
    //     data.forEach(item => {
    //       if (item.children && item.children.length > 0) this.loopDicData(item.children, value)
    //       if (item.id == value) this.obj = item
    //     })
    //   },
      /* 当前日期
     * dates为数字类型，0代表今日,-1代表昨日，1代表明日，
     * 返回yyyy-mm-dd格式字符串，dates不传默认代表今日。
     * */
    //   getDay(dates) {
    //     const dd = new Date()
    //     const n = dates || 0
    //     dd.setDate(dd.getDate() + n)
    //     const y = dd.getFullYear()
    //     let m = dd.getMonth() + 1
    //     let d = dd.getDate()
    //     m = m < 10 ? '0' + m : m
    //     d = d < 10 ? '0' + d : d
    //     const day = y + '-' + m + '-' + d + ' 00:00:00'
    //     return day
    //   }
    },
    beforeRouteLeave(to, form, next) {
      this.$store.dispatch('SetHide', false)
      next()
    }
  }
  
  </script>
  
  <style scoped>
  
  </style>
