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
        <template slot-scope="{row}" slot="menu">
          <el-button type="text" size="mini" icon="el-icon-download" @click="rowDownLoad(row)">下载</el-button>
        </template>
      </avue-crud>

    </basic-container>
</template>

<script>
  import { getProjectFileList } from "../../api/resourcesharing/resourcefile"
  import { downloadFileBase64 } from "../../util/util"

  export default {
        name: "ProjectFile",
      data() {
          return {
            msg: '项目资料',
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
              delBtn: false,
              menu: true,
              menuWidth: 120,
              column: [
                {
                  label: '项目名称',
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
                  label: '文档类别',
                  prop: 'fileTypeName',
                  minWidth: 150,
                },
                {
                  label: '',
                  prop: 'fileType',
                  hide: true,
                  type: 'select',
                  dicUrl: '/api/blade-system/dict/dictionary?code=file_type',
                  props: {
                    label: 'dictValue',
                    value: 'dictKey'
                  },
                  dataType: 'number',
                  search: true,
                  searchSpan: 5,
                  searchLabel: '',
                  searchLabelWidth: 1,
                  searchPlaceholder: '请选择文档类别'
                },

                {
                  label: '文档名称',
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
          getProjectFileList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data
            this.page.total = data.total
            this.data = data.records
            this.loading = false
          }).catch(() => {
            this.loading = false
          })
        },
        rowDownLoad(row) {
          downloadFileBase64(row.attachUrl, row.fileName)
        }
      }
    }
</script>

<style scoped>

</style>
