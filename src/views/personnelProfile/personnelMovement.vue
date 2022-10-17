<template>
  <basic-container>
    <div class="config-div">
      <el-form :inline="true" :model="listQuery" :size="sizeForm"  >
        <el-form-item label="">
          <el-input v-model="listQuery.territory" class="input-width" placeholder="所属地"></el-input>
        </el-form-item>
        <el-form-item label="">
          <el-input v-model="listQuery.name" class="input-width" placeholder="人员姓名"></el-input>
        </el-form-item>
        <el-form-item label="">
          <el-date-picker
            v-model="listQuery.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            :picker-options="pickerOptions"

          >
          </el-date-picker>
        </el-form-item>
        <el-button
          type="primary"
          @click="handleSearchList()"
          icon="el-icon-search"
          :size="sizeForm">
          查询
        </el-button>
        <el-button
          type="primary"
          @click="resetSearch()"
          icon="el-icon-refresh-left"
          :size="sizeForm">
          重置
        </el-button>

      </el-form>
      <el-table
        ref="couponTable"
        :data="tableData"
        :cell-style="cellStyle"
        :span-method="objectSpanMethods"
        :size="sizeForm"
        style="width: 100%;"
        v-loading="listLoading"
        border>
        <el-table-column label="地区"  prop="region">
          <template slot-scope="scope">{{ scope.row.region }}</template>
        </el-table-column>
        <el-table-column label="类型"  prop="type">
          <template slot-scope="scope">{{ scope.row.type == 1?'员工':'合作' }}</template>
        </el-table-column>
        <el-table-column label="经验"  prop="experience">
          <template slot-scope="scope">{{ scope.row.experience }}</template>
        </el-table-column>
        <el-table-column label="ID"  prop="ID">
          <template slot-scope="scope">{{ scope.row.ID }}</template>
        </el-table-column>
        <el-table-column label="岗位"  prop="post">
          <template slot-scope="scope">{{ scope.row.post }}</template>
        </el-table-column>
        <el-table-column label="姓名"  prop="name">
          <template slot-scope="scope">{{ scope.row.name }}</template>
        </el-table-column>
        <el-table-column label="级别"  prop="level" align="center">
          <template slot-scope="scope">{{ scope.row.level }}</template>
        </el-table-column>
        <el-table-column :label="item.label" align="center"  v-for="item in colsOption" :key="item.label">
          <el-table-column
            v-for="children in item.mdate"
            :key="children.prop"
            :prop="children.prop"
            :label="children.label"
            align="center"
            width="40"
          />
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          layout="total, sizes,prev, pager, next,jumper"
          :current-page.sync="listQuery.page"
          :page-size="listQuery.pageSize"
          :page-sizes="[10,15,20]"
          :total="total">
        </el-pagination>
      </div>
    </div>
  </basic-container>
</template>

