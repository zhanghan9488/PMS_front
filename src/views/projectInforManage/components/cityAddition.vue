<template>
    <basic-container>
      <el-row :gutter="8">
        <el-col :span="12">
          <div class="box">
            <el-scrollbar>
              <basic-container>
                <el-input
                  v-model="filterText"
                  placeholder="输入部门或成员名称"/>
  
                <el-tree
                  ref="tree"
                  :data="treeLeftData"
                  :props="defaultProps"
                  :default-checked-keys="checkedKeys"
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
                  <span>已选 <strong> {{ selectData.length }}/30</strong></span>
                  <span style="float: right">
                  <el-button size="mini" type="text" style="padding-top: 0" @click="clear">清空</el-button></span>
                </div>
                <el-tree
                  ref="selecttree"
                  :data="selectData"
                  :props="defaultProps"
                  class="filter-tree"
                  default-expand-all
                  style="padding-top: 5px"
                  @node-drag-end="handleDragEnd"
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
  import { getCityTree, getSelectedCity } from '../../../api/projectcitymanager/projectCityManager'
  import { mapGetters } from 'vuex'
  export default {
    name: 'PersonnelAddition',
    data() {
      return {
        msg: '项目人员管理-新增成员',
        // 新增成员-左侧树形
        filterText: '',
        treeLeftData: [],
        defaultProps: {
          children: 'allUserList',
          label: 'name'
        },
        
        // 回显-左侧树
        checkedKeys: [],
        // 已选人员-右侧树
        selectData: []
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
      treeLeftLoad(selectedCityKey) {
        getCityTree(selectedCityKey).then(res => {
          this.treeLeftData = res.data.data
          this.treeLoopBack(this.treeLeftData)
        })
      },
      treeLoopBack(data) {
        data.forEach(e => {
          if (e.choose === '0') {
            this.checkedKeys.push(e.id) // 回显keys
          }
          if (e.allUserList !== undefined) {
            e.disabled = true
            this.treeLoopBack(e.allUserList)
          } else {
            // e.userId = e.id // id转换
            e.id = e.id // id转换

          }
        })
      },
      // 右侧树
      treeRightLoad(selectedCityKey) {
        getSelectedCity(selectedCityKey).then(res => {
          this.selectData = res.data.data
          this.$emit('selectData', this.selectData)
        })
      },
      filterNode(value, data) {
        if (!value) return true
        return data.name.indexOf(value) !== -1
      },
      // 点击左侧树checkbox时触发
      handleNodeClick(node, isSelect) {
        if(this.selectData.length > 30) {
          this.$message({
            type: 'warning',
            message: '项目人员不能超过30人!'
          })
          return
        }
        if (isSelect === true && node.allUserList === undefined) {
          if (this.selectData.indexOf(node) === -1) {
            this.selectData.push(node)
          }
        } else if (isSelect === false) {
          this.selectData.forEach((item, i) => {
            // if (item.userId === node.id) {
            //   this.selectData.splice(i, 1)
            // }
            if (item.id === node.id) {
              this.selectData.splice(i, 1)
            }
          })
        }
        this.$emit('selectData', this.selectData)
      },
      // 禁止拖拽进入其他节点
      handleDragEnd(node, noded) {
        if (noded.childNodes.length !== 0) {
          return
        }
      },
      // 右侧树删除--人员
      nodeRemove(node, data) {
        console.log(node,data);
        const parent = node.parent
        const children = parent.data.children || parent.data
        const index = children.findIndex(d => d.id === data.id)
        children.splice(index, 1)
        // this.$refs.tree.setChecked(data.userId, false)
        this.$refs.tree.setChecked(data.id, false)

        this.$emit('selectData', this.selectData)
      },
      // 清空
      clear() {
        this.clearCheck(this.selectData)
        this.selectData = []
        this.$emit('selectData', this.selectData)
      },
      clearCheck(data) {
        data.forEach(item => {
          this.$refs.tree.setChecked(item.id, false)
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
    .box {
      height: 450px;
    }
  </style>
