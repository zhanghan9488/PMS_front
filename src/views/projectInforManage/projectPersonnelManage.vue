<template>
  <el-row>
    <el-col>
      <basic-container>
        <avue-crud
          ref="crud"
          :option="option"
          :search.sync="search"
          :table-loading="loading"
          :data="data"
          :page.sync="page"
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
              type="primary"
              icon="el-icon-plus"
              size="mini"
              @click="rowAdd()">新增</el-button>
            <el-button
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
        class="avue-dialog avue-dialog--top"
      >
        <el-row :gutter="8">
          <el-col :span="12">
            <div class="box">
              <el-scrollbar>
                <basic-container>
                  <el-input
                    v-model="filterText"
                    placeholder="输入部门或成员名称"/>

                  <el-tree
                    ref="persontree"
                    :data="treeLeftData"
                    :props="defaultProps"
                    :filter-node-method="filterNode"
                    node-key="id"
                    class="filter-tree"
                    default-expand-all
                    show-checkbox
                    @check-change="handleNodeClick"
                  />
                </basic-container>
              </el-scrollbar>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="box">
              <el-scrollbar>
                <basic-container>
                  <div>
                    <span>已选 <b> {{ selectData.length }}/30</b></span>
                    <span style="float: right">
                      <i class="el-icon-top"/>
                      <i class="el-icon-bottom"/>
                    <el-button size="mini" type="text" style="padding-top: 0" @click="clear">清空</el-button></span>
                  </div>
                  <el-tree
                    ref="tree"
                    :data="selectData"
                    :props="defaultProps"
                    :filter-node-method="filterNode"
                    class="filter-tree"
                    default-expand-all
                    draggable
                    style="padding-top: 5px"
                    @node-drag-end="handleDragEnd"
                  >
                    <span slot-scope="{ node, data }" class="custom-tree-node">
                      <span>{{ node.label }}</span>
                      <el-button
                        type="text"
                        size="mini"
                        @click="() => nodeRemove(node, data)">
                        <i class="el-icon-close"/>
                      </el-button>
                    </span>
                  </el-tree>
                </basic-container>
              </el-scrollbar>
            </div>
          </el-col>
        </el-row>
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
        class="avue-dialog avue-dialog--top">
        <div class="avue-dialog__footer">
          <el-button size="mini" @click="authorityBox=false">取 消</el-button>
          <el-button size="mini" type="primary" @click="authorityBox=false">确 定</el-button>
        </div>
      </el-dialog>
      <!--人员信息查看-->
      <el-dialog
        v-dialogDrag
        :visible.sync="detailBox"
        title="人员详情"
        append-to-body
        class="avue-dialog avue-dialog--top"
        @opened="dialogOpened"
      >
        <personnel-profile-details-info ref="personneldetails" :user-id="form.id"/>

      </el-dialog>
    </el-col>
  </el-row>

</template>

<script>
import { getList, getDetail, add, update, remove, getPersonnelTree, getSelectedPersonnel, personnelSave } from '@/api/projectInforManage/projectPersonnelManage'
import PersonnelProfileDetailsInfo from '../personnelProfile/personnelProfileDetailsInfo'

