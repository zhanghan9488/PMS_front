<template>
  <div class="calendar">
  <basic-container>
    <el-button type="primary" @click="dialogFormVisible = true">设置</el-button>
    <el-dialog title="日期设置" :visible.sync="dialogFormVisible" append-to-body="true">
      <avue-form ref="form" v-model="setup" :data="setupData" :option="setupOption"></avue-form>
      <div class="avue-dialog__footer">
        <el-button size="mini" @click="dialogFormVisible=false">取 消</el-button>
        <el-button size="mini" type="primary" @click="submitExamine">确 定</el-button>
      </div>
    </el-dialog> 
    <el-dialog title="日期设置" :visible.sync="oneDayFormVisible" append-to-body="true">
      <avue-form v-model="oneDayForm" :option="oneDayOption"></avue-form>
      <div class="avue-dialog__footer">
        <el-button size="mini" @click="oneDayFormVisible=false">取 消</el-button>
        <el-button size="mini" type="primary" @click="oneDayExamine">确 定</el-button>
      </div>
    </el-dialog> 
    <el-calendar v-model="currentDate" v-if="dateList.length">
      <template slot="dateCell" slot-scope="{date, data}">
        <template>
          <div :class=" initDate(data).isHoliday ? 'calendar-inner week' : 'calendar-inner'"
            @dblclick="dblclick(data, initDate(data))">
            <div class="date-item div">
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
  </basic-container>
  </div>
</template>
  
<script>
import { getList,getSetup,getIndependent} from '../../api/system/calendarHoliday'
import {dateFormat} from '../../util/date'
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
            dicUrl:'/api/blade-system/dict/dictionary?code=work_day',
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
      oneDayOption: {
        span:12,
        submitBtn:false,
        emptyBtn:false,
        column:[
          {
            label:'工作日设定',
            prop:'isHoliday',
            type:'select',
            row:true,
            dicUrl:'/api/blade-system/dict/dictionary?code=work_day',
            props: {
              label: 'dictValue',
              value: 'dictKey'
            },
          }, {
            prop:'id',
            display:false,
            row:true,
          },
         
          {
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
      oneDayFormVisible: false,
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
      currentDate: new Date(),
      examineForm:{},
      dateList: [],
      setup:{},
      oneDayForm: {
        isHoliday: '',
        date: '',
        holidayName: ''
      },
    }
  },
  watch: {
    currentDate (value, oldVal) {
      let newValue = dateFormat(new Date(value), 'yyyy-MM')
      let newOldValue = dateFormat(new Date(oldVal), 'yyyy-MM')
      if (newValue !== newOldValue) {
        this.getDateList(newValue.split('-'))
      }
    }
  },
  mounted() {
    let date = dateFormat(new Date(this.currentDate), 'yyyy-MM')
    this.getDateList(date.split('-'))
  },
  methods: {
    // resetFields:function(){this.$refs.form.resetFields()},show:function
    oneDayExamine(){
      const oneObj={
        id:this.oneDayForm.id,
        isHoliday:this.oneDayForm.isHoliday,
        holidayName:this.oneDayForm.holidayName,
      }
      console.log(oneObj)
      getIndependent(oneObj).then(()=>{
        this.$message({
          type: 'success',
          message: '操作成功!'
        })
        this.oneDayFormVisible = false
        let date = dateFormat(new Date(this.currentDate), 'yyyy-MM')
        this.getDateList(date.split('-'))
        this.$refs.form.resetFields()
      }, error => {
        window.console.log(error)
      })
    },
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
        this.$refs.form.resetFields()
        this.dialogFormVisible = false
        let date = dateFormat(new Date(this.currentDate), 'yyyy-MM')
        this.getDateList(date.split('-'))
      }, error => {
        window.console.log(error)
      })
    },
    //根据传入数据筛选天
    initDate(date) {
      console.log(date)
      let id = date.day.split('-').join('')
      // debugger
      let obj = {}
      this.dateList.forEach(item => {
        if (item.id === id) {
          obj = item
        }
      })
      console.log(obj)
        return obj
   
      
    },
    // 周末致灰
    weekItem(date) {
     console.log('date',date.day + ' ' + '00:00:00')
      //let dateNumber = new Date(date.day).getDay()
      this.dateList.forEach(item =>{
        if(item.pmsDate == date.day + ' ' + '00:00:00'){
            // console.log('111111')
            return 1
     
        }
      })
      //return (dateNumber === 6 || dateNumber === 0)
    },
    getDateList(date) {
      getList({ pmsYear: date[0], pmsMonth: date[1] }).then(res => {
        this.dateList = res.data.data
      })
    },
    dblclick (data, itemDate) {
      this.oneDayForm.isHoliday = itemDate.isHoliday + ''
      this.oneDayForm.id = data.day.split('-').join('')
      this.oneDayForm.holidayName = itemDate.holidayName
      this.oneDayFormVisible = true
      console.log(this.oneDayForm)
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