<template>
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
        <el-button type="text" size="small" @click="lookHistory(row)">
          查看历史
        </el-button>
        <el-button type="text" size="small" @click="lookHistory1(row)">
          测试
        </el-button>
      </template>
    </avue-crud>
  </basic-container>
</template>

<script>
  import {getList, getDetail} from "@/api/personnelProfile/personnelProfileDetails";
  import option from "@/const/personnelProfile/personnelProfileDetails";
  import { removeFileRecord } from "@/api/common";
  import {mapGetters} from "vuex";

  export default {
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
        data:[
          {
            id:1,
            name:'测试'
          }
        ],
      };
    },
    computed: {
      ...mapGetters(["permission"]),
      permissionList() {
        return {
          addBtn: this.vaildData(this.permission.material_add, false),
          viewBtn: this.vaildData(this.permission.material_view, false),
          delBtn: this.vaildData(this.permission.material_delete, false),
          editBtn: this.vaildData(this.permission.material_edit, false)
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

      //查看历史
      lookHistory(row) {
        this.$router.push({path: '/personnelProfile/personnelProfileDetailsInfo'})
      },
      lookHistory1(row) {
        this.$router.push({path: '/personnelProfile/oss'})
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
        /*this.loading = true;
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
  };
</script>

<style>
</style>
