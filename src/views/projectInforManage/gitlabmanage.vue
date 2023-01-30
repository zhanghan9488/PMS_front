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
      @row-del="rowDel"
      @search-change="searchChange"
      @search-reset="searchReset"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot-scope="{}" slot="gitProjectIdLabel">
        <span>gitProjectId&nbsp;</span>
        <el-tooltip class="item" effect="light" placement="right">
          <div slot="content">
            <el-image
              mode="widthFix"
              style="width: 100%; height: 100%"
              :src="imageIdUrl">
            </el-image>
          </div>
          <i class="el-icon-question"/>
        </el-tooltip>
      </template>
      <template slot-scope="{}" slot="gitlabTokenLabel">
        <span>GitLab token&nbsp;</span>
        <el-tooltip class="item" effect="light" placement="right">
          <div slot="content">
            <el-image
              mode="widthFix"
              style="width: 100%; height: 100%"
              :src="imageUrl">
            </el-image>
          </div>
          <i class="el-icon-question"/>
        </el-tooltip>
      </template>
      <template slot-scope="{}" slot="sonarProjectIdLabel">
        <span>sonar项目id&nbsp;</span>
        <el-tooltip class="item" effect="light" placement="right">
          <div slot="content">
            <el-image
              mode="widthFix"
              style="width: 100%; height: 100%"
              :src="imageSonarUrl">
            </el-image>
          </div>
          <i class="el-icon-question"/>
        </el-tooltip>
      </template>
      <template slot="menu" slot-scope="{ row, size, type, index }">
        <el-button
          :size="size"
          type="text"
          icon="el-icon-document"
          @click="handleSonar(row)"
        >生成sonar结果</el-button>
      </template>
    </avue-crud>
  </basic-container>
    
</template>

<script>
  import { getList, getDetail, add, update, del, sonarResult } from "../../api/projectInfo/gitInfo"
  import {dateFormat} from '../../util/date'
  import { mapGetters } from 'vuex'
    export default {
        name: "GitLabManage",
      data() {
          return {
            msg: 'gitlab库管理',
            loading: false,
            form: {},
            query: {
              pmsProjectId: this.$store.getters.projectId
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
              addBtn: true,
              editBtn: true,
              delBtn: true,
              cellBtn: false,
              menu: true,
              menuWidth: 300,
              column: [
                {
                  label: 'GitLab项目ID',
                  prop: 'gitProjectId',
                  minWidth: 150,
                  labelWidth: 130,
                  span: 24,
                  rules: [{
                    required: true,
                    message: 'GitLab项目ID不能为空',
                    trigger: '[change, blur]'
                  }]
                },
                {
                  minWidth: 180,
                  label: 'GitLab库名称',
                  prop: 'gitProjectName',
                  labelWidth: 130,
                  span: 24,
                  rules: [{
                    required: true,
                    message: 'GitLab库名称不能为空',
                    trigger: '[change, blur]'
                  }]
                },
                {
                  label:'GitLab服务地址',
                  prop:'gitlabHostUrl',
                  value: 'http://gitlab.cmlinker.cn',
                  minWidth: 200,
                  labelWidth: 130,
                  span: 24,
                  rules: [{
                    required: true,
                    message: 'GitLab服务地址不能为空',
                    trigger: '[change, blur]'
                  }]
                },
                {
                  label: 'GitLab token',
                  prop: 'gitlabToken',
                  labelslot:true,
                  minWidth: 180,
                  labelWidth: 130,
                  span: 24,
                  rules: [{
                    required: true,
                    message: 'GitLab token不能为空',
                    trigger: '[change, blur]'
                  }]
                },
                {
                  label: 'GitLab项目url',
                  prop: 'gitlabProjectUrl',
                  minWidth: 200,
                  labelWidth: 130,
                  span: 24,
                  rules: [{
                    required: true,
                    message: 'GitLab项目url不能为空',
                    trigger: '[change, blur]'
                  }]
                },
                {
                  label: 'sonar项目id',
                  prop: 'sonarProjectId',
                  minWidth: 200,
                  labelWidth: 130,
                  span: 24,
                  hide: true,
                },
                {
                  label: '备注',
                  prop: 'remark',
                  type: 'textarea',
                  maxlength: 200,
                  minRows: 2,
                  hide: true,
                  minWidth: 100,
                  labelWidth: 130,
                  span: 24,
                }
              ]
            },
            imageIdUrl: '/img/bg/graphic-id.png',
            imageUrl: '/img/bg/graphic-token.png',
            imageSonarUrl: '/img/bg/graphic-sonar.png'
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
          this.query.pmsProjectId = val
          this.onLoad(this.page, this.query)
        },
        '$route'() {
          console.log('route')
        }
      },
      methods:{
        beforeOpen(done, type) {
          if (['edit', 'view'].includes(type)) {
            getDetail(this.form.id).then(res => {
              this.form = res.data.data
            })
          }
          done()
        },
        rowSave(row, done, loading) {
          this.form.pmsProjectId = this.projectId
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
        rowDel(row) {
          this.$confirm('确定将选择数据删除?', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              return del(row.id)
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
          getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data
            this.page.total = data.total
            this.data = data.records
            this.loading = false
          }).catch(() =>{
            this.loading = false
          })
        },
        handleSonar(row) {
          const garams = {
            gitProjectDicId: row.id,
            scanTime: dateFormat(new Date(),'yyyy-MM-dd' )
          }
          this.$confirm('确定生成sonar结果?', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              return sonarResult(garams)
            })
            .then(() => {
              this.$message({
                type: 'success',
                message: '生成sonar结果成功!'
              })
            })

        }
      }
    }
</script>

<style scoped>

</style>
