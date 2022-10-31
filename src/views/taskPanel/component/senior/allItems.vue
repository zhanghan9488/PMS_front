<template>
    <div>
      <ul class="infinite-list" v-infinite-scroll="load" style="overflow:auto">
        <li v-for="(item, index) in projectOption" class="infinite-list-item" >
          <el-descriptions direction="vertical" :column="7" size="medium" border>
            <el-descriptions-item>
              <i v-if="item.starTarget === 1" class="el-icon-star-off" @click="handleStar(item)"></i>
              <i v-else class="el-icon-star-on" @click="handleStar(item)"></i>
            </el-descriptions-item>
            <el-descriptions-item label="项目名称">
              <el-tooltip  class="item" effect="dark" :content="item.projectName" placement="top-start">
                <span>{{ item.projectName.substring(0,6)}}</span>
              </el-tooltip></el-descriptions-item>
            <el-descriptions-item label="计划开始时间">{{item.planStart}}</el-descriptions-item>
            <el-descriptions-item label="计划结束时间">{{item.planEnd}}</el-descriptions-item>
            <el-descriptions-item label="项目经理">{{item.projectManagerName}}</el-descriptions-item>
            <el-descriptions-item label="项目状态">{{item.projectStateName}}</el-descriptions-item>
            <el-descriptions-item label="完成度">
              <el-progress :percentage="(item.progressRate) * 100"></el-progress>
            </el-descriptions-item>
          </el-descriptions>
        </li>
      </ul>
      <el-pagination
        style="padding-left: 70%"
        v-show="total>0"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="queryParams.current"
        :page-sizes="[8,15,20,50]"
        :page-size="queryParams.size"
        :total="total"
        layout="total, sizes, prev, pager, next"
      >
      </el-pagination>

    </div>
</template>

<script>
import { getAllProjectList, getSetStar} from "../../../../api/taskPanel/senior";

export default {
        name: "allItems",
      data() {
          return {
            msg: '所有项目',
            total: 0,
            queryParams: {
              size: 8,
              current: 1,
              projectName: '',
            },
            projectOption: []
          }
      },
      methods: {
        load() {
          getAllProjectList(this.queryParams).then(res =>{
            const data = res.data.data
            this.projectOption = data.records
            this.total = data.total
          })
        },
        handleSizeChange(val) {
          this.queryParams.size = val
          this.load()
        },
        handleCurrentChange(val) {
          this.queryParams.current = val
          this.load()
        },
        handleStar(item) {
          const text = item.starTarget === 1 ? '设置' : '取消'
          this.$confirm('确定要'+ text+ '星标项目吗?', '警告', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(function() {
            if (text === '设置') {
              return getSetStar({id: item.id,starTarget: 0})
            } else {
              return getSetStar({id: item.id,starTarget: 1})
            }
          }).then(res => {
            this.$message({
              type: 'success',
              message: text + '成功!'
            })
            this.$bus.$emit("sendEvent",text);
            this.load()
          }).catch(function() {
            item.starTarget = item.starTarget === 0 ? 1 : 0
          })

        }
      }
    }
</script>

<style scoped lang="scss">
 .infinite-list {
    height: 300px;
  }
  .infinite-list-item {
    list-style-type: none;
    padding-top: 25px;
    padding-left: 0;
  }
 .mylabel {
    font-size: 20px !important;

  }
</style>
