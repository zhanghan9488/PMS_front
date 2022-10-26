<template>
  <div class="divBox">
    <basic-container>
      <avue-crud :option="option"
                 :table-loading="loading"
                 :data="data"
                 :page.sync="page"
                 :permission="permissionList"
                 v-model="form"
                 ref="crud"
                 @search-change="searchChange"
                 @search-reset="searchReset"
                 @selection-change="selectionChange"
                 @current-change="currentChange"
                 @size-change="sizeChange"
                 @refresh-change="refreshChange"
                 @on-load="onLoad">
        <template slot-scope="{row,index}" slot="menu" >
          <el-button type="text" size="small" v-if="permission.personnelProfileDetails_viewHistory" @click="lookHistory(row)">
            查看历史
          </el-button>
        </template>
      </avue-crud>
    </basic-container>
    <!--人员信息查看-->
    <el-dialog
      width="80%"
      top="0"
      v-dialogDrag
      :visible.sync="detailBox"
      title="人员档案详情"
      append-to-body
      :close-on-click-modal="false"
      class="avue-dialog avue-dialog--top"
      @opened="dialogOpened"
    >
      <personnel-profile-details-info ref="personneldetails" :user-id="id"/>

    </el-dialog>
  </div>

</template>

<script>
  import {getList} from "@/api/personnelProfile/personnelProfileDetails";
  import option from "@/const/personnelProfile/personnelProfileDetails";
  import {mapGetters} from "vuex";
  import PersonnelProfileDetailsInfo from '@/views/personnelProfile/personnelProfileDetailsInfo.vue'

  export default {
    name: 'personnelProfileDetails',
    components: { PersonnelProfileDetailsInfo },
    data() {
      return {
        form: {},
        query: {},
        loading: true,
        page: {
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        selectionList: [],
        option: option,
        data:[],
        // 人员档案详情弹窗
        detailBox: false,
        id:'',
      };
    },
    computed: {
      ...mapGetters(["permission"]),
      permissionList() {
        return {
          viewHistoryBtn: this.vaildData(this.permission.personnelProfileDetails_viewHistory, false),
          addBtn: this.vaildData(this.permission.personnelProfileDetails_add, false),
          viewBtn: this.vaildData(this.permission.personnelProfileDetails_view, false),
          delBtn: this.vaildData(this.permission.personnelProfileDetails_delete, false),
          editBtn: this.vaildData(this.permission.personnelProfileDetails_edit, false)
        };
      },
      ids() {
        let ids = [];
        this.selectionList.forEach(ele => {
          ids.push(ele.id);
        });
        return ids.join(",");
      }
    },
    watch: {

    },
    mounted() {

    },
    methods: {
      //点击 查看历史 按钮
      lookHistory(row) {
        this.id = row.id;
        console.log('档案详情id值为=》',this.id);
        this.detailBox = true;
      },
      dialogOpened() {
        this.$refs.personneldetails.getPersonnelDetails();
        this.$refs.personneldetails.getProjectDetails();
      },

      searchReset() {
        this.query = {};
        this.onLoad(this.page);
      },
      searchChange(params, done) {
        this.query = params;
        this.page.currentPage = 1;
        this.onLoad(this.page, params);
        done();
      },
      selectionChange(list) {
        this.selectionList = list;
      },
      selectionClear() {
        this.selectionList = [];
        this.$refs.crud.toggleSelection();
      },
      currentChange(currentPage){
        this.page.currentPage = currentPage;
      },
      sizeChange(pageSize){
        this.page.pageSize = pageSize;
      },
      refreshChange() {
        this.onLoad(this.page, this.query);
      },
      onLoad(page, params = {}) {
        this.loading = true;
        getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data;
          this.page.total = data.total;
          // console.log(data.records);
          this.data = data.records;
          this.loading = false;
          this.selectionClear();
        });
      }
    }
  };
</script>

<style scoped>

</style>