<script>
  import {mapGetters} from "vuex";
  import {getList} from "@/api/personnelProfile/personnelMovement";
  const defaultListQuery = {
    page: 1,
    pageSize: 10,
    name: null,
    territory: null,
    dateRange: [],
  };
  export default {
    data() {
      let that = this
      return {
        sizeForm: 'small',
        daySection:[],
        // 日期选择器做选择限定
        startDate: '',
        pickerOptions: {
          // onPick：选中日期时的回调函数，在这里对选中的日期进行处理{maxDate：后选中日期；minDate：第一个选中的日期}
          onPick: ({ maxDate, minDate }) => {
            that.startDate = minDate && minDate.getTime();
            if (maxDate) {
              // 选中后一个时，要把第一个的赋值清空
              that.startDate = '';
            }
          },
          disabledDate:(time) => {
            if((that.startDate)) {
              const curDate = that.startDate;
              const six = 180 * 24 * 3600 * 1000;// 6个月
              const sixMonths = curDate + six; // 开始时间+6个月
              return time.getTime() < curDate || time.getTime() > sixMonths;
            }
          }
        },
        listQuery: Object.assign({}, defaultListQuery),
        listLoading: false,
        total: 10,
        colors:['#9ab26a','#f0e0a5','#56b574','#a6c309','#5074db'],
        colsOption: [],
        //模拟数据
        dataResult:[
          {
            id:1,
            region:'济南',
            type: 1,
            experience: '5年',
            ID: '0009',
            post: '前端',
            name: '张三',
            level: 'S',
            task:[
              {taskId:'1',taskInfo:'项目qqq',startDate:'2022-09-09',endDate:'2022-09-12'},
              {taskId:'2',taskInfo:'项目www',startDate:'2022-09-13',endDate:'2022-10-21'},
            ],
          },
          {
            id:2,
            region:'济南1',
            type: 2,
            experience: '3年',
            ID: '0019',
            post: '后端',
            name: '里斯',
            level: 'A',
            task:[
              {taskId:'2',taskInfo:'项目www',startDate:'2022-09-18',endDate:'2022-09-29'},
              {taskId:'3',taskInfo:'项目eee',startDate:'2022-09-30',endDate:'2022-10-10'},
            ],
          },
        ],
        tableData: [],
        // 需要合并的行列信息 index必须是table表格对应的下标 不能随意修改
        mergeCols:[],
        // 用来记录每一个单元格的下标
        tableMergeIndex: [],
        itemList:[],//所有项目集合
        yearValue: '',
        monthValue: '',
        dateNum: 0,
      }
    },
    computed: {
      ...mapGetters(["permission"]),
      permissionList() {
        return {
          addBtn: this.vaildData(this.permission.personnelMovement_add, false),
          viewBtn: this.vaildData(this.permission.personnelMovement_view, false),
          delBtn: this.vaildData(this.permission.personnelMovement_delete, false),
          editBtn: this.vaildData(this.permission.personnelMovement_edit, false)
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
    created() {

    },
    mounted() {
      //模拟处理后台返回数据
      this.tableData = this.handleData(this.dataResult);
      console.log('this.tableData==>',this.tableData);

      // this.getList();
      this.getItemList();
      this.getNowDate();
    },
    methods:{
      //默认进入当前系统年月份
      getNowDate() {
        let that = this;
        let date = new Date();
        // let date1 = new Date();
        // console.log('date==>',date);
        let year = date.getFullYear();//当前系统年份
        let month = date.getMonth() < 10 ? '0'+date.getMonth() : date.getMonth();//当前系统月份
        let day = date.getDate() < 10 ? '0'+date.getDate() : date.getDate();//当前系统日
        let day_1 = '01';
        let startDate = `${year}-${month}-${day_1}`;
        console.log('startDate==>',startDate);

        let curDate = new Date();
        let y = curDate.getFullYear();
        let m = curDate.getMonth() + 2;
        if(m > 12) {
          m = 1;
          y++;
        }
        let monthLastDay = new Date(y,m,0).getDate();
        let m1 = m<10? '0' + m : m;
        let endDate = `${y}-${m1}-${monthLastDay}`;

        this.daySection[0] = startDate;
        this.daySection[1] = endDate;
        console.log('this.daySection==>',this.daySection);
        that.listQuery.dateRange = that.daySection;
        if(this.daySection) {
          this.pushDateDataFunction();
        }
      },

      // 点击查询按钮
      handleSearchList() {
        this.listQuery.page = 1;
        this.daySection = this.listQuery.dateRange;
        console.log('this.listQuery==>',this.listQuery);
        // this.getList();
        this.pushDateDataFunction();
      },
      //点击重置按钮
      resetSearch() {
        this.listQuery = Object.assign({}, defaultListQuery);
        this.getList();
      },
      //获取列表数据
      getList(){
        this.listLoading = true;
        this.tableData = [];
        console.log('this.listQuery===>', this.listQuery);
        getList(this.listQuery).then(response=>{
          // console.log(response.data.records);
          this.listLoading = false;
          this.total = response.data.total;
          this.dataResult = response.data.records;
          //处理返回的数据
          this.tableData = this.handleData(this.dataResult);
          console.log('this.tableData==>',this.tableData);

        })
          .catch(error => {
            // this.$message.error(error);
            this.listLoading = false;
          });
      },
      //处理后台返回数据
      handleData(data){
        let that = this;
        let list = data;
        let finalList = [];
        finalList = list.map((item,index)=>{
          // console.log('item.task==>',item.task);
          let allArr = [];
          item.task.map((li,i)=>{
            li.dateRangeArr = that.getAllDate(li.startDate,li.endDate);
            let aa = [];
            aa = li.dateRangeArr.map((lii,ii)=>{
              let liiHandle = 'd'+lii.slice(5,7)+'_'+lii.slice(8,10);
              // let liiHandle = lii.slice(5,7)+'-'+lii.slice(8,10);
              return {
                date: liiHandle,
                taskInfo: li.taskInfo,
              }
            });
            // console.log('aa==>',aa);
            allArr = allArr.concat(aa);
          });
          // console.log('allArr==>',allArr);
          item.allArr = allArr;
          // 数组转对象
          let obj = that.arrTransferObj(item.allArr, 'date', 'taskInfo')
          // console.log('obj==>',obj);
          let bb = item;
          let final = {...item,...obj};
          return final;
        });
        // console.log('list==>',finalList);
        return finalList;
      },
      /** 数组转对象
       * @param {Object} e 原始数组
       * @param {Object} key 键
       * @param {Object} val 值
       */
      arrTransferObj(e, key, val) {
        // 数组的reduce方法，使数组的obj初始值为{}，将数组中每一个对象所需的值，分别作为对象中的键与值
        return e.reduce((obj, item) => ((obj[item[key]] = item[val]), obj), {});
      },

      //获取两个日期时间段内日期
      getAllDate(value1, value2) {
        let arr=[];
        let getDate = function(str) {
          let tempDate = new Date();
          let list = str.split("-");
          tempDate.setFullYear(list[0]);
          tempDate.setMonth(list[1] - 1);
          tempDate.setDate(list[2]);
          return tempDate;
        }
        let date1 = getDate(value1);
        let date2 = getDate(value2);
        if (date1 > date2) {
          let tempDate = date1;
          date1 = date2;
          date2 = tempDate;
        }
        date1.setDate(date1.getDate());
        let dateArr = [];
        let i = 0;
        while (!(date1.getFullYear() == date2.getFullYear()
          && date1.getMonth() == date2.getMonth() && date1.getDate() == date2
            .getDate()))
        {

          let dayStr =date1.getDate().toString();
          if(dayStr.length ==1){
            dayStr="0"+dayStr;
          }
          let date1GetMonth = date1.getMonth() + 1;
          if(date1GetMonth < 10) date1GetMonth = '0' + date1GetMonth;
          dateArr[i] = date1.getFullYear() + "-" + date1GetMonth + "-"
            + dayStr;

          date1.setDate(date1.getDate() + 1);
          i++;
        }
        arr=dateArr;
        arr.push(value2)
        return arr;
      },

      //分页
      handleSizeChange(val) {
        this.listQuery.page = 1;
        this.listQuery.pageSize = val;
        this.getList();
      },
      handleCurrentChange(val) {
        this.listQuery.page = val;
        this.getList();
      },


      //数组依据 yearMonth 属性值分组
      handleSameTypeGroup(dataList, name = 'yearMonth') {
        let list = [] // 定义空数据用于存放同类type数据
        let obj = {} // 定义空对象用于获取同类type数据
        if (dataList.length > 0) {
          for (let item of dataList) {
            if (obj['group_' + item.yearMonth]) {
              obj['group_' + item.yearMonth].push(item);
            } else {
              obj['group_' + item.yearMonth] = [item]
            }
          }
          for (let key in obj) {
            list.push({
              label: obj[key][0].month,
              ['mdate']: obj[key]
            })
          }
        }
        return list;
      },
      //处理日期数据
      pushDateDataFunction(daySection1) {
        // this.daySection = daySection1;
        //模拟数据
        // this.daySection = ['2022-09-13','2022-12-13'];
        console.log('daySection==>',this.daySection);
        let daySection = this.daySection && this.getAllDate(this.daySection[0],this.daySection[1]);
        // console.log('daySection==>',daySection);
        daySection = daySection.map((item,index)=>{
          return {
            date: item,
            yearMonth: item.slice(0,7),
            month: item.slice(5,7) + '月',
            label: item.slice(8,10),
            prop:'d'+ item.slice(5,7) +'_' + item.slice(8,10),
          }
        });
        // console.log('daySection==>',daySection);
        let colsOption = this.handleSameTypeGroup(daySection);
        // console.log('colsOption==>',colsOption);
        this.colsOption = colsOption;

        let mergeCols = [];
        colsOption.forEach((item,index)=>{
          mergeCols.push(...item.mdate);
        });

        mergeCols = mergeCols.map((item,index)=>{
          return {
            index: index + 7,
            name: item.prop,
            label: item.label,
          }
        });
        this.mergeCols = mergeCols;
        // console.log('this.mergeCols==>',this.mergeCols);
        this.newTableMergeData();

      },
      //处理日期数据
      /*pushDateFunction() {
        let that = this;
        let allObj = [];
        for(let i = 0;i<3;i++){
          if(this.monthValue-1+i > 12) {
            this.yearValue +=1;
            this.monthValue = this.monthValue - 12;
          }
          let str = this.yearValue +'-'+ (this.monthValue-1+i);
          // console.log('str===>',str);

          let arr = this.days(this.yearValue,this.monthValue-1+i);//按日
          // let arr = this.weeks(1,str);//按周
          console.log('arr==>',arr);

          let mdateArr = [];
          arr.forEach(item=>{
            let month = this.monthValue-1+i;
            if(month<10) month = '0' + month;
            if(item<10) item = '0' + item;
            mdateArr.push({label:String(item),prop:'d'+ month +'_'+item});
            // mdateArr.push({label:month +'-'+item,prop:month +'-'+item});
          });
          let obj = {
            label:this.monthValue-1+i +'月',
            mdate:mdateArr,
          }
          // console.log('obj==>',obj);
          allObj.push(obj);
          this.colsOption = allObj;
        }
        console.log('allObj==>',allObj);

        let mergeCols = [];
        // let mdateArr = [];
        allObj.forEach((item,index)=>{
          mergeCols.push(...item.mdate);
        });

        mergeCols = mergeCols.map((item,index)=>{
          return {
            index: index + 7,
            name: item.prop,
            label: item.label,
          }
        });
        this.mergeCols = mergeCols;
        console.log('this.mergeCols==>',this.mergeCols);
        this.newTableMergeData();

      },*/

      //根据年月份获取该月份一共多少天
      days(yearValue,monthValue) {
        let day = new Date(yearValue, monthValue, 0);
        let days = day.getDate(); //总天数
        let arr = [];
        for(let i=0;i<days;i++){
          arr.push(i+1);
        }
        return arr;
      },
      //根据年月份获取该月份每周中任意一天的日,expectDay=1,获取周一；expectDay=0，获取周日
      weeks(expectDay, date) {
        date = new Date(date);
        expectDay = expectDay % 7;
        if (!expectDay) {
          expectDay = 0;
        }
        // find first expect day
        date.setDate(1);
        if (date.getDay() != expectDay) {
          date.setDate((expectDay + 7 - date.getDay()) % 7 + 1);
        }
        // record current month
        let month = date.getMonth();
        let arr = [];
        do {
          // push expect days
          arr.push(date.getDate());
          date.setDate(date.getDate() + 7);
          // keep month
        } while (date.getMonth() == month);
        return arr;
      },


      //设置单个单元格样式   行下标：rowIndex    列下标：columnIndex
      cellStyle({row,column,rowIndex,columnIndex}) {
        if (columnIndex > 6) {
          for(let i=0;i<this.itemList.length;i++){
            if(row[column.property] == this.itemList[i].name ){
              let str = `background-color:${this.itemList[i].color};color: #000;font-weight:bolder;`;
              return str;
            }
          }
        }
      },
      // newTableMergeData方法
      newTableMergeData() {
        for (let i = 0; i < this.tableData.length; i++) {
          for (let j = 0; j < this.mergeCols.length; j++) {
            // 初始化行、列坐标信息
            let rowIndex = 1;
            let columnIndex = 1;
            // debugger
            // 比较横坐标左方的第一个元素
            if (j > 0 && this.tableData[i][this.mergeCols[j]['name']] == this.tableData[i][this.mergeCols[j - 1]['name']]) {
              columnIndex = 0;
            }
            // 比较纵坐标上方的第一个元素
            /*if (i > 0 && this.tableData[i][this.mergeCols[j]['name']] == this.tableData[i - 1][this.mergeCols[j]['name']]) {
              rowIndex = 0;
            }*/
            // 比较横坐标右方元素
            if (columnIndex > 0) {
              columnIndex = this.onColIndex(this.tableData[i], j, j + 1, 1, this.mergeCols.length);
            }
            // 比较纵坐标下方元素
            /*if (rowIndex > 0) {
              // rowIndex = this.onRowIndex(this.tableData, i, i + 1, 1, this.mergeCols[j]['name']);
              rowIndex = 1;
            }*/
            let key = this.mergeCols[j]['index'] + '_' + i;
            this.tableMergeIndex[key] = [rowIndex, columnIndex];
          }
        }
      },
      /**
       * 计算列坐标信息
       * data 单元格所在行数据
       * index 当前下标
       * nextIndex 下一个元素坐标
       * count 相同内容的数量
       * maxLength 当前行的列总数
       */
      onColIndex(data, index, nextIndex, count, maxLength) {
        // 比较当前单元格中的数据与同一行之后的单元格是否相同
        if (nextIndex < maxLength && data[this.mergeCols[index]['name']] === data[this.mergeCols[nextIndex]['name']]) {
          return this.onColIndex(data, index, ++nextIndex, ++count, maxLength);
        }
        return count;
      },
      /**
       * 计算行坐标信息
       * data 表格总数据
       * index 当前下标
       * nextIndex 下一个元素坐标
       * count 相同内容的数量
       * name 数据的key
       */
      onRowIndex(data, index, nextIndex, count, name) {
        // 比较当前单元格中的数据与同一列之后的单元格是否相同
        if (nextIndex < data.length && data[index][name] === data[nextIndex][name]) {
          return this.onRowIndex(data, index, ++nextIndex, ++count, name);
        }
        return count;
      },

      objectSpanMethods({ row, column, rowIndex, columnIndex }) {
        let key = columnIndex + '_' + rowIndex;
        if (this.tableMergeIndex[key]) {
          return this.tableMergeIndex[key];
        }
      },

      //获取所有的项目
      getItemList() {
        let that = this;
        //模拟数据
        let itemList = [
          {id:1,name:'项目qqq'},
          {id:2,name:'项目www'},
          {id:3,name:'项目eee'},
          {id:4,name:'项目ddd'},
          {id:5,name:'项目1'},
          {id:6,name:'项目2'},
          {id:7,name:'项目3'},
        ];
        itemList = itemList.map((item,index)=>{
          let i = index % 5;
          return {
            id:item.id,
            name:item.name,
            color: that.colors[i],
          }
        });
        this.itemList = itemList;
        // console.log('this.itemList==>',this.itemList);
      },


      //合并表头
      handerMethod ({ row, column, rowIndex, columnIndex }) {
        console.log(row,column, rowIndex,columnIndex);
        if (row[0].level == 1) {
          //这里有个非常坑的bug 必须是row[0]=0 row[1]=2才会生效
          row[0].colSpan = 0
          row[1].colSpan = 2
          if (columnIndex === 0) {
            return { display: 'none' }
          }
        }
      },


    }
  };
</script>

<style lang="scss" scoped>
  .row-grey{
    background-color: red !important;
    color: #ffffff;
  }
  .pagination-container {
    display: inline-block;
    float: right;
    margin-top: 20px;
    margin-bottom: 20px;
  }

</style>
