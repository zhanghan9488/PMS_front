<template>
  <div>
    <el-row>
      <el-col :span="24">
        <third-register/>
      </el-col>
    </el-row>
    <el-row>
      <!-- 高管面板-----LeaderShip-->
      <template v-if="userInfo && ['LeaderShip'].includes(userInfo.role_name)">
        <seniorPanel ref="seniorPanel" />
      </template>
      <!--  项目经理---PM-->
      <template v-else-if="userInfo && ['PM'].includes(userInfo.role_name)">
        <projectManager ref="projectManager" />
      </template>
      <!--个人-----（研发人员，产品经理、测试人员）-->
      <template v-else-if="userInfo && ['Developer','ProductM','Tester'].includes(userInfo.role_name)">
        <personal ref="personal" />
      </template>
      <template v-else>

      </template>

    </el-row>
  </div>
</template>

<script>
  import personal from '../taskPanel/personal'
  import projectManager from '../taskPanel/projectManager'
  import seniorPanel from '../taskPanel/seniorPanel'
  import { mapGetters } from 'vuex'

export default {
  name: 'Wel',
  components: { personal,projectManager,seniorPanel },
  data() {
    return {
      roleName: '',//登陆的用户角色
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
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
}
</script>

<style>
  .el-font-size {
    font-size: 14px;
  }
</style>

