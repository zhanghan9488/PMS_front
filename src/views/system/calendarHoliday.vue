<template>
  <div class="calendar">

    <el-button type="primary" @click="dialogFormVisible = true">设置</el-button>
    <el-dialog title="日期设置" :visible.sync="dialogFormVisible" append-to-body="true">
      <avue-form v-model="setup" :data="setupData" :option="setupOption"></avue-form>
      <div class="avue-dialog__footer">
        <el-button size="mini" @click="dialogFormVisible=false">取 消</el-button>
        <el-button size="mini" type="primary" @click="submitExamine">确 定</el-button>
      </div>
    </el-dialog> 
    <el-calendar v-model="currentDate" v-if="dateList.length">
      <template slot="dateCell" slot-scope="{date, data}">
        <template>
          <div :class="weekItem(data) ? 'calendar-inner week' : 'calendar-inner'"
            @click="changeCalendar(isDate(data), data)">
            <div class="date-item">
              <div>
                {{ data.day.split('-').slice(1).join('-') }}
              </div>
              <div>
                {{ initDate(data).holidayName }}
              </div>
            </div>
            <!-- <div v-if="isDate(data).isShow" :class="isDate(data).data.state=== '0' ? 'tag-item green':'tag-item red'"></div> -->
          </div>
        </template>
      </template>
    </el-calendar>
  </div>
</template>
  
<script>
import { getList,getSetup,getIndependent} from '../../api/system/calendarHoliday'
export default {
  name: 'calendarHoliday',
  data() {
    return {
      setupOption:{
        span:12,
        submitBtn:false,
        emptyBtn:false,
        column:[
          {
            label:'工作日设定',
            prop:'isHoliday',
            type:'select',
            row:true,
            dicUrl:'/api/blade-system/dict/dictionary?code=is_holiday',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
          }, {
            label:'开始日期',
            prop:'startDate',
            type:'date',
            row:true,
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
          }, {
            label:'结束日期',
            prop:'endDate',
            type:'date',
            row:true,
            format: 'yyyy-MM-dd',
            valueFormat: 'yyyy-MM-dd',
          }, {
            label:'备注',
            prop:'holidayName',
            row:true,
            type:'textarea',
            minRows:3,
            maxRows:5
          },
        ]
      },
      setupData:[],
      dialogFormVisible: false,
      // form: {
      //   name: '',
      //   region: '',
      //   date1: '',
      //   date2: '',
      //   delivery: false,
      //   type: [],
      //   resource: '',
      //   desc: ''
      // },
      // formLabelWidth: '120px',
      currentDate: null,
      examineForm:{},
      dateList: [],
      setup:{}
    }
  },
  mounted() {
    this.getDateList()
  },
  methods: {
    //确定按钮
    submitExamine() {
    // debugger      
    const setObj={
        isHoliday:this.setup.isHoliday,
        startDate:this.setup.startDate,
        endDate:this.setup.endDate,
        holidayName:this.setup.holidayName
      }
      getSetup(setObj).then(() => {

        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        this.dialogFormVisible = false
        this.getDateList()
      }, error => {
        window.console.log(error)
      })
    },
    //根据传入数据筛选天
    initDate(date) {
      let id = date.day.split('-').join('')
      // debugger
      let obj = {}
      this.dateList.forEach(item => {
        if (item.id === id) {
          obj = item
        }
      })
      return obj
    },
    // 周末致灰
    weekItem(date) {
      let dateNumber = new Date(date.day).getDay()
      return (dateNumber === 6 || dateNumber === 0)
    },
    getDateList() {
      getList({ pmsYear: 2022, pmsMonth: 12 }).then(res => {
        this.dateList = res.data.data
      })
    },
    isDate(data) {
      let obj = {
        isShow: false,
        data: {}
      }
      // console.log(dateData)
      this.dateData.forEach(item => {
        if (item.stateTime.split(' ')[0] === data.day) {
          obj.isShow = true
          obj.data = item
        }
      })
      return obj
    },
    changeCalendar({ isShow, data }, datas) {
      if (isShow) {
      this.getInfo(data.id)
      console.log(isShow,data)
      this.detail.stateTime = data.stateTime;
      }
      let id = this.$route.query.id
      this.year = new Date(datas.day).getFullYear()
      this.month = new Date(datas.day).getMonth() + 1
      this.getInfo(id, datas.day)
    },
    getDayMsg(day) {
      console.log('日期信息', day)
    },
  },
}
</script>
  
<style>
.zbox {
  width: 324px;
  height: 484px;
}

.calendar-inner {
  height: 100%;
}

.date-item {
  height: 100%;
}

.date-item div {
  text-align: center;
}

.date-item:first-child {
  line-height: 30px;
}

.week {
  background: #eee;
}
</style>