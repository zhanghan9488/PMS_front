<template>
  <basic-container>
    <div class="config-div">
      <el-form :inline="true" :model="listQuery" :size="sizeForm"  >
        <el-form-item label="">
          <!--<el-input v-model="listQuery.affiliatingArea" class="input-width" placeholder="所属地"></el-input>-->
          <el-select v-model="listQuery.affiliatingArea" placeholder="请选择所属地市" clearable>
            <el-option
              v-for="item in dictData"
              :key="item.dictValue"
              :label="item.dictValue"
              :value="item.dictValue"/>
          </el-select>
        </el-form-item>
        <el-form-item label="">
          <el-input v-model="listQuery.realName" class="input-width" placeholder="人员姓名"></el-input>
        </el-form-item>
        <el-form-item label="">
          <el-date-picker
            v-model="daySection"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            :picker-options="pickerOptions"
            :clearable="false"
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
        height="calc(70vh)"
        v-loading="listLoading"
        border
        :default-sort = "{prop: 'date', order: 'descending'}"
      >
        <!--  静态基本信息-->
        <el-table-column fixed :label="item.label" v-for="item in staticCol" :key="item.label" :prop="item.prop" :width="item.width" :sortable="item.sortable">
          <template slot-scope="scope">{{ scope.row[item.prop] }}</template>
        </el-table-column>
        <!--  渲染日期-->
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
          :current-page.sync="listQuery.current"
          :page-size="listQuery.size"
          :page-sizes="[15,50,100,500]"
          :total="total">
        </el-pagination>
      </div>
    </div>
  </basic-container>
</template>

