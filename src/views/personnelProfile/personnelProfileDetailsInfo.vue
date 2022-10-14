<template>
  <basic-container>
    <div class="div-top">
      <div class="div-top-left">
        <div class="info-img">
          <!--          <img :src="details.img" alt="头像">-->
          <img :src="details.avatar" alt="头像">
        </div>
        <div class="info-div">
          <p>{{ details.name }} <span> &nbsp;&nbsp;&nbsp;&nbsp;</span>{{ details.sexName }}</p>
          <p>身份证号：{{ details.identityCode }}</p>
          <p>联系方式：{{ details.phone }}</p>
          <p>入职日期：{{ details.entryDate }}</p>
        </div>
      </div>
      <div class="div-top-right">
        <avue-form :option="optionForm" :value="details"/>
      </div>
    </div>
    <div class="div-box">
      <div class="div-box-title">
        项目概括
      </div>
      <div class="div-box-table">
        <avue-crud
          ref="crud"
          :option="option"
          :table-loading="loading"
          :data="data"
          :page.sync="page"
          :permission="permissionList"
          v-model="form"
          @search-change="searchChange"
          @search-reset="searchReset"
          @selection-change="selectionChange"
          @current-change="currentChange"
          @size-change="sizeChange"
          @refresh-change="refreshChange"
          @on-load="onLoad"/>
      </div>
    </div>
  </basic-container>
</template>

<script>
import { getList, getDetail, getDetailProjectSub } from '@/api/personnelProfile/personnelProfileDetails'
import option from '@/const/personnelProfile/personnelProfileDetailsInfo'
import { removeFileRecord } from '@/api/common'
import { mapGetters } from 'vuex'

export default {
  props: {
    userId: {
      type: [Number, String],
      default: () => 0
    }
  },
  data() {
    return {
      form: {},
      query: {},
      // loading: true,
      loading: false,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      selectionList: [],
      option: option,
      data: [],
      details: {
        img: '../../../public/img/mock/card/card-4.jpg',
        name: '祝福君',
        sex: '男',
        idCard: '370999919191100101',
        mobile: '15789900022',
        employmentDate: '2022-09-01 09:00',
        department: '部门1',
        personnelRole: '角色',
        language: '汉语',
        territory: '所属地',
        excellentSkills: '擅长技能1'
      },
      optionForm: {
        height: 'auto',
        // calcHeight: 30,
        tip: false,
        span: 12,
        // disabled:true,
        readonly: true,
        menuBtn: false,
        column: [
          {
            label: '所在部门',
            prop: 'deptName',
            type: 'input'
          },
          {
            label: '人员角色',
            prop: 'roleName',
            type: 'input'
          },
          {
            label: '擅长语言',
            prop: 'developLanguage',
            type: 'input'
          },
          {
            label: '所属地',
            prop: 'address',
            type: 'input'
          },
          {
            label: '擅长技能',
            prop: 'expertSkill',
            type: 'input',
            span: 24
          }
        ]
      }
    }
  },
  computed: {
    ...mapGetters(['permission']),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.material_add, false),
        viewBtn: this.vaildData(this.permission.material_view, false),
        delBtn: this.vaildData(this.permission.material_delete, false),
        editBtn: this.vaildData(this.permission.material_edit, false)
      }
    },
    ids() {
      const ids = []
      this.selectionList.forEach(ele => {
        ids.push(ele.id)
      })
      return ids.join(',')
    }
  },
  watch: {

  },
  mounted() {
    // this.getPersonnelDetails()\
    // this.getProjectDetails()
  },
  methods: {
    // 获取个人档案基本信息
    getPersonnelDetails() {
      getDetail(this.userId).then(res => {
        if (res.data.code === 200) {
          this.details = res.data.data
        }
      })
    },
    // 获取个人档案项目信息
    getProjectDetails() {
      getDetailProjectSub(Object.assign({ userId: this.userId }, this.query)).then(res => {
        if (res.data.code === 200) {
          this.data = res.data.data
        }
      })
    },
    searchReset() {
      this.query = {}
      this.onLoad(this.page)
    },
    searchChange(params, done) {
      this.query = params
      this.page.currentPage = 1
      this.onLoad(this.page, params)
      done()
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
      /* this.loading = true;
        getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data;
          this.page.total = data.total;
          // console.log(data.records);
          this.data = data.records;
          this.loading = false;
          this.selectionClear();
        });*/
    }
  }
}
</script>

<style  scoped >
  .div-top {
    width: 100%;
    overflow: hidden;
    box-sizing: border-box;
    border: 1px solid #eeeeee;
    padding: 10px;
    margin-bottom:20px;
  }
  .div-top .div-top-left {
    width: 46%;
    display: flex;
    float: left;
    align-items: center;
  }
  .div-top .div-top-left .info-img {
    width: 120px;
    height: 150px;
    border: 1px solid #eeeeee;
    overflow: hidden;
    margin-right: 15px;
  }
  .div-top .div-top-left .info-img img {
    width: 100%;
  }
  .div-top .div-top-left .info-div {
    flex:1;
  }
  .div-top .div-top-left .info-div p {
    font-size: 14px;
  }
  .div-top .div-top-right {
    width: 50%;
    float: right;
    display: inline-block;
  }
  .div-box {
    width: 100%;
    overflow: hidden;
    box-sizing: border-box;
    border: 1px solid #eeeeee;
  }
  .div-box .div-box-title {
    height: 40px;
    font-size: 16px;
    font-weight: bolder;
    line-height: 40px;
    padding-left: 15px;
    border-bottom: 1px solid #eeeeee;
  }
  .div-box .div-box-table {
    padding: 10px;
  }
</style>