export default {
  name: 'ProjectPersonnelManage',
  components: { PersonnelProfileDetailsInfo },
  data() {
    return {
      msg: '项目人员管理',
      loading: true,
      search: {
        projectId: 1,
        nameOrPhone: ''
      },
      data: [],
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      option: {
        height: 'auto',
        calcHeight: 80,
        tip: false,
        border: true,
        selection: true,
        dialogClickModal: false,
        addBtn: false,
        editBtn: false,
        defaultSort: {
          prop: 'deptName,affiliatingArea',
          order: 'descending'
        },
        column: [
          {
            label: '部门',
            prop: 'deptName',
            addDisplay: false,
            editDisplay: false,
            span: 24,
            sortable: true
          },
          {
            label: '头像',
            prop: 'avatar',
            addDisplay: false,
            editDisplay: false,
            span: 24,
            type: 'upload',
            listType: 'picture-img'
          },
          {
            label: '姓名',
            prop: 'name',
            addDisplay: false,
            editDisplay: false,
            span: 24
          },
          {
            label: '角色权限',
            prop: 'roleName',
            addDisplay: false,
            editDisplay: false,
            span: 24
          },
          {
            label: '所属地',
            prop: 'affiliatingArea',
            addDisplay: false,
            editDisplay: false,
            span: 24,
            sortable: true
          },
          {
            label: '手机',
            prop: 'phone',
            addDisplay: false,
            editDisplay: false,
            span: 24
          },
          {
            label: '本月完成工作项',
            prop: 'tenantId',
            type: 'tree',
            addDisplay: false,
            editDisplay: false,
            span: 24
          },
          {
            label: '状态',
            prop: 'status',
            addDisplay: false,
            editDisplay: false,
            span: 24
          }
        ]
      },
      form: {},
      // 查询
      query: {
        projectId: 1,
        nameOrPhone: ''
      },
      // 新增弹窗
      personnelBox: false,
      // 新增成员-左侧树形
      filterText: '',
      treeLeftData: [],
      defaultProps: {
        children: 'allUserList',
        label: 'name'
      },
      // 已选人员-右侧树
      selectData: [],
      // 权限管理弹窗
      authorityBox: false,
      // 人员详情弹窗
      detailBox: false
    }
  },
  computed: {

  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val)
    }
  },
  methods: {
    // 新增
    rowAdd() {
      this.personnelBox = true
      this.treeLeftLoad()
      this.treeRightLoad()
    },
    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },
    // 禁止拖拽进入其他节点
    handleDragEnd(node, noded) {
      if (noded.childNodes.length !== 0) {
        return
      }
    },
    // 左侧树
    treeLeftLoad() {
      getPersonnelTree(1).then(res => {
        this.treeLeftData = res.data.data
        this.treeLoopBack(this.treeLeftData)
      })
    },
    treeLoopBack(data) {
      const arr = []
      data.forEach(e => {
        if (e.choose === '0') {
          arr.push(e.id)
          this.$refs.persontree.setCheckedKeys(arr)
          // this.$refs.persontree.setCheckedNodes([e])
        }
        if (e.allUserList !== undefined) {
          e.disabled = true
          this.treeLoopBack(e.allUserList)
        }
      })
    },
    // 右侧树
    treeRightLoad() {
      getSelectedPersonnel(1).then(res => {
        this.selectData = res.data.data
      })
    },
    // 点击左侧树checkbox时触发
    handleNodeClick(node, isSelect) {
      if (isSelect === true && node.allUserList === undefined) {
        if (this.selectData.indexOf(node) === -1) {
          this.selectData.push(node)
        }
      }
    },
    // 右侧树删除
    nodeRemove(node, data) {
      const parent = node.parent
      const children = parent.data.children || parent.data
      const index = children.findIndex(d => d.id === data.id)
      children.splice(index, 1)
    },
    // 清空
    clear() {
      this.selectData = []
    },
    // 保存人员
    submitPersonnel() {
      const saveData = []
      this.selectData.forEach(item => {
        const obj = {
          projectId: 1,
          userId: item.id,
          roleId: item.roleId
        }
        saveData.push(obj)
      })
      console.log(saveData)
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
      this.authorityBox = true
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
      this.$confirm('确定要删除当前项目吗？?', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          return remove(1, row.userId)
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
      this.query = { projectId: 1 }
      this.onLoad(this.page, this.query)
    },
    searchChange(params, done) {
      // this.query = { projectId: 1 }
      this.page.currentPage = 1
      this.onLoad(this.page, this.query)
      // done()
    },
    selectionChange(list) {
      this.selectionList = list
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
      this.loading = true
      getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
        const data = res.data.data
        this.page.total = data.total
        this.data = data.records
        this.loading = false
        this.selectionClear()
      })
    }
  }

}
</script>

<style scoped>
  .custom-tree-node {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    padding-right: 8px;
  }
</style>
