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
      :permission="permissionList"
      :before-open="beforeOpen"
      @row-save="rowSave"
      @row-update="rowUpdate"
      @search-change="searchChange"
      @search-reset="searchReset"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    ></avue-crud>
  </basic-container>
    
</template>

<script>
  import { getList, getDetail, add, update } from "../../api/projectInfo/gitInfo";
  import { mapGetters } from 'vuex'
    export default {
        name: "GitLabManage",
      data() {
          return {
            msg: 'gitlab库管理',
            form: {},
            query: {
              projectId: this.$store.getters.projectId
            },
            data:[],
            page: {
              pageSize: 10,
              currentPage: 1,
            },
            option: {
              height: 'calc(70vh)',
              tip: false,
              indexLabel:'序号',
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
                  label: 'GitLab项目ID',
                  prop: 'gitProjectId',
                  minWidth: 200,
                },
                {
                  minWidth: 300,
                  label: 'GitLab库名称',
                  prop: 'gitProjectName'
                },
                {
                  label:'GitLab服务地址',
                  prop:'gitlabHostUrl',
                  minWidth: 100,
                },
                {
                  minWidth: 300,
                  label: 'GitLab token',
                  prop: 'gitlabToken',
                },
                {
                  minWidth: 100,
                  label: 'GitLab项目url',
                  prop: 'gitlabProjectUrl',
                }
              ]
            }
          }
      },
      computed: {
        ...mapGetters(['permission', 'projectId']),
        permissionList() {
          return {
            addBtn: this.vaildData(this.permission.gitlab_add, false),
            viewBtn: this.vaildData(this.permission.gitlab_view, false),
            delBtn: this.vaildData(this.permission.gitlab_del, false),
            editBtn: this.vaildData(this.permission.gitlab_edit, false)
          }
        },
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
      methods:{
        beforeOpen(done, type) {
          if (['add'].includes(type)) {

          }
          if (['edit', 'view'].includes(type)) {
            getDetail(this.form.id).then(res => {
              this.form = res.data.data
            })
          }
          done()
        },
        rowSave(row, done, loading) {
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
          getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data
            this.page.total = data.total
            this.data = data.records
            this.loading = false
          })
        },
      }
    }
</script>

<style scoped>

</style>
