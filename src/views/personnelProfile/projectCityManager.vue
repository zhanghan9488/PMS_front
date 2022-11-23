<template>
  <basic-container>
    <avue-crud
      :option="option"
      :table-loading="loading"
      :data="data"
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
      @on-load="onLoad"
      :span-method="spanMethod"
    >
      <!-- <template slot="menuLeft">
        <el-button
          type="danger"
          size="small"
          icon="el-icon-delete"
          plain
          v-if="permission.projectCityManager_delete"
          @click="handleDelete"
          >删 除
        </el-button>
      </template> -->

      <template slot-scope="{ type, size, row }" slot="menu">
        <el-button
          :size="size"
          :type="type"
          @click="setUp(row)"
          >设置</el-button
        >
      </template>
    </avue-crud>
    <el-dialog
        v-dialogDrag
        :visible.sync="personnelBox"
        title="选择成员"
        append-to-body
        destroy-on-close
        :close-on-click-modal="false"
        class="avue-dialog"
        @opened="personDialogOpened"
      >
        <city-addition ref="personnel" @selectData="getSelectData"/>
        <div class="avue-dialog__footer">
          <el-button size="mini" @click="personnelBox=false">取 消</el-button>
          <el-button size="mini" type="primary" @click="submitPersonnel">确 定</el-button>
        </div>
      </el-dialog>
  </basic-container>
</template>

<script>
import {
  getList,
  getDetail,
  add,
  update,
  remove,
  getDetailSave,
  getSelectedCity,
  getCityTree
} from "@/api/projectcitymanager/projectCityManager";
import option from "@/const/projectcitymanager/projectCityManager";
import CityAddition from '../projectInforManage/components/cityAddition.vue'
// import JurisdictionMenu from '../projectInforManage/components/jurisdictionMenu.vue'
import { mapGetters } from "vuex";

export default {
  name: 'projectCityManager',
  components: { CityAddition},
  data() {
    return {
      //设置弹窗
      personnelBox: false,
      selectData: [],
      form: {},
      query: {},
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      selectionList: [],
      option: option,
      data: [],
      selectedCityKey:'',
      selectedCityValue:'',
      spanArrz: [],
      key: 'cityValue'
    };
  },
  computed: {
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.projectCityManager_add, false),
        viewBtn: this.vaildData(this.permission.projectCityManager_view, false),
        delBtn: this.vaildData(
          this.permission.projectCityManager_delete,
          false
        ),
        editBtn: this.vaildData(this.permission.projectCityManager_edit, false),
      };
    },
    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
  },
  methods: {
    rowspan() {
       this.spanArr=[];
       this.position=0;
       this.data.forEach((item,index)=>{
         if(index===0){
           this.spanArr.push(1)
           this.position=0;
         }else{
           if(this.data[index][this.key]===this.data[index-1][this.key]){
             this.spanArr[this.position] +=1;
             this.spanArr.push(0)
           }else{
             this.spanArr.push(1)
             this.position=index
           }
         }
       })
      },
    // 合并单元格
    spanMethod({ row, column, rowIndex, columnIndex }) {
      if(column.property==[this.key] || columnIndex === 0){
          const _row=this.spanArr[rowIndex];
          const _col=_row>0?1:0;
          return {
            rowspan:_row,
            colspan:_col
          }
        }
    },
    submitPersonnel() {
      let saveData = []
      this.selectData.forEach(item => {
        let obj = {
          cityKey: this.selectedCityKey,
          cityValue: this.selectedCityValue,
          managerId: item.id
        }
        saveData.push(obj)
      })
      getDetailSave(saveData).then(res => {
        if (res.data.success === true) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          this.personnelBox = false
          this.onLoad(this.page)
        }
      })
    },
    setUp(row){
      this.personnelBox=true;
      this.selectedCityKey = row.cityKey;
      this.selectedCityValue = row.cityValue;
    },


    personDialogOpened() {
      this.$refs.personnel.treeLeftLoad(this.selectedCityKey);
      this.$refs.personnel.treeRightLoad(this.selectedCityKey);
    },
    getSelectData(data) {
      this.selectData = data
    },
    rowSave(row, done, loading) {
      add(row).then(
        () => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          done();
        },
        (error) => {
          loading();
          window.console.log(error);
        }
      );
    },
    rowUpdate(row, index, done, loading) {
      update(row).then(
        () => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          done();
        },
        (error) => {
          loading();
          console.log(error);
        }
      );
    },
    rowDel(row) {
      this.$confirm("确定将选择数据删除?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return remove(row.id);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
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
        type: "warning",
      })
        .then(() => {
          return remove(this.ids);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          this.$refs.crud.toggleSelection();
        });
    },
    beforeOpen(done, type) {
      if (["edit", "view"].includes(type)) {
        getDetail(this.form.id).then((res) => {
          this.form = res.data.data;
        });
      }
      done();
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
    currentChange(currentPage) {
      this.page.currentPage = currentPage;
    },
    sizeChange(pageSize) {
      this.page.pageSize = pageSize;
    },
    refreshChange() {
      this.onLoad(this.page, this.query);
    },
    onLoad(page, params = {}) {
      this.loading = true;
      getList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
        this.rowspan()
      });
    },
  },
};
</script>

<style>
</style>
