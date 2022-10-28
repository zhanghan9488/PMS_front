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
                ref="tree"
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
                <span>已选 <b></b></span>
                <span style="float: right">
                <el-button size="mini" type="text" style="padding-top: 0" @click="clear">清空</el-button></span>
              </div>
              <el-tree
                ref="tree"
                :data="menuSelectData"
                :props="menuDefaultProps"
                :filter-node-method="filterNode"
                class="filter-tree"
                default-expand-all
                style="padding-top: 5px"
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
    ...mapGetters(['projectId'])

  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val)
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
        // if (e.roleChoose === 0) {
        //   this.menuCheckedKeys.push(e.id) // 回显keys
        // }
        if (e.children !== undefined) {
          this.menuLoopBack(e.children)
        }  else {
          e.menuId = e.id // id转换
        }
      })
    },
    menuRightLoad() {
      getSelectedMenu(this.projectId, this.userId).then(res => {
        this.menuSelectData = res.data.data
        this.$emit('selectData', this.selectData)
      })
    },
    menuFilterNode(value, data) {
      if (!value) return true
      return data.name.indexOf(value) !== -1
    },
    menuHandleNodeClick(node, isSelect) {
      console.log(this.$refs.tree.getHalfCheckedNodes())
      if (isSelect === true) {
        if (this.menuSelectData.indexOf(node) === -1) {
          this.menuSelectData.push(node)
        }
      } else
      if (isSelect === false) {
        this.menuSelectData.forEach((item, i) => {
          if (item.menuId === node.id) {
            this.menuSelectData.splice(i, 1)
          }
        })
      }
      this.$emit('selectData', this.menuSelectData)
    },
    // 右侧树删除--人员
    nodeRemove(node, data) {
      const parent = node.parent
      const children = parent.data.children || parent.data
      const index = children.findIndex(d => d.id === data.id)
      children.splice(index, 1)
      this.$refs.tree.setChecked(data.menuId, false)
      this.$emit('selectData', this.menuSelectData)
    },
    // 清空
    clear() {
      this.menuSelectData = []
      this.$emit('selectData', this.menuSelectData)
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
