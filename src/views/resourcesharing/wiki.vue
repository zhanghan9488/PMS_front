<template>
    <basic-container>
      <avue-crud :option="option"
                 :table-loading="loading"
                 :data="data"
                 :search.sync="query"
                 :page.sync="page"
                 :permission="permissionList"
                 :before-open="beforeOpen"
                 v-model="form"
                 ref="crud"
                 @row-update="rowUpdate"
                 @row-save="rowSave"
                 @row-del="rowDel"
                 @search-change="searchChange"
                 @search-reset="searchReset"
                 @selection-change="selectionChange"
                 @current-change="currentChange"
                 @size-change="sizeChange"
                 @refresh-change="refreshChange"
                 @on-load="onLoad">
                 <template slot="menu" slot-scope="{ row, size, type, index }">
        <el-button :size="size" icon="el-icon-download" type="text" @click=" rowDownLoad(row)">下载</el-button>
     </template>
        <!-- <template slot="menuLeft">
          <el-button type="danger"
                     size="small"
                     icon="el-icon-delete"
                     plain
                     v-if="permission.projectInterested_delete"
                     @click="handleDelete">删 除
          </el-button>
        </template> -->
      </avue-crud>
    </basic-container>
  </template>
  <script>
    import {getList, getDetail, add, update, remove} from "../../api/resourcesharing/wiki";
    // import option from "@/const/projectinterested/projectInterested";
    import {mapGetters} from "vuex";
  
    export default {
      data() {
        return {
          form: {},
          query: { 
            pageId  : this.$store.getters.pageId
          },
          loading: true,
          page: {
            pageSize: 10,
            currentPage: 1,
            total: 0
          },
          selectionList: [],
          option:{
            height: 'calc(70vh)',
                tip: false,
                border: true,
                index: true,
                indexLabel: '序号',
                indexWidth: '80',
                defaultExpandAll: true,
                searchBtnText: '查询',
                searchBtnIcon: 'el-icon-search',
                emptyBtnText: '重置',
                emptyBtnIcon: 'el-icon-refresh-left',
                searchSize: 'mini',
                searchShow: true,
                searchMenuSpan: 6,
                align: 'center',
                addBtn: false,
               column:[
                {
                    label: '文档名称',
                    prop: 'title',
                    type: 'input',
                    search:true,
                    searchLabel:'',
                    searchLabelWidth:4,
                    searchPlaceholder:'文档名称'
                },
                {
                    label: '文档类型',
                    prop: 'mediaTyoe',
                    type: 'input'
                }
            ]
          },
          data: []
        };
      },
      computed: {
        ...mapGetters(["permission","pageId"]),
        ids() {
          let ids = [];
          this.selectionList.forEach(ele => {
            ids.push(ele.id);
          });
          return ids.join(",");
        },
        $route: function () {
      this.$store.dispatch('SetHide', true)
    },
      },
      watch: {
    pageId(val) {
      if (val) {
        this.query.pageId = val
        this.onLoad(this.page, this.query)
      }
    },
    '$route'() {
      console.log('route')
    }
  },
      methods: {
        rowSave(row, done, loading) {
          add(row).then(() => {
            this.onLoad(this.page);
            this.$message({
              type: "success",
              message: "操作成功!"
            });
            done();
          }, error => {
            loading();
            window.console.log(error);
          });
        },
        rowUpdate(row, index, done, loading) {
          update(row).then(() => {
            this.onLoad(this.page);
            this.$message({
              type: "success",
              message: "操作成功!"
            });
            done();
          }, error => {
            loading();
            console.log(error);
          });
        },
        rowDel(row) {
          this.$confirm("确定将选择数据删除?", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              return remove(row.id);
            })
            .then(() => {
              this.onLoad(this.page);
              this.$message({
                type: "success",
                message: "操作成功!"
              });
            });
        },
        handleDelete() {
          if (this.selectionList.length === 0) {
            this.$message.warning("请选择至少一条数据");
            return;
          }
          this.$confirm("确定将选择数据删除?", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              return remove(this.ids);
            })
            .then(() => {
              this.onLoad(this.page);
              this.$message({
                type: "success",
                message: "操作成功!"
              });
              this.$refs.crud.toggleSelection();
            });
        },
        beforeOpen(done, type) {
          if (["edit", "view"].includes(type)) {
            getDetail(this.form.id).then(res => {
              this.form = res.data.data;
            });
          }
          done();
        },
        searchReset() {
          this.query = {
        pageId: this.pageId
          };
          this.onLoad(this.page);
        },
        searchChange(params, done) {
          this.query = params;
          this.page.currentPage = 1;
          this.query.pageId = this.pageId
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
        //   console.log(this.query.pageId)
        //   if(this.query.pageId === undefined) {
        //   this.loading = false;
        //   return
        //  }
          this.loading = true;
          getList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
            const data = res.data.data;
            this.page.total = data.total;
            this.data = data.records;
            this.loading = false;
            
          });
        }
      }
    };
  </script>
  
  <style>
  </style>
  