<script>
  import {mapGetters} from "vuex";
  import {getList,getItemList} from "@/api/personnelProfile/personnelMovement";
  import { getCityByManagerOption } from "../../api/projectProgress/workdailyall"

  const defaultListQuery = {
    current: 1,
    size: 500,
    realName: '',
    affiliatingArea: '',
    // dateRange: [],
    queryStartTime: '',
    queryEndTime: '',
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
        hisCityData: false,
        dictData: [],
        listLoading: false,
        total: 10,
        colors:['#9ab26a','#f0e0a5','#56b574','#a6c309','#5074db'],//项目背景颜色由几种颜色循环显示
        colsOption: [],
        dataResult:[],//后台返回数据
        tableData: [],//处理后的表格数据
        // 需要合并的行列信息 index必须是table表格对应的下标 不能随意修改
        mergeCols:[],
        // 用来记录每一个单元格的下标
        tableMergeIndex: [],
        itemList:[],//所有项目集合
        yearValue: '',
        monthValue: '',
        dateNum: 0,
        //表格中静态基本信息参数部分
        staticCol: [
          {id:1,label:'地区',prop:'affiliatingArea',width: 80, sortable: true},
          // {id:2,label:'类型',prop:'affiliating',width: 70, sortable: true},
          // {id:3,label:'经验',prop:'experience',width: 80},
          // {id:4,label:'ID',prop:'ID',width: 80},
          {id:5,label:'岗位',prop:'postName',width: 100, sortable: true},
          {id:6,label:'姓名',prop:'realName',width: 80, sortable: true},
        ],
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
      this.getNowDate();
    },
    mounted() {
      this.getCityOption()
      this.getItemList();
      this.$nextTick(()=>{
        //先获取到 该表格的宽度
        var widthKK =this.$refs.couponTable.bodyWidth
        //解决 scrollLeft  值赋不上值的问题
        setTimeout(()=>{
          this.$refs.couponTable.bodyWrapper.scrollLeft = 600 // 初始化滚动条定位到当天
        },1000)//必须是1000以上 才能生效
      })
    },
    methods:{
      getCityOption() {
        getCityByManagerOption().then(res => {
          this.dictData = res.data.data
          if(this.dictData.length > 0) {
            this.listQuery.affiliatingArea = this.dictData && this.dictData[0].dictValue
          }
          this.getList();
        })
      },
      //默认进入当前系统年月份
      getNowDate() {
        let that = this;
        let date = new Date();
        let year = date.getFullYear();//当前系统年份
        let month = date.getMonth() + 1 < 10 ? '0'+date.getMonth() + 1 : date.getMonth() + 1;//当前系统月份+1
        let day_1 = '01';
       //  let startDate = `${year}-${month}-${day_1}`; // 当月第一天
        let n = 15;
        let day = date.getDate();
        if(day <= n) {
          if(month > 1) {
            month = month - 1;
          } else {
            year = year - 1;
            month = 12;
          }
        }
        date.setDate(date.getDate() - n);
        year = date.getFullYear();
        month = date.getMonth() + 1;
        day = date.getDate();
        let startDate = year + "-" + (month < 10 ? ('0' + month) : month) + "-" + (day < 10 ? ('0' + day) : day); // 当月前n天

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
        that.listQuery.queryStartTime = startDate;
        that.listQuery.queryEndTime = endDate;
        if(this.daySection) {
          this.pushDateDataFunction();
        }
      },
      // 点击查询按钮
      handleSearchList() {
        this.listQuery.current = 1;
        this.getList();
        this.getItemList();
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
        this.listQuery.queryStartTime = this.daySection[0] + ' 00:00:00';
        this.listQuery.queryEndTime = this.daySection[1] + ' 23:00:00';
        getList(this.listQuery).then(response=>{
          this.listLoading = false;
          this.total = response.data.data.total;
          this.dataResult = response.data.data.records;
          let dataResult1 = JSON.parse(JSON.stringify(this.dataResult));
          //处理返回的数据
          this.tableData = this.handleData(dataResult1);
          if(this.tableData.length > 0 && this.mergeCols.length > 0) {
            this.newTableMergeData();
          }
        })
          .catch(error => {
            this.listLoading = false;
          });
      },
      //处理后台返回数据
      handleData(data){
        let that = this;
        let list = data;
        let finalList = [];
        finalList = list.map((item,index)=>{
          let allArr = [];
          item.projectTaskEntityList.map((li,i)=>{
            let planBeginTime = (li.planBeginTime && li.planBeginTime.slice(0,10)) || '';
            let planEndTime = (li.planEndTime && li.planEndTime.slice(0,10)) || '';
              li.dateRangeArr = that.getAllDate(planBeginTime,planEndTime);
              let aa = [];
              aa = li.dateRangeArr.map((lii,ii)=>{
                let liiHandle = 'd'+lii.slice(5,7)+'_'+lii.slice(8,10);
                return {
                  date: liiHandle,
                  projectShortName: li.projectShortName,
                }
              });
              allArr = allArr.concat(aa);
            // }

          });
          item.allArr = allArr;
          // 数组转对象
          let obj = that.arrTransferObj(item.allArr, 'date', 'projectShortName')
          let final = {...item,...obj};
          return final;
        });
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
          tempDate.setMonth(list[1] - 1, 1);  // setMonth(month, 1) 小于31天会顺延至下一个月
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
        this.listQuery.current = 1;
        this.listQuery.size = val;
        this.getList();
      },
      handleCurrentChange(val) {
        this.listQuery.current = val;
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
        let daySection = this.daySection && this.getAllDate(this.daySection[0],this.daySection[1]);
        daySection = daySection.map((item,index)=>{
          return {
            date: item,
            yearMonth: item.slice(0,7),
            month: item.slice(5,7) + '月',
            label: item.slice(8,10),
            prop:'d'+ item.slice(5,7) +'_' + item.slice(8,10),
          }
        });
        let colsOption = this.handleSameTypeGroup(daySection);//数组依据 yearMonth 属性值分组
        this.colsOption = colsOption;

        let mergeCols = [];
        colsOption.forEach((item,index)=>{
          mergeCols.push(...item.mdate);
        });

        mergeCols = mergeCols.map((item,index)=>{
          return {
            index: index + this.staticCol.length,
            name: item.prop,
            label: item.label,
          }
        });
        this.mergeCols = mergeCols;

      },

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
        if (columnIndex >= this.staticCol.length) {
          for(let i=0;i<this.itemList.length;i++){
            if(row[column.property] == this.itemList[i].projectShortName ){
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
            // 比较横坐标左方的第一个元素
            if (j > 0 && this.tableData[i][this.mergeCols[j]['name']] == this.tableData[i][this.mergeCols[j - 1]['name']]) {
              columnIndex = 0;
            }
            // 比较横坐标右方元素
            if (columnIndex > 0) {
              columnIndex = this.onColIndex(this.tableData[i], j, j + 1, 1, this.mergeCols.length);
            }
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
        let obj = {};
        obj.queryStartTime = this.daySection[0] + ' 00:00:00' || '';
        obj.queryEndTime = this.daySection[1] + ' 23:00:00' || '';
        getItemList(obj).then(response=>{
          let itemList = response.data.data;
          itemList = itemList.map((item,index)=>{
            let i = index % 5;
            return {
              projectId:item.id,
              projectShortName:item.projectShortName,
              color: that.colors[i],
            }
          });
          this.itemList = itemList;
        }).catch(error => {
            this.$message.error(error);
          });

      },


      //合并表头（暂无用）
      handerMethod ({ row, column, rowIndex, columnIndex }) {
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
    /*color: #9ab26a;*/
  }
  .pagination-container {
    display: inline-block;
    float: right;
    margin-top: 20px;
    margin-bottom: 20px;
  }
  /deep/ .el-table {
    .version-table th {
      background-color:#797979;
      .cell {
        color:#fff;
      }
    }
    .even-row {
      background-color: #fff;
    }
    .odd-row {
      background-color: rgba(76, 75, 75, 0.04);
    }
    .red {
      color:#ed5327;
    }
  }

</style>
