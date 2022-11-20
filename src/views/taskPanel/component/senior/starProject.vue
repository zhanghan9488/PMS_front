<template>
  <div>
    <ul v-infinite-scroll="load" class="infinite-list" style="overflow:auto">
      <li v-for="(item, index) in projectOption" class="infinite-list-item">
        <el-row gutter="8px">
          <el-col :span="1">
            <span class="tag-split">|</span>
          </el-col>
          <el-col :span="6">
            <el-image :src="url" style="width: 25px; height: 25px" fit="fit"/>
            <el-tooltip :content="item.projectName" class="item" effect="dark" placement="top-start">
              <span class="nameClass">{{ item.projectName.substring(0,6) }}</span>
            </el-tooltip>
          </el-col>
          <el-col :span="15">
            <el-progress :percentage="parseInt((item.progressRate) * 100)"/>
          </el-col>
          <el-col :span="2">
            <strong v-if="item.starTarget === 1" class="el-icon-star-off" @click="handleStar(item)"/>
            <strong v-else class="el-icon-star-on" @click="handleStar(item)"/>
          </el-col>
        </el-row>
      </li>
    </ul>
  </div>

</template>

<script>
import { getStarProjectList, getSetStar } from '@/api/taskPanel/senior'
import projectImage from '../../../../../public/img/bg/project.png'

export default {
  name: 'StarProject',
  data() {
    return {
      msg: '星标项目',
      url: projectImage,
      projectOption: []
    }
  },
  mounted() {
    this.$bus.$on('sendEvent', (data) => {
      this.load()
    })
  },
  methods: {
    load() {
      getStarProjectList().then(res => {
        this.projectOption = res.data.data
      })
    },
    handleStar(item) {
      const text = item.starTarget === 1 ? '设置' : '取消'
      this.$confirm('确定要' + text + '星标项目吗?', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(function() {
        if (text === '设置') {
          return getSetStar({ id: item.id, starTarget: 0 })
        } else {
          return getSetStar({ id: item.id, starTarget: 1 })
        }
      }).then(res => {
        this.$message({
          type: 'success',
          message: text + '成功!'
        })
        this.load()
      }).catch(function() {
        item.starTarget = item.starTarget === 0 ? 1 : 0
      })
    }
  }
}
</script>

<style scoped>
  .tag-split {
    background-color:#3DACFE;
    color:#3DACFE;
  }
  .infinite-list-item {
    list-style-type: none;
    padding-top: 25px;
    padding-left: 0;
  }
.nameClass {
  display: inline;
  vertical-align:super;
  padding-left: 5px;
}
  .infinite-list {
    height: 250px;
  }
</style>
