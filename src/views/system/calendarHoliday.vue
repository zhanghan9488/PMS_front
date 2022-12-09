<template>
     <div class="calendar">
              <el-calendar  v-model="currentDate">
                <template
                  slot="dateCell"
                  slot-scope="{date, data}">
                  <template>
                    <div class="calendar-inner" @click="changeCalendar(isDate(data), data)">
                      <p class="date-item">
                        {{ data.day.split('-').slice(1).join('-') }}
                      </p>
                      <!-- <div v-if="isDate(data).isShow" :class="isDate(data).data.state=== '0' ? 'tag-item green':'tag-item red'"></div> -->
                    </div>
                  </template>
                </template>
              </el-calendar>
            </div>
  </template>
  
  <script>
//   import zpCalendar from '../packages/index'
  // import zpCalendar from 'zp-calendar'
  export default {
    name: 'App',
    // components: { zpCalendar },
    data() {
        return {
         currentDate:null,
            
        }
    },
    methods: {
        isDate(data) {
        let obj = {
          isShow: false,
          data: {}
        }
        this.dateData.forEach(item => {
          if (item.stateTime.split(' ')[0]=== data.day) {
            obj.isShow = true
            obj.data = item
          }
        })
        return obj
      },
        changeCalendar({isShow, data}, datas){
        // if (isShow) {
          // this.getInfo(data.id)
          this.detail.stateTime = data.stateTime;
        // }
        let id = this.$route.query.id
        this.year = new Date(datas.day).getFullYear()
        this.month = new Date(datas.day).getMonth()+1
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
  </style>