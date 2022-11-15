<template>
  <el-row>
    <el-col>
      <basic-container>
        <avue-crud
          ref="crud"
          :option="option"
          :search.sync="query"
          :table-loading="loading"
          :data="data"
          :page.sync="page"
          :permission="permissionList"
          :before-open="beforeOpen"
          v-model="form"
          :cell-style="cellStyle"
          @row-update="rowUpdate"
          @row-save="rowSave"
          @row-del="rowDel"
          @cell-click="cellClick"
          @search-change="searchChange"
          @search-reset="searchReset"
          @selection-change="selectionChange"
          @current-change="currentChange"
          @size-change="sizeChange"
          @refresh-change="refreshChange"
          @on-load="onLoad"
        >
          <template slot-scope="{row}" slot="status">
            <el-tag :type="row.status === 0 ?'success': 'info'">{{ row.status === 0 ? '正常':'异常' }}</el-tag>
          </template>
          <template slot-scope="scope" slot="menuLeft">
            <el-input v-model="query.nameOrPhone" placeholder="请输入姓名或手机号" size="mini" style="width:200px;padding-right: 5px" />
            <el-button
              type="primary"
              icon="el-icon-search"
              size="mini"
              @click="$refs.crud.searchChange()">查询</el-button>
            <el-button
              icon="el-icon-refresh-left"
              size="mini"
              @click="searchReset()">重置</el-button>
            <el-button
              v-if="permission.projectPersonnel_add"
              type="primary"
              icon="el-icon-plus"
              size="mini"
              @click="rowAdd()">新增</el-button>
            <el-button
              v-if="permission.projectPersonnel_authority"
              type="primary"
              icon="el-icon-plus"
              size="mini"
              @click="authorityAdd()">权限管理</el-button>
          </template>
        </avue-crud>
      </basic-container>
      <!--新增弹窗-->
      <el-dialog
        v-dialogDrag
        :visible.sync="personnelBox"
        title="选择成员"
        append-to-body
        destroy-on-close
        :close-on-click-modal="false"
        class="avue-dialog"
        @opened="personDialogOpened"
      >
        <personnel-addition ref="personnel" @selectData="getSelectData"/>
        <div class="avue-dialog__footer">
          <el-button size="mini" @click="personnelBox=false">取 消</el-button>
          <el-button size="mini" type="primary" @click="submitPersonnel">确 定</el-button>
        </div>
      </el-dialog>
      <!--权限管理-->
      <el-dialog
        v-dialogDrag
        :visible.sync="authorityBox"
        title="权限管理"
        append-to-body
        destroy-on-close
        :close-on-click-modal="false"
        class="avue-dialog"
        @opened="menuDialogOpened"
      >
        <jurisdiction-menu ref="menu" :user-id="userId" :role-id="roleId" @selectData="getMenuSelectData"/>
        <div class="avue-dialog__footer">
          <el-button size="mini" @click="authorityBox=false">取 消</el-button>
          <el-button size="mini" type="primary" @click="submitMenu">确 定</el-button>
        </div>
      </el-dialog>
      <!--人员信息查看-->
      <el-dialog
        v-dialogDrag
        :visible.sync="detailBox"
        title="人员详情"
        append-to-body
        :close-on-click-modal="false"
        class="avue-dialog"
        @opened="dialogOpened"
        width="80%"
      >
        <personnel-profile-details-info ref="personneldetails" :user-id="form.id"/>

      </el-dialog>
    </el-col>
  </el-row>

</template>

<script>
import { getList, getDetail, add, update, remove, personnelSave, menuSave } from '@/api/projectInforManage/projectPersonnelManage'
import PersonnelProfileDetailsInfo from '../personnelProfile/personnelProfileDetailsInfo'
import { mapGetters } from 'vuex'
import option from '@/const/projectPersonnel/projectPersonnel'
import PersonnelAddition from './components/personnelAddition'
import JurisdictionMenu from './components/jurisdictionMenu'

