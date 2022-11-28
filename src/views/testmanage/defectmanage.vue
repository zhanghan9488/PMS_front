<template>
    <basic-container>
      <el-row>
        <el-col>
          <avue-crud
            ref="crud"
            v-model="form"
            :option="option"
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
          >
            <template slot="menu" slot-scope="{row,size,type,index}">
              <el-button :size="size" type="text" icon="el-icon-plus" @click="handleVoid(row,row.index)">作废</el-button>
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
  import { getList, add, update, toVoid, getDetail} from "../../api/testmanage/defectmanage";
  import { mapGetters } from 'vuex'

  export default {
        name: "DefectManage",
      data() {
          return {
            msg: '缺陷管理',
            loading: false,
            page: {
              pageSize: 10,
              currentPage: 1,
            },
            selectionList: [],
            query: {
              projectId: this.$store.getters.projectId
            },
            form: {},
            data: [],
            option: {
                height: 'calc(70vh)',
                tip: false,
                border: true,
                index: false,
                indexLabel: '序号',
                selection: true,
                defaultExpandAll: true,
                searchBtnText: '查询',
                searchBtnIcon: 'el-icon-search',
                emptyBtnText: '重置',
                emptyBtnIcon: 'el-icon-refresh-left',
                searchSize: 'mini',
                searchShow: true,
                searchMenuSpan: 3,
                searchSpan: 4,
                addBtn: true,
                delBtn: false,
                cellBtn: false,
                menuWidth: 300,
                dialogWidth: '70%',
                column: [
                  {
                    label: '缺陷概要',
                    prop: 'taskNo',
                    labelWidth: 120,
                    minWidth: 100,
                    overHidden: true,
                    maxlength: 50,
                    searchPlaceholder: '请输入缺陷概要',
                    search: true,
                    searchLabel: '',
                    searchLabelWidth: '1px',
                  },
                  {
                    label: '缺陷状态',
                    prop: 'defectState',
                    type: 'select',
                    dicUrl: '/api/blade-system/dict/dictionary?code=defect_state',
                    props: {
                      label: 'dictValue',
                      value: 'dictKey'
                    },
                    dataType: 'number',
                    labelWidth: 120,
                    minWidth: 70,
                    searchPlaceholder: '请选择缺陷状态',
                    search: true,
                    searchLabel: '',
                    searchLabelWidth: '1px',
                  },
                  {
                    label: '关联任务名称',
                    prop: 'taskId',
                    labelWidth: 120,
                    minWidth: 100,
                    overHidden: true,
                    searchPlaceholder: '请输入任务名称',
                    search: true,
                    searchLabel: '',
                    searchLabelWidth: '1px',
                  },
                  {
                    label: '负责人',
                    prop: 'ownerId',
                    labelWidth: 120,
                    type: 'select',
                    dataType: 'number',
                    minWidth: 70,
                    searchPlaceholder: '请选择负责人',
                    search: true,
                    searchLabel: '',
                    searchLabelWidth: '1px',
                    overHidden: true,
                    dicData: [],
                    props: {
                      label: 'realName',
                      value: 'userId'
                    }
                  },
                  {
                    label: '测试阶段',
                    prop: 'testPhase',
                    type: 'select',
                    dicUrl: '/api/blade-system/dict/dictionary?code=test_phase',
                    props: {
                      label: 'dictValue',
                      value: 'dictKey'
                    },
                    dataType: 'number',
                    labelWidth: 120,
                    minWidth: 60,
                  },
                  {
                    label: '缺陷分类',
                    prop: 'defectClassification',
                    type: 'select',
                    dicUrl: '/api/blade-system/dict/dictionary?code=defect_classification',
                    props: {
                      label: 'dictValue',
                      value: 'dictKey'
                    },
                    dataType: 'number',
                    labelWidth: 120,
                    minWidth: 60,
                    searchPlaceholder: '请选择缺陷分类',
                    search: true,
                    searchLabel: '',
                    searchLabelWidth: '1px',
                  },
                  {
                    label: '缺陷级别',
                    prop: 'defectLevel',
                    type: 'select',
                    dicUrl: '/api/blade-system/dict/dictionary?code=defect_level',
                    props: {
                      label: 'dictValue',
                      value: 'dictKey'
                    },
                    dataType: 'number',
                    disabled: true,
                    labelWidth: 120,
                    minWidth: 100,
                  },
                  {
                    label: '检出人',
                    prop: 'checkId',
                    labelWidth: 120,
                    minWidth: 150,
                  },
                  {
                    label: '检出日期',
                    prop: 'checkTime',
                    type: 'date',
                    format: 'yyyy-MM-dd',
                    valueFormat: 'yyyy-MM-dd HH:mm:ss',
                    overHidden: true,
                    labelWidth: 120,
                    minWidth: 150,
                  },
                  {
                    label: '缺陷详细描述',
                    prop: 'defectDesc',
                    labelWidth: 120,
                    order: 0,
                    component: 'AvueUeditor',
                    params: {
                      options: {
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
                        props: {
                          res: 'data',
                          url: 'link',
                          name: 'originalName'
                        }
                      }
                    },
                    hide: true,
                    span: 24
                  },
                  {
                    labelWidth: 120,
                    label: '操作日志',
                    prop: 'log',
                    span: 24,
                    hide: true,
                    addDisplay: false,
                    formslot: true
                  }
                ]
              }
            ,
            dynamicPage: {
              pageSize: 10,
              currentPage: 1,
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
                  width: 500,
                  label: '处理状况',
                  prop: 'remark'
                },
                {
                  width: 400,
                  label: '操作内容',
                  prop: 'content',
                  html: true,
                  formatter: (val) => {
                    return '<span style="white-space: pre-wrap">' + val.content + '</span>'
                  },
                  formslot: true
                },
                {
                  label: '时间',
                  prop: 'createTime',
                  type: 'date',
                  format: 'yyyy-MM-dd',
                  overHidden: true
                }
              ]
            },
          }
      },
    computed: {
      ...mapGetters(['userInfo','projectId']),
      $route: function() {
        this.$store.dispatch('SetHide', true)
      }
    },
    watch: {
      projectId(val) {
        this.query.projectId = val
        this.onLoad(this.page, this.query)
      },
      '$route'() {
        console.log('route')
      }
    },
      methods: {
        beforeOpen(done, type) {
          if (['add'].includes(type)) {
            this.form.checkTime = new Date()
            this.form.defectState = 1
            this.form.checkId = this.userInfo.user_id // 默认当期用户
            console.log(this.userInfo,'this.userInfo')
          }
          if (['edit'].includes(type)) {
            getDetail(this.form.id).then(res => {
              this.form = res.data.data
            })
          }
          done()
        },
        // 保存
        rowSave(row, done, loading) {
          this.form.projectId = this.projectId // 项目id
          this.form.id = undefined // id置空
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
        handleVoid(row) {
          this.$confirm('确定将选择数据作废?', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              return toVoid(row.id)
            })
            .then(() => {
              this.onLoad(this.page)
              this.$message({
                type: 'success',
                message: '操作成功!'
              })
            })
        },
        selectionChange(list) {
          this.selectionList = list
        },
        searchReset() {
          this.query = {
            projectId: this.projectId
          }
          this.onLoad(this.page)
        },
        searchChange(params, done) {
          this.query = params
          this.query.projectId = this.projectId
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
          this.loading = false
          getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data
            // this.page.total = data.total
            this.data = data.records
            this.loading = false
          })

        },
        logCurrentChange(currentPage) {
          this.dynamicPage.currentPage = currentPage
        },
        logSizeChange(pageSize) {
          this.dynamicPage.pageSize = pageSize
        },
      },
    beforeRouteLeave(to, form, next) {
      this.$store.dispatch('SetHide', false)
      next()
    }
    }

</script>

<style scoped>

</style>
