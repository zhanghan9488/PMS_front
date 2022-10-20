<template>
  <div>
    <el-row>
      <el-col :span="24">
        <third-register/>
      </el-col>
    </el-row>
    <el-row>
      <basic-container/>
    </el-row>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Wel',
  data() {
    return {
      activeNames: ['1', '2', '3', '5'],
      logActiveNames: ['28']
    }
  },
  computed: {
    ...mapGetters(['userInfo'])
  },
  methods: {
    handleChange(val) {
      window.console.log(val)
    }
  }
}
</script>

<style>
  .el-font-size {
    font-size: 14px;
  }
</style>