export default {
  name: 'ProjectPersonnelManage',
  components: { JurisdictionMenu, PersonnelAddition, PersonnelProfileDetailsInfo },
  data() {
    return {
      msg: '项目人员管理',
      loading: true,
      search: {},
      selectionList: [],
      data: [],
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      option: option,
      form: {},
      // 查询
      query: {
        projectId: this.$store.getters.projectId,
        nameOrPhone: ''
      },
      // 新增弹窗
      personnelBox: false,
      selectData: [],
      // 权限管理弹窗
      authorityBox: false,
      menuSelectData: [],
      userId: 0,
      roleId: 0,
      // 人员详情弹窗
      detailBox: false,
      saveArr: []
    }
  },
  computed: {
    ...mapGetters(['permission','projectId']),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectPersonnel_add, false),
        viewBtn: this.vaildData(this.permission.projectPersonnel_view, false),
        delBtn: this.vaildData(this.permission.projectPersonnel_delete, false),
        editBtn: this.vaildData(this.permission.projectPersonnel_edit, false)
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
    filterText(val) {
      this.$refs.persontree.filter(val)
    },
    projectId(val) {
      this.query.projectId = val
      this.onLoad(this.page, this.query)
    },
    '$route'() {
      console.log('route')
    }
  },
  methods: {
    // 新增
    rowAdd() {
      this.personnelBox = true
    },
    personDialogOpened() {
      this.$refs.personnel.treeLeftLoad()
      this.$refs.personnel.treeRightLoad()
    },

    getSelectData(data) {
      this.selectData = data
    },
    // 保存人员
    submitPersonnel() {
      const saveData = []
      this.selectData.forEach(item => {
        const obj = {
          projectId: this.projectId,
          userId: item.userId,
          roleId: item.roleId
        }
        saveData.push(obj)
      })
      personnelSave(saveData).then(res => {
        if (res.data.success === true) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.personnelBox = false
          this.onLoad(this.page)
        }
      })
    },
    // 权限管理
    authorityAdd() {
      if (this.selectionList.length !== 1) {
        this.$message.warning('只能选择一条数据')
        return
      }
      this.authorityBox = true
    },
    menuDialogOpened() {
      this.$refs.menu.menuLeftLoad()
      this.$refs.menu.menuRightLoad()
    },
    getMenuSelectData(data) {
      this.menuSelectData = data
    },
    loopMenu(menuSelectData) {
      menuSelectData.forEach(item => {
        if (item.children) {
          this.loopMenu(item.children)
        }
        this.saveArr.push(item.menuId)
      })
    },
    // 菜单权限保存
    submitMenu() {
      this.saveArr = []
      this.loopMenu(this.menuSelectData)
      menuSave(this.projectId, this.selectionList[0].userId, this.saveArr.join(',')).then(res => {
        if (res.data.success === true) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.authorityBox = false
          this.onLoad(this.page)
        }
      })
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
    // 单元格点击--人员详情
    cellClick(row, column) {
      if (column.property === 'name') {
        this.detailBox = true
        this.form.id = row.userId
      }
    },
    dialogOpened() {
      this.$refs.personneldetails.getPersonnelDetails()
      this.$refs.personneldetails.getProjectDetails()
    },
    // 弹窗打开之前
    beforeOpen(done, type) {
      if (['edit', 'view'].includes(type)) {
        getDetail(this.form.id).then(res => {
          this.form = res.data.data
        })
      }
      done()
    },
    // 保存
    rowSave(row, done, loading) {
      add(row).then(() => {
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
      update(row).then(() => {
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
    // 删除
    rowDel(row) {
      this.$confirm('确定要删除当前项目人员吗？?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return remove(this.projectId, row.userId)
        })
        .then(() => {
          this.onLoad(this.page)
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
        })
    },
    searchReset() {
      this.query = { projectId: this.projectId }
      this.onLoad(this.page, this.query)
    },
    searchChange(params, done) {
      this.query.projectId = this.projectId
      this.page.currentPage = 1
      this.onLoad(this.page, this.query)
      // done()
    },
    selectionChange(list) {
      this.selectionList = list
      if (this.selectionList.length !== 0) {
        this.userId = this.selectionList[0].userId
        this.roleId = this.selectionList[0].roleId
  }

    },
    selectionClear() {
      this.selectionList = []
      this.$refs.crud.toggleSelection()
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
      if(!this.query.projectId) {
        this.loading = false
        return
      }
      this.loading = true
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.loading = false
        this.selectionClear()
      })
    }
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }

}
</script>

<style scoped>

</style>
