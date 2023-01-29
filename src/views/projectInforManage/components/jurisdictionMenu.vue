<template>
  <basic-container>
    <el-row :gutter="8">
      <el-col :span="12">
        <div class="box">
          <el-scrollbar>
            <basic-container>
              <el-input
                v-model="menuFilterText"
                placeholder="输入菜单名称"/>

              <el-tree
                ref="menutree"
                :data="menuLeftData"
                :props="menuDefaultProps"
                :default-checked-keys="menuCheckedKeys"
                :filter-node-method="menuFilterNode"
                node-key="id"
                class="filter-tree"
                default-expand-all
                show-checkbox
                @check-change="menuHandleNodeClick"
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
                <span>已选</span>
                <span style="float: right">
                <el-button size="mini" type="text" style="padding-top: 0" @click="clear">清空</el-button></span>
              </div>
              <el-tree
                ref="tree"
                :data="menuListTree"
                :props="menuDefaultProps"
                :filter-node-method="filterNode"
                node-key="menuId"
                class="filter-tree"
                default-expand-all
                style="padding-top: 5px"
              >
                <span slot-scope="{ node, data }" class="custom-tree-node">
                  <span>{{ node.label }}</span>
                  <el-button
                    type="text"
                    size="mini"
                    icon="el-icon-close"
                    @click="() => nodeRemove(node, data)">
                  </el-button>
                </span>
              </el-tree>
            </basic-container>
          </el-scrollbar>
        </div>
      </el-col>
    </el-row>
  </basic-container>
</template>

<script>
import { getMenuTree, getSelectedMenu } from '../../../api/projectInforManage/projectPersonnelManage'
import { mapGetters } from 'vuex'

export default {
  name: 'JurisdictionMenu',
  props: {
    userId: {
      type: [Number, String],
      default: () => 0
    },
    roleId: {
      type: [Number, String],
      default: () => 0
    }

  },
  data() {
    return {
      msg: '权限管理',
      menuFilterText: '',
      // 权限左侧树
      menuLeftData: [],
      // 回显-左侧树
      menuCheckedKeys: [],
      // 已选菜单-右侧树
      menuSelectData: [],
      menuDefaultProps: {
        children: 'children',
        label: 'name'
      }

    }
  },
  computed: {
    ...mapGetters(['projectId']),
    menuListTree: function() {
      return this.handleTree(this.menuSelectData, 'menuId')
    }
  },
  watch: {
    menuFilterText(val) {
      this.$refs.menutree.filter(val)
    }
  },
  methods: {
    // 左侧树
    menuLeftLoad() {
      getMenuTree(this.projectId, this.roleId, this.userId).then(res => {
        this.menuLeftData = res.data.data
        this.menuLoopBack(this.menuLeftData)
      })
    },
    menuLoopBack(data) {
      data.forEach(e => {
        if (e.choose === 0) {
          this.menuCheckedKeys.push(e.id) // 回显keys
        }
        if (e.roleChoose === 0) {
          this.menuCheckedKeys.push(e.id) // 回显keys
        }
        if (e.children !== undefined) {
          this.menuLoopBack(e.children)
        }
        e.menuId = e.id // id转换
      })
    },
    menuRightLoad() {
      getSelectedMenu(this.projectId, this.userId).then(res => {
        this.menuSelectData = res.data.data
        this.$emit('selectData', this.menuSelectData)
      })
    },
    menuFilterNode(value, data) {
      if (!value) return true
      return data.name.indexOf(value) !== -1
    },
    menuHandleNodeClick(node, isSelect) {
      this.menuSelectData = []
      const nodes = this.$refs.menutree.getCheckedNodes() // 子节点
      const halfNodes = this.$refs.menutree.getHalfCheckedNodes() // 半选节点
      const  halfNodesP = JSON.parse(JSON.stringify(halfNodes)) // 转化数组指针地址
      const  nodesP = JSON.parse(JSON.stringify(nodes)) // 转化数组指针地址
      this.filterData(nodesP, this.menuSelectData)
      this.filterData(halfNodesP, this.menuSelectData)
      // const checkedArr = this.$refs.menutree.getCheckedKeys() // 全选
     // const HalfCheckedArr = this.$refs.menutree.getHalfCheckedKeys() // 半选
      this.$emit('selectData', this.menuSelectData)
    },
    // 筛选已选择数据
    filterData(node, data) {
      node.forEach(item => {
        if(item.children && item.children.length  > 0) {
          delete item.children
        }
        const isExit = data.find(e => {
          return e.menuId === item.menuId
        })
        if (!isExit) {
          data.push(item)
        }
      })
    },
    // 右侧树删除--人员
    nodeRemove(node, data) {
      const parent = node.parent
      const children = parent.data.children || parent.data
      const index = children.findIndex(d => d.menuId === data.menuId)
      children.splice(index, 1)
      this.$refs.menutree.setChecked(data.menuId, false)
      // 判断data，然后如果有children 一块false
      if(data.children && data.children.length > 0) {
        for(const i in data.children) {
          this.$refs.menutree.setChecked(data.children[i].menuId, false)
        }
      }
      this.$emit('selectData', this.menuSelectData)
    },
    // 清空
    clear() {
      this.clearCheck(this.menuSelectData)
      this.menuSelectData = []
      this.$emit('selectData', this.menuSelectData)
    },
    clearCheck(data) {
      data.forEach(item => {
        this.$refs.menutree.setChecked(item.menuId, false)
        if(item.children && item.children.length > 0) {
          for(const i in item.children) {
            this.$refs.menutree.setChecked(item.children[i].menuId, false)
          }
        }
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
