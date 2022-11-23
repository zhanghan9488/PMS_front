<template>
  <div style="display:flex; background-color: white;" >
    <div>
      <div style="margin-top:6.3px">
    </div>
    </div>
    <div  style="line-height:14px;width: 100%;  background-color: white; height: 800px;display: flex; overflow:auto;" id="scrollElement"  @scroll.passive="getScroll($event)">
      <div style="position:absolute">
          <el-row style="margin-top:10px;background-color: white;box-sizing : border-box;">
            <el-button type="primary" @click="projectTaskMaintain()"
              style="width:95px; position: sticky; left: 0; z-index: 60;" :plain="true">项目计划</el-button>
          </el-row>
        </div>
      <div style="margin-top: 6px; position: sticky; left: 0px; z-index: 40; background-color: #f8f8f8; height: 800px; margin-top: 56px;">
        <!-- 人员 -->
        <div v-for="(index,item) in webPeople" :key="index" style="width:100px;">
          <el-tag type="warning"
            style="width:110px;  text-align: center;font-size: 14px;height: 30px;background-color: #ffffff;font-weight: 600;padding-left: 23px; margin-left: -10px;color:#2183d8">
            {{index.postName}} 
            <span class="people-Title" :style="{width: scrollerWidth + 'px'}"></span>
          </el-tag>
          <div style="display:flex;flex-direction:column;" class="date">
            <div v-for="x in index.members"
              style="text-align:center;box-sizing : border-box; height: 30px;border-bottom: 1px solid #cbcbcb; font-size: 14px; line-height: 29px; background-color: #f8f8f8;">
              {{x.ownerName}}</div>
          </div>
        </div>
      </div>
      <div>
        <!-- 日期 -->
        <div style="height: 55px; background-color:white; position: sticky; top: 0; z-index: 50;">
          <div class="week" :style="{width: scrollerWidth + 'px'}">
            <div v-for="(item,index) in date.newArrN"
              style="width:30px; position: relative; height: 22px; text-align: center;line-height: 22px; box-sizing : border-box;  border-top: 0.5px solid #cbcbcb;border-left: 0.6px solid #cbcbcb;border-bottom: 0.5px solid #cbcbcb; margin-top: 33px;">
              <span v-if="item.dayOfWeek == 1" style="position:relative"><span
                  class="dateTitle">{{date.eveArr[index]}}</span><i class="headTitle" />一</span>
              <span v-if="item.dayOfWeek == 6">
                六</span>
              <span v-if="item.dayOfWeek == 2">
                <span v-if="index == 0"
                  style="position:absolute;top:-24px;left: 49px;width: 83px;">{{date.eveArr[0]}}</span>
                二</span>
              <span v-if="item.dayOfWeek == 3">
                <span v-if="index == 0" style="position:absolute;top:-23px;left:34px;width: 83px;">{{date.eveArr[0]}}</span>
                三</span>
              <span v-if="item.dayOfWeek == 4">
                <span v-if="index == 0" style="position:absolute;top:-24px;left:19px;width: 83px;">{{date.eveArr[0]}}</span>
                四</span>
              <span v-if="item.dayOfWeek == 5">
                <span v-if="index == 0"
                  style="position:absolute;top:-24px;left: 2px; width: 83px;">{{date.eveArr[0]}}</span>
                五</span>
              <span v-if="item.dayOfWeek == 7"> 日</span>
            </div>
          </div>
        </div>
        <div style="display:flex;position:relative; top: 0; float: left;">
          <div v-for="(n,index) in date.newArrN" :key="index">
            <div v-if="n.pmsDate == currentDate"
              class="today" :style="{height: bacy + 'px'}"></div>
              <div v-if="n.isHoliday == 1" class="isHoliday" :style="{height: bacy + 'px'}">
            </div>
            <div v-if="n.isHoliday == 0" style="width: 30px; height: 650px; float: left;opacity:0.3;"></div>
          </div>
        </div>
        <!-- 画布 -->
        <div id="my_map">
        </div>
      </div>
    </div>
    <!-- 弹窗 -->
    <el-dialog title="任务详情" :modal-append-to-body="false" :visible.sync="dialogVisible" width="30%"
      :before-close="handleClose">
      <el-form ref="form" :model="form" label-width="80px">
        <el-form-item label="任务名称">
          <el-input readonly v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="计划工数">
          <el-input readonly v-model="form.region"></el-input>
        </el-form-item>
        <el-form-item label="开始时间">
          <el-input readonly v-model="form.date1"></el-input>
        </el-form-item>
        <el-form-item label="结束时间">
          <el-input readonly v-model="form.date2"></el-input>
        </el-form-item>
        <el-form-item label="负责人">
          <el-input readonly v-model="form.resource"></el-input>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import "@antv/x6-vue-shape";
import { Graph, Cell, Node, Color, Dom } from '@antv/x6';
import {getPlannerList,getPeopleList,amendNode,getProjectDetail,getPlannerDate,getEndDate} from '@/api/projectInforManage/planner';
import insertCss from 'insert-css'
import { mapGetters } from 'vuex'
insertCss(`
  .x6-cell {
    cursor: default;
  }
  .x6-node .btn {
    cursor: pointer;
  }
`)
export default {
  data() {
    return {
      bb:300,
      nodeParent:'', //群组
      nodeAwait:[],//群组内的子节点
      isShow:true,
      scrollerWidth:'',
      bgHeight:'',
      canvasHeight:'',
      nodeLength:0, //统计待分配节点长度集合
      bacy:570,
      startx : '',
      starty : '',
      otherTask:[],
      num:1,
      otherPeo:[],
      nodebegin:'',
      nodeEnddate:'',
      targetId:'',
      nodeEndday:'',
      days:'',
      plprojectId:'',
      plnnownerId:'',
      coaxial:[],
      readonly:true,
      ppannerK:'',
      ppannerE:'',
      dialogVisible: false,
      ownerId:'',//负责人id
      id:'',
      ooo:[],
      currentDate:'',
      planBeginTime:'',//开始
      planEndTime:'',//结束
      taskNo:'',//上级id
      planDays:'',//天数
      plannerData:[],
      value1: '',
      xx:'',
      plannerStart:'',
      plannerEnd:'',
      noDispatchTask:'',
      query: {
        projectId: this.$store.getters.projectId
      },
      arrx:[],
      endy:[], //获取点击之后的同轴
      ceshi:[],
      datecoo: [],
      date: [],
      arrY: [],
      noPlans:[],
      dialogFormVisible: false,
      arryList: [],
      arrDate: [],
      nodey:[],
      form: {
        name: '',
        region: '', //gongshu
        date1: '',  //开始
        date2: '', //jieshu
        delivery: false,
        type: [],
        resource: '', //负责人
        desc: ''
      },
      list:[], //数据
      nodeData:{ 
      },
      formLabelWidth: '120px',
      webPeople: [],
      javaPeope:[],
      PM:[],
      PMM:[],
      input: '',
      grid: {
        // 网格设置
        size: 30, // 网格大小
        visible: true, // 渲染网格背景
        type: "mesh",
        args: {
          color: "#999",
          thickness: 1, // 网格线宽度/网格点大小
          factor: 10,
        },
      },
    }
  },
  mounted() {
    this.getPeopleList()  
    this.getPlannerList()
    this.date = this.getWeek('2022-09-03', '2022-11-11', 1)
    this.getDate()
    this.getCurrent()
    //滚动条
    window.addEventListener('scroll', this.handleScroll)
    // window.scrollTop(10000,10000)  不生效
    // this.$nextTick(() => {
    //     window.scrollTop(1000,1000) 不生效
    // });
    // this.$nextTick(() => {
    //   debugger
    // document.body.scrollTop(1000,1000)
    // });
    // this.$nextTick(()=>{
      // setTimeout(()=>{ this.$refs.ulScroll1.scrolltop=10},100) //距离左  横滚动条 不生效
  // })

    // var div = document.getElementById('data-list-content') //生效但是仅限竖向
    // div.scrollWidth = 200
    // this.getScroll()
    // this.$nextTick(()=>{
    //   this.getScroll()
    // })
    // setTimeout(()=>{ this.getScroll },1000) //生效 但是有bug
    // var div = document.getElementById('data-list-content') //生效但是仅限竖向
    // setTimeout(()=>{ div.scrollLeft = 200},100)  //生效但是有bug
    // setTimeout(()=>{console.log(this.nodeParent)},100) 
    // setTimeout(()=>{ console.log(this.nodeParent.position(300,100))},100)
    // this.$nextTick(()=>{
    //   console.log(his.nodeParent.position())
    // })

    // this.$refs.scroll_div.scrollLeft = this.$refs.scroll_div.scrollWidth 不生效
    // console.log(this.$refs)
    
    //document.getElementById('data-list-content').scrollWidth =  100; // 还是不生效
    // console.log(document.getElementById('data-list-content').scrollLeft)
    // setTimeout(() =>{
    //   const dom = document.getElementById('scrollElement');  //生效 但是位置不好控制
    //   dom.scrollLeft = 240
    // },500)
  },
  computed: {
    ...mapGetters(['projectId']),
    $route: function () {
      this.$store.dispatch('SetHide', true)
    }
  },
  //滚动条
  beforeDestroy () {
      window.removeEventListener('scroll', this.handleScroll)
  },
  watch: {
  projectId(val) {
    if (val) {
    this.query.projectId = val
    this.javaPeope = []
    this.getPeopleList()
    this.getPlannerList()
    //强制刷新暂时解决一个很奇怪的bug
    this.$router.go(0);
    }
  }, 
    '$route'() {
      console.log('route')
    }
  },
  methods: {
    getScroll(event) {
      // event.target.scrollerWidth = 100
      console.log(event)
      // console.log(this.nodeAwait)
      let y = 1; 
      // debugger
      for(let i = 0; i < this.nodeAwait.length; i++){
        y = y + 1;
        if(y == 10){
          y = 1;
        }
        //稍显臃肿 待优化
        if(this.bacy == 570){
        if(i <= 8){
        // return 30 + i * 150
         this.nodeAwait[i].position( 30 + i * 150 + event.target.scrollLeft,570)
        }
        else if(i <= 16){
          // return 30 + (i-11) * 150
          this.nodeAwait[i].position( 30 + (i-9) * 150 + event.target.scrollLeft,630)
        }
        else if(i <= 24){
          // return 30 + (i-21) * 150
         this.nodeAwait[i].position( 30 + (i-17) * 150 + event.target.scrollLeft,690)
        }
        else if(i <= 32){
          // return 30 + (i-31) * 150
         this.nodeAwait[i].position(30 + (i-25) * 150 + event.target.scrollLeft,750)
        }
        else if(i <= 40){
          // return 30 + (i-41) * 150
        this.nodeAwait[i].position( 30 + (i-33) * 150 + event.target.scrollLeft,810)
        }
        else if(i <= 48){
          // return 30 + (i-51) * 150
        this.nodeAwait[i].position( 30 + (i-41) * 150 + event.target.scrollLeft,870)
        }
        else if(i <= 56){
          // return 30 + (i-61) * 150
        this.nodeAwait[i].position( 30 + (i-49) * 150 + event.target.scrollLeft,930)
        }
        else if(i <= 64){
          // return 30 + (i-71) * 150
        this.nodeAwait[i].position( 30 + (i-57) * 150 + event.target.scrollLeft,990)
        }
        else if(i <= 72){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-65) * 150 + event.target.scrollLeft,1050)
        }
        else if(i <= 80){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-73) * 150 + event.target.scrollLeft,1110)
        }
        else if(i <= 88){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-81) * 150 + event.target.scrollLeft,1170)
        }
        else if(i <= 96){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-89) * 150 + event.target.scrollLeft,1240)
        }
        }
        if(this.bacy > 570){
          if(i <= 8){
        // return 30 + i * 150
         this.nodeAwait[i].position( 30 + i * 150 + event.target.scrollLeft,this.bacy)
        }
        else if(i <= 16){
          // return 30 + (i-11) * 150
          this.nodeAwait[i].position( 30 + (i-9) * 150 + event.target.scrollLeft,this.bacy+60)
        }
        else if(i <= 24){
          // return 30 + (i-21) * 150
         this.nodeAwait[i].position( 30 + (i-17) * 150 + event.target.scrollLeft,this.bacy+120)
        }
        else if(i <= 32){
          // return 30 + (i-31) * 150
         this.nodeAwait[i].position(30 + (i-25) * 150 + event.target.scrollLeft,this.bacy+180)
        }
        else if(i <= 40){
          // return 30 + (i-41) * 150
        this.nodeAwait[i].position( 30 + (i-33) * 150 + event.target.scrollLeft,this.bacy+240)
        }
        else if(i <= 48){
          // return 30 + (i-51) * 150
        this.nodeAwait[i].position( 30 + (i-41) * 150 + event.target.scrollLeft,this.bacy+300)
        }
        else if(i <= 56){
          // return 30 + (i-61) * 150
        this.nodeAwait[i].position( 30 + (i-49) * 150 + event.target.scrollLeft,this.bacy+360)
        }
        else if(i <= 64){
          // return 30 + (i-71) * 150
        this.nodeAwait[i].position( 30 + (i-57) * 150 + event.target.scrollLeft,this.bacy+420)
        }
        else if(i <= 72){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-65) * 150 + event.target.scrollLeft,this.bacy+480)
        }
        else if(i <= 80){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-73) * 150 + event.target.scrollLeft,this.bacy+540)
        }
        else if(i <= 88){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-81) * 150 + event.target.scrollLeft,this.bacy+600)
        }
        else if(i <= 96){
          // return 30 + (i-81) * 150
        this.nodeAwait[i].position( 30 + (i-89) * 150 + event.target.scrollLeft,this.bacy+660)
        }
        }
        // if(this.bacy > 570){
        //   if(i <= 8){
        //   return   this.bacy
        //   }
        //   if(i <= 16){
        //     return this.bacy + 60
        //   }
        //   if(i <= 24){
        //     return this.bacy + 120
        //   }
        //   if(i <= 32){
        //     return this.bacy + 180
        //   }
        //   if(i <= 40){
        //     return this.bacy + 240
        //   }
        //   if(i <= 48){
        //     return this.bacy + 300
        //   }
        //   if(i <= 56){
        //     return this.bacy + 360
        //   }
        //   if(i <= 64){
        //     return this.bacy + 420
        //   }
        //   if(i <= 72){
        //     return this.bacy + 480
        //   }
        //   if(i <= 80){
        //     return this.bacy + 540
        //   }
        //   if(i <= 88){
        //     return this.bacy + 600
        //   }
        //   if(i <= 96){
        //     return this.bacy + 660
        //   }
        // }
      }
      this.nodeParent.position(event.target.scrollLeft,this.bacy)
      // getposxC(i,planDays) {
    // }
    },
    handleScroll () {
	        let scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
	        console.log(scrollTop, '滚动距离')
	    },
    getCurrent(){
      let date = new Date();
			
			let year = date.getFullYear();        //年 ,从 Date 对象以四位数字返回年份
			let month = date.getMonth() + 1;      //月 ,从 Date 对象返回月份 (0 ~ 11) ,date.getMonth()比实际月份少 1 个月
			let day = date.getDate();             //日 ,从 Date 对象返回一个月中的某一天 (1 ~ 31)
			//获取当前系统时间  
			this.currentDate = year + "-" + month + "-" + day + " " + '00:00:00'
    },
    //日期
    getPlannerDate(){
      getPlannerDate(this.plannerStart,this.plannerEnd).then(res=>{
        this.date.newArrN = res.data.data
      })
    },
    //计算结束时间
    async getEndDate () {
      await getEndDate(this.nodebegin,this.days,this.plnnownerId,this.plprojectId).then(res =>{
       return this.nodeEnddate = res.data.data
      })
    },
    //跳转
    projectTaskMaintain(){
      this.$router.push({path: '/projectProgressManage/projectTaskMaintain'});
    },
    //修改节点
    amendNode(){
      let list = this.list
      amendNode({list}).then(res =>{
        if(res.data.code == 200){
          this.id = this.list[0].id
          this.getProjectDetail()
        }
      })
    },
    //详情
    getProjectDetail(){
      getProjectDetail(this.id).then(res =>{
        this.form.name = res.data.data.taskName
        this.form.region = res.data.data.planDays
        this.form.date1 = res.data.data.planBeginTime
        this.form.date2 = res.data.data.planEndTime
        this.form.resource = this.queryID( res.data.data.ownerId)
      })
    },
    //获取节点
     getPlannerList () {
      if (!this.query.projectId) {
         return
       }
     getPlannerList  (this.query.projectId).then(res => {
       this.otherTask = res.data.data.otherTask
       this.plannerData = res.data.data.dispatchTasks
       this.noDispatchTask = res.data.data.noDispatchTask
       if(this.noDispatchTask.length < 40){
        this.bgHeight = 240
       }
       if(this.noDispatchTask.length >= 50){
       this.bgHeight =  parseInt(this.noDispatchTask.length / 8) * 60 + 60
       } 
       this.ooo.push(...this.plannerData)
       this.ooo.push(...this.noDispatchTask)
       this.noPlans = res.data.data.noPlans
       this.plannerStart = res.data.data.start
       this.plannerEnd = res.data.data.end
       this.ppannerE = res.data.data.start.split(' ')[0]
       this.ppannerK = res.data.data.end.split(' ')[0]
       this.date = this.getWeek(this.ppannerE, this.ppannerK,1)
       this.scrollerWidth = this.date.eveArr.length * 30
       this.initmap(this.plannerData,this.noDispatchTask,this.noPlans,this.otherTask)
       this.getPlannerDate()
    })   
    },
    getPeopleList(){
      if (!this.query.projectId) {
        return
      }
      let tabs = []
      let list = []
      getPeopleList(this.query.projectId).then(res =>{
        this.webPeople = res.data.data
        this.webPeople.forEach(item =>{
          this.otherPeo.push(...item.members)
          item.members.forEach(i =>{
            this.PM.push(i)
          })
          this.javaPeope.push(item.postName)
          item.members.forEach(x =>{
            this.javaPeope.push(x.ownerName)
          })
        })
        if(this.javaPeope.length > 19){
        this.bacy = 570 + (this.javaPeope.length - 19)*30
        this.initmap(this.plannerData,this.noDispatchTask,this.noPlans,this.otherTask) 
        }
        if(this.javaPeope.length <= 19){
          this.bacy = 570
          this.initmap(this.plannerData,this.noDispatchTask,this.noPlans,this.otherTask) 
        }
	    })
    },
    msToDate(msec) {
      let datetime = new Date(msec);
      let year = datetime.getFullYear();
      let month = datetime.getMonth();
      let date = datetime.getDate();
      let hour = datetime.getHours();
      let minute = datetime.getMinutes();
      let second = datetime.getSeconds();
      let result1 = year +
        '-' +
        ((month + 1) >= 10 ? (month + 1) : '0' + (month + 1)) +
        '-' +
        ((date + 1) < 10 ? '0' + date : date) +
        ' ' +
        ((hour + 1) < 10 ? '0' + hour : hour) +
        ':' +
        ((minute + 1) < 10 ? '0' + minute : minute) +
        ':' +
        ((second + 1) < 10 ? '0' + second : second);

      let result2 = year +
        '-' +
        ((month + 1) >= 10 ? (month + 1) : '0' + (month + 1)) +
        '-' +
        ((date + 1) < 11 ? '0' + date : date);

      let result = {
        hasTime: result1,
        withoutTime: result2
      };
      return result;
    },
    //顶部日期处理
     getWeek(begin, end, weekNum) {
      let dateArr = new Array();
      let newArr = new Array();  // 时间段的每天时间
      let eveArr = new Array();
      let stimeArr = begin.split("-");//=>["2018", "01", "01"]
      let etimeArr = end.split("-");//=>["2018", "01", "30"]
      let stoday = new Date();
      stoday.setUTCFullYear(stimeArr[0], stimeArr[1] - 1, stimeArr[2]);
      let etoday = new Date();
      etoday.setUTCFullYear(etimeArr[0], etimeArr[1] - 1, etimeArr[2]);
      let unixDb = stoday.getTime();//开始时间的毫秒数
      let unixDe = etoday.getTime();//结束时间的毫秒数
      for (let k = unixDb; k <= unixDe;) {
        let needJudgeDate = this.msToDate(parseInt(k)).withoutTime;
        eveArr.push(needJudgeDate)
        newArr.push(new Date(needJudgeDate).getDay())
        if (new Date(needJudgeDate).getDay() === weekNum) {
          dateArr.push(needJudgeDate);
        }
        k = k + 24 * 60 * 60 * 1000;
      }
      let newArrN = []
      newArr.forEach(item => {
        if (item == 1) {
          newArrN.push('一')
        }
        if (item == 2) {
          newArrN.push('二')
        }
        if (item == 3) {
          newArrN.push('三')
        }
        if (item == 4) {
          newArrN.push('四')
        }
        if (item == 5) {
          newArrN.push('五')
        }
        if (item == 6) {
          newArrN.push('六')
        }
        if (item == 0) {
          newArrN.push('七')
        }
      })
      return { newArrN, dateArr,eveArr};
    },
    initposition(sum) {
    },
    //计算俩日期天数
    getDiffDay(date_1, date_2){
  // 计算两个日期之间的差值
  let totalDays,diffDate
  let myDate_1 = Date.parse(date_1)
  let myDate_2 = Date.parse(date_2)
  // 将两个日期都转换为毫秒格式，然后做差
  diffDate = Math.abs(myDate_1 - myDate_2) // 取相差毫秒数的绝对值
  totalDays = Math.floor(diffDate / (1000 * 3600 * 24)) // 向下取整  
  return totalDays    // 相差的天数
},
    initmap(app_data,noDispatchTask,noPlans,otherTask) {
      this.initposition(app_data.length)
      let graph = new Graph({
        container: document.getElementById('my_map'),
        width: this.scrollerWidth + 100,
        height:this.bacy + this.bgHeight + 30,
        grid: this.grid,
        interacting: function(cellView){
            if(cellView.cell.id.slice(-1) == 'x'){
              return {nodeMovable: false}
            }
            return true
        },
        zIndex:1,
        background: {
          color: 'transparent', // 设置画布背景颜色
        },
        autoResize: true,
        // snapline: true,   //对齐线
        embedding: {
          enabled: true,
          findParent({ node }) {
            const bbox = node.getBBox()
            return this.getNodes().filter((node) => {
              const data = node.getData()
              if (data && data.parent) {
                const targetBBox = node.getBBox()
                return bbox.isIntersectWithRect(targetBBox)
              }
              return false
            })
          },
        },
        args: {
              thickness: 11, 
              padding: -1,
              attrs: {
                stroke: '#10d070',
              },
            },
        highlighting: {
          embedding: {
            name: 'stroke',
            
          },
        },
      })
      //底部待分配背景图
      // graph.drawBackground({
      //   zIndex:100,
      //   image : 'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fycimg.woofeng.cn%2F20180129%2F20180129100937_46217.jpg&refer=http%3A%2F%2Fycimg.woofeng.cn&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1671085087&t=83eced9e25bddba8d03fba91e743a1e4',
      //   position: {
      //     x: 0,
      //     y: this.bacy,
      //   },
      //   size: {
      //     height:this.bgHeight ,
      //     width: 1800,
      //   }
      // },
      // )

      this.nodeParent = this.addparent(graph)
      this.arrDate = []
      //生成任务节点
      for (let i = 0; i < app_data.length; i++) {  
        this.arrDate.push(this.addNode(graph, app_data[i], 1, this.getposx(app_data[i]), this.getposy(app_data[i])))
      }
      //其他任务
      if(otherTask.length > 0){
      for (let i = 0; i < otherTask.length; i++){ 
        this.arrDate.push(this.addNodeB(graph, otherTask[i], 1, this.getposx(otherTask[i]), this.getposxB(this.getrenming(otherTask[i]))))
      }
    }
      //待分配
      for (let i = 0; i < noDispatchTask.length; i++) {  
        // this.arrDate.push(this.addNode(graph, app_data[i], 1, this.getposx(app_data[i]), this.getposy(app_data[i]))) //存储所有的target
        // this.nodeAwait.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
        // this.arrDate.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
        this.nodeAwait.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
        // this.arrDate.push(this.addNode(graph, noDispatchTask[i], 1, this.getposC(app_data[i]), this.getposC(app_data[i])))
      }
      // for (let i = 0; i < noDispatchTask.length; i++) {  
      //   // this.arrDate.push(this.addNode(graph, app_data[i], 1, this.getposx(app_data[i]), this.getposy(app_data[i]))) //存储所有的target
      //   // this.nodeAwait.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
      //   // this.arrDate.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
      //   this.nodeAwait.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
      //   // this.arrDate.push(this.addNode(graph, noDispatchTask[i], 1, this.getposC(app_data[i]), this.getposC(app_data[i])))
      // }
      this.arrDate.push(...this.nodeAwait)
      this.addddd(graph)
    },
    //根据id获取人名
    getrenming(id){
      for(let i = 0; i <= this.otherPeo.length; i++){
        if(id.ownerId == this.otherPeo[i].ownerId){
         return this.otherPeo[i].ownerName
        }
      }
    },
    //计算x坐标
    getposx(app_data) {
      let x = ''
      for(let i = 0; i <= this.date.eveArr.length; i++){
        if(this.date.eveArr[i] == app_data.planBeginTime.split(" ")[0]){
          
          x = i * 30
          return x
        }
      }
    },
    //计算y坐标
    getposy(app_data) {
      for(let i = 0; i< this.javaPeope.length; i ++ ){
        if(app_data.ownerName == this.javaPeope[i]){
          let y= 30 + (i-1) * 30
          return y 
        }
      }
    },
    //计算其他项目的任务
    getposxB(name){
      for(let i = 0; i< this.javaPeope.length; i ++ ){
        if(name == this.javaPeope[i]){
          let y= 30 + (i-1) * 30
          return y 
        }
      }
    },
    //计算待分配的x坐标
    getposxC(i,planDays) {
      // console.log(Math.ceil(i / 8) + 1) //向上取整
      // console.log()
      // i 能被8整除 向上取整 
      // let arr = [1,2,3,4]
      // // heroes.slice(1,4) //不改变原数组
      // let  sum = this.noDispatchTask.reduce((planDays, i)=> planDays + i)
      // const newarr = this.noDispatchTask.reduce(function(planDays,current){ // reduce的特殊之处就在于它方法里面的形参
      //       console.log(previousValue+'-----'+current);
      //       return previousValue + current // 求和运用
      //   })
      // console.log(sum)
      // console.log(sum)
      if(i <= 8){
        // this.nodeLength + planDays
        return 30 + i * 150
        }
        if(i <= 16){
          return 30 + (i-9) * 150
        }
        if(i <= 24){
          return 30 + (i-17) * 150
        }
        if(i <= 32){
          return 30 + (i-25) * 150
        }
        if(i <= 40){
          return 30 + (i-33) * 150
        }
        if(i <= 48){
          return 30 + (i-41) * 150
        }
        if(i <= 56){
          return 30 + (i-49) * 150
        }
        if(i <= 64){
          return 30 + (i-57) * 150
        }
        if(i <= 72){
          return 30 + (i-65) * 150
        }
        if(i <= 80){
          return 30 + (i-73) * 150
        }
        if(i <= 88){
          return 30 + (i-81) * 150
        }
    },
    //计算待分配的y坐标
    getposyC(i) {
        if(this.bacy == 570){
          if(i <= 8){
          return   570
          }
          if(i <= 16){
            return 630
          }
          if(i <= 24){
            return 690
          }
          if(i <= 32){
            return 750
          }
          if(i <= 40){
            return 810
          }
        }
        if(this.bacy > 570){
          if(i <= 8){
          return   this.bacy
          }
          if(i <= 16){
            return this.bacy + 60
          }
          if(i <= 24){
            return this.bacy + 120
          }
          if(i <= 32){
            return this.bacy + 180
          }
          if(i <= 40){
            return this.bacy + 240
          }
          if(i <= 48){
            return this.bacy + 300
          }
          if(i <= 56){
            return this.bacy + 360
          }
          if(i <= 64){
            return this.bacy + 420
          }
          if(i <= 72){
            return this.bacy + 480
          }
          if(i <= 80){
            return this.bacy + 540
          }
          if(i <= 88){
            return this.bacy + 600
          }
          if(i <= 96){
            return this.bacy + 660
          }
        }
      // }
    },
    //生成群组
    addparent(graph){
      const parent = graph.addNode({
        x: 0,
        y: this.bacy,
        id:'123',
        width: 1500,
        height: this.bgHeight ,
        zIndex: 0,
        label: ' ',
        attrs: {
          body: {
            fill: '#fffbe6',
            stroke: '#ffe7ba',
          },
          label: {
            fontSize: 12,
          },
        },
        data: {
          parent: true,
        },
      })
      return parent
    },
    //生成target
    addNode(graph, node, type, x, y) {
      //第一种写法
      // let arr = node
      //console.log('add node' + node.name + ' x:' + x +  ' y:' + y)
      // const wrap = document.createElement('div')
      // wrap.style.fontSize = '14px'
      // wrap.style.width = '100%'
      // wrap.style.height = '100%'
      // wrap.style.display = 'flex'
      // wrap.style.alignItems = 'center'
      // wrap.style.justifyContent = 'center'
      // wrap.style.textAlign = 'center'
      // wrap.style.borderRadius = '1px'
      // wrap.style.margin = '0 auto'
      // wrap.innerText = 
      // wrap.innerHTML = node.name
      // `<div href="#" class="my-btn" data-title="${ab}">${node.name}</div>`
      // if (type == 1) {
      //   wrap.style.background = 'yellow'
      //   wrap.style.border = '2px solid #ffa940'
      // } else {
      //   wrap.style.background = '#f64040'
      //   wrap.style.border = '2px solid #ffa940'
      // }
      // let name = node.taskName.slice(0,4)
      let name = ''
      let bb = ''
      let w = (this.getDiffDay(node.planEndTime, node.planBeginTime) + 1) * 30
      // if(w <= 90){
      name = node.taskName
      // }
      if (w < 90) {
        name = node.taskName.slice(0, 4)
      }
      // console.log(node)
      // let width = node.planDays * 30 
      // if(node.planDays >= 6){
      //   width = node.planDays * 30 + 60
      // }
      // if(node.taskName.l)
      let planBeginTime = node.planBeginTime.split(' ')[0]
      let planEndTime = node.planEndTime.split(' ')[0]
      const target = graph.addNode({
        shape: 'html',
        id: node.id,
        x: x,
        y: y,
        zIndex: 1,
        width: w,       //控制按钮的长宽
        height: 30,
        //第二种写法
        html() {
          const wrap = document.createElement('div')
          wrap.style.fontSize = '12px'
          wrap.style.width = '100%'
          wrap.style.height = '80%'
          wrap.style.display = 'flex'
          wrap.style.color = '#fff'
          wrap.style.alignItems = 'center'
          wrap.style.justifyContent = 'center'
          wrap.style.textAlign = 'center'
          wrap.style.borderRadius = '1px'
          wrap.style.margin = '0 auto'
          wrap.style.marginTop = '3.5px'
          wrap.innerHTML += '<div class="child2"></div>';
          wrap.innerHTML += `<div href="#" class="my-btn" id="${node.id}"
    title=" 
    任务名：${node.taskName}
负责人：${node.ownerName}  
开始时间：${planBeginTime} 
结束时间：${planEndTime}
    ">${name}</div>`
          if (node.taskType == 1) {
            wrap.style.background = '#a76565'
            // wrap.style.border = '1px solid #fff'
          }
          else if (node.taskType == 2) {
            wrap.style.background = ' red'
            // wrap.style.border = '2px solid #000'

          }
          else if (node.taskType == 3) {
            wrap.style.background = '#2183d8' //蓝


          }
          else if (node.taskType == 4) {
            wrap.style.background = '#db7e52'//橙

          }
          else if (node.taskType == 5) {
            wrap.style.background = '#1bd55d'//绿

          }
          else if (node.taskType == 6) {
            wrap.style.background = 'pink'  //绿

          }
          else {
            wrap.style.background = '#ff833a'
            // wrap.style.border = '1px solid #000'
          }
          return wrap
        },
      })
      insertCss(`
  .my-btn{
    z-index:1000;
    margin-left: 4px;
    position: relative;
    white-space: pre-wrap
  }
  .child2{
    position: absolute;
    height:23px;
    width:100%;
    border:3px solid white;
  }
`)
      return target
    },
    //生成其他项目的任务
    addNodeB(graph, node, type, x, y) {
      let w = (this.getDiffDay(node.planEndTime, node.planBeginTime) + 1) * 30
      // if(w <= 90){
      let name = node.taskName
      // }
      if (w < 90) {
        name = node.taskName.slice(0, 4)
      }
      let width = node.planDays * 30
      if (node.planDays >= 6) {
        width = node.planDays * 30 + 60
      }
      let planBeginTime = node.planBeginTime.split(' ')[0]
      let planEndTime = node.planEndTime.split(' ')[0]
      const target = graph.addNode({
        shape: 'html',
        id: node.id + 'x',
        x: x,
        y: y,
        disableMove: false,
        zIndex: 5,
        width: w,       //控制按钮的长宽
        height: 30,
        //第二种写法
        html() {
          const wrap = document.createElement('div')
          wrap.style.fontSize = '12px'
          wrap.style.width = '100%'
          wrap.style.height = '90%'
          wrap.style.display = 'flex'
          wrap.style.color = '#fff'
          wrap.style.alignItems = 'center'
          wrap.style.justifyContent = 'center'
          wrap.style.textAlign = 'center'
          wrap.style.borderRadius = '1px'
          wrap.style.margin = '0 auto'
          wrap.style.marginTop = '2px'
          wrap.style.background = '#666'
          wrap.innerHTML += `<div href="#" class="my-btnB" title="
          任务名：${node.taskName}
项目经理：${node.managerName}
所属项目：${node.projectName}  
开始时间：${planBeginTime} 
结束时间：${planEndTime}">${name}</div>`
          return wrap
        },

      })
      insertCss(`
  .my-btnB{
    z-index:1000;
    margin-left: 4px;
    position: relative;
    white-space: pre-wrap
  }
`)
      return target
    },
    //生成待分配的任务
    addNodeC(graph, node, type, x, y) {
      let name = node.taskName.slice(0, 4)
      let width = node.planDays * 30
      let planBeginTime = node.planBeginTime.split(' ')[0]
      let planEndTime = node.planEndTime.split(' ')[0]
      const target = graph.addNode({
        shape: 'html',
        id: node.id,
        x: x,
        y: y,
        zIndex: 2,
        width: width,       //控制按钮的长宽
        height: 30,
        //第二种写法
        html() {
          const wrap = document.createElement('div')
          wrap.style.fontSize = '12px'
          wrap.style.width = '100%'
          wrap.style.height = '80%'
          wrap.style.display = 'flex'
          wrap.style.color = '#fff'
          wrap.style.alignItems = 'center'
          wrap.style.justifyContent = 'center'
          wrap.style.textAlign = 'center'
          wrap.style.borderRadius = '1px'
          wrap.style.margin = '0 auto'
          wrap.style.marginTop = '3.5px'
          wrap.innerHTML += '<div class="child2"></div>';
          wrap.innerHTML += `<div href="#" class="my-btn" id="${node.id}"
    title=" 
    任务名：${node.taskName}
负责人：${node.ownerName}  
开始时间：${planBeginTime} 
结束时间：${planEndTime}
    ">${name}</div>`
          if (node.taskType == 1) {
            wrap.style.background = '#a76565'
            // wrap.style.border = '1px solid #fff'
          }
          else if (node.taskType == 2) {
            wrap.style.background = 'red'
            // wrap.style.border = '1px solid #fff'
          }
          else if (node.taskType == 3) {
            wrap.style.background = '#2183d8' //蓝
          }
          else if (node.taskType == 4) {
            wrap.style.background = '#db7e52'//橙 
          }
          else if (node.taskType == 5) {
            wrap.style.background = '#1bd55d'  //绿
          }
          else if (node.taskType == 6) {
            wrap.style.background = 'pink'  //绿
          }
          else {
            wrap.style.background = '#ff833a'
            // wrap.style.border = '1px solid #000'
          }
          return wrap
        },
      })
      this.nodeParent.addChild(target)
      return target
    },
    //点击了
    addd(graph, e) {
      graph.on('cell:click', (e) => { })
    },
    addddd(graph) {
      console.log('111')
      // this.arryList = []
      let target = ''    //事件对象
      let starty = ''   //点击之前的y坐标
      let startx = ''   //点击之前的x的坐标
      let endx = ''     //结束x
      let endy = ''     //结束y
      let distance = '' //距离
      let startw = ''     //点击之前的宽度
      let starth = ''    //点击之前的高度
      let nodexid = {
      }
      graph.on('node:mousedown', (e) => {  //鼠标按下
        // this.arrDate.push(...this.nodeAwait)
        // console.log(this.arrDate)
        this.plnnownerId= ''
        this.days = ''
        this.nodeData.planDays='',
        this.arryList = []
        this.startx = ''
        this.starty = ''
        this.targetId=''
        this.ceshi = []
        this.coaxial  = []
        this.arrx = []
        this.list = []
        //遍历所有节点获取所点击的那个
        this.arrDate.forEach(item => {
          if (item.id == e.cell.id) {
            target = item
            startw = target.size().width  //获取点击之前的宽度
            starth = target.size().height //获取点击之前的高度
          }
        })
        starty = target.position().y //获取点击之前的y坐标
        startx = target.position().x //获取点击之前的x坐标
        this.starty = target.position().y //获取点击之前的y坐标
        this.targetId = target.id
        this.startx = target.position().x //获取点击之前的x坐标
        this.arrDate.forEach(item => {
          if (item.position().y == starty) {
            this.arryList.push(item)
          }
        })
        this.getY(target)
        for (var i = 0; i < this.arryList.length - 1; i++) {
          for (var j = 0; j < this.arryList.length - 1 - i; j++) {
            if (this.arryList[j].position().x > this.arryList[j + 1].position().x) {
              var temp = this.arryList[j];
              this.arryList[j] = this.arryList[j + 1];
              this.arryList[j + 1] = temp;
            }
          }
        }
        //前置任务排序
        for (var i = 0; i < this.ceshi.length - 1; i++) {
          for (var j = 0; j < this.ceshi.length - 1 - i; j++) {
            if (this.ceshi[j].position().x > this.ceshi[j + 1].position().x) {
              var temp = this.ceshi[j];
              this.ceshi[j] = this.ceshi[j + 1];
              this.ceshi[j + 1] = temp;
            }
          }
        }
        this.deweight(this.ceshi)
        //获取同组节点点击之前的坐标
        this.ceshi.forEach(item => {
          nodexid.nodeid = item.id
          nodexid.nodex = item.position().x
          nodexid.nodew = item.position().x + item.size().width
          this.arrx.push(nodexid)
          nodexid = {}
        })
        if(starty >= 570){
          this.noDispatchTask.forEach(item =>{
            if(target.id == item.id){
              this.plannerData.push(item)
            }
          })
          // this.plannerData.push(target)
          }
      })
      //鼠标抬起
     graph.on('node:mouseup', async (e) => {
      console.log(this.nodeAwait)
      this.otherPeo.forEach ( item =>{
          if(this.javaPeope[target.position().y / 30] == item.ownerName){
            // if(item.ownerId == undefined){
            //   this.ownerId = 0
            // }
            this.plnnownerId =  item.ownerId
            this.plprojectId =  item.projectId
          }
        })
      for(let i = 0; i< this.plannerData.length; i++){
        if(target.id == this.plannerData[i].id){
          this.days = this.plannerData[i].planDays
        }
      }
      // if(target.id == this.)
      // this.otherTask.forEach(item =>{
        // if(target.id == item.id){
          // target.position(startx,starty)
          if(target.id.slice(-1) == 'x'){
            this.$message('当前任务为其他项目的任务');
          }
          
        // }
      // })
      // if(startx != target.position().x || starty != tagrte.position().y){
      this.ooo.forEach(async item =>{
        if(target.id == item.id){
          let targetNum = ''
              //获取同轴的集合
              this.arrDate.forEach(item => {
                if (target.position().y == item.position().y) {
                  this.coaxial.push(item)
                }
              })
              //同轴节点排序
              for (let i = 0; i < this.coaxial.length - 1; i++) {
                for (var j = 0; j < this.coaxial.length - 1 - i; j++) {
                  if (this.coaxial[j].position().x > this.coaxial[j + 1].position().x) {
                    var temp = this.coaxial[j];
                    this.coaxial[j] = this.coaxial[j + 1];
                    this.coaxial[j + 1] = temp;
                  }
                }
              }
              //获取所选节点在位置
              for (let i = 0; i < this.coaxial.length; i++) {
                if (target.id == this.coaxial[i].id) {
                  targetNum = i
                }
              }
              //当前所点节点后续任务的情况
              // for (let i = targetNum + 1; i < this.coaxial.length; i++) {
              //   if(target.position().x + target.size().width > this.coaxial[i].position().x){
              //     target.position(startx,starty)
              //   }
              // }
              // for(let i = targetNum - 1; i >= 0; i --){
              //   if(target.position().x < this.coaxial[i].position().x + this.coaxial[i].size().width){
              //     target.position(startx,starty)
              //   }
              // }
            let y = 1;
            let n = 0
            let a = -1
            if(target.position().y == 0){
              target.position(startx,starty)
            }
            if(target.position().x <0){
              target.position(startx,starty)
            }
            //当节点拖拽到左侧人数的length小于19
            if(this.javaPeope.length < 19 ){
              if(target.position().y >= this.javaPeope.length * 30 && target.position().y < 570){
                target.position(startx,starty)
              } 
            }
            // if(target.position().y == (this.webPeople.length + 1)*30){
            //   target.position(startx,starty)
            // }
            if(this.javaPeope[target.position().y / 30] == '产品经理'){
              target.position(startx,starty)
            }
            if(this.javaPeope[target.position().y / 30] == '前端工程师'){
              target.position(startx,starty)
            }
            if(this.javaPeope[target.position().y / 30] == 'Java工程师'){
              target.position(startx,starty)
            }
            if(this.javaPeope[target.position().y / 30] == '项目经理'){
              target.position(startx,starty)
            }
            if(this.javaPeope[target.position().y / 30] == 'PHP工程师'){
              target.position(startx,starty)
            }
            if(this.javaPeope[target.position().y / 30] == '测试工程师'){
              target.position(startx,starty)
            }
            if(this.javaPeope[target.position().y / 30] == '总经理'){
              target.position(startx,starty)
            }
            // if(this.javaPeope[target.position().y / 30] == undefined){
            //   target.position(startx,starty)
            // }
            // if(this.javaPeope[target.position().y / 30 -1])
            // if(this.PM[target.position().y / 30 - 1])
            // if(target.position().y == (this.webPeople.length + 1 + this.javaPeope.length + 1)*30){
            //   target.position(startx,starty)
            // }
            // if(target.position().y == (this.webPeople.length + 1 + this.javaPeope.length + 1 + this.PM.length+1)*30){
            //   target.position(startx,starty)
            // }
            // if(target.position().x + target.size().width > this.date.newArrN.length * 30){
            //   target.position(startx,starty)
            // }
            // if()
            // for(let i = target.position().x / 30)
            // for(let i = target.position().x / 30 ; i<(target.position().x + target.size().width) / 30; i++){
              
            //   // if(this.date.newArrN[i].isHoliday == 1){
            //   //   // console.log(this.date.newArrN[i])
            //   //   a++
            //   //   console.log(a)
                
            //   // }
            //   if(
            //     a == (target.position().x + target.size().width)/30 - target.position().x / 30
            //   ){
            //     target.position(startx,starty)
            //   }
            // }
            // if(this.date.newArrN[(target.position().x + target.size().width)/30 -1].isHoliday == 1){
            //   for(let i = (target.position().x + target.size().width)/30 -1 ; i > target.position().x / 30; i--){
            //   console.log('922',i)
            //   if(this.date.newArrN[i].isHoliday == 1){
            //       n ++
            //     }
            //   if(this.date.newArrN[i].isHoliday == 0){
            //     // console.log('n',n)
            //     target.position(target.position().x - n * 30 , target.position().y)
            //     break
            //   }
            // }
            // }
            // if(this.date.newArrN[target.position().x/30].isHoliday==1 && this.date.newArrN[(target.position().x + target.size().width)/30 -1].isHoliday == 1){
            //   for(let i = target.position().x / 30; i < (target.position().x + target.size().width)/30; i++){
            //   // console.log('i',i)
            //   let a =  i -1
            //   // console.log(this.date.newArrN[i])
            //   if(this.date.newArrN[i].isHoliday == 1){
            //     a ++
            //   }
            //   if(a == i){
            //     target.position(startx,starty)
            //   }
            // }
            // }

           
            // if(this.date.newArrN[target.position().x/30].isHoliday == 1){

           
            // for(let i = target.position().x / 30 + 1; i< (target.position().x + target.size().width)/30; i++){
            //     if(this.date.newArrN[i].isHoliday == 1){
            //       y ++
            //     }
            //     if(this.date.newArrN[i].isHoliday == 0){
            //     target.position(target.position().x + y * 30 , target.position().y)
            //     break
            //   }
            // }
            // }
        this.nodebegin = this.date.newArrN[target.position().x / 30].pmsDate
        if(target.position().y >= 570){
          this. plnnownerId = 0
        } 
        // if(this.date.newArrN[(target.position().x + target.size().width)/30 -1].isHoliday == 0){
        // console.log(target.position().x)
        // if(this.days != undefined){
        //计算结束时间的坐标 拖回待分配不需要调用
        if(this.days != '' && target.position().y <= this.javaPeope.length * 30){
          await this.getEndDate()
        }
        if(this.nodeEnddate.change == true){
          target.position(startx,starty)
          this.$message(this.nodeEnddate.message);
        }
        //计算结束时间
        if(this.nodeEnddate.change == false){
        let arrs =''
        let nodeB = target.position().x / 30 
        for(let i = 1; i<this.date.newArrN.length; i ++){
          // console.log(this.nodeEnddate)
          if(this.nodeEnddate.end == this.date.newArrN[i].pmsDate){
            arrs = i
          }
        }
          target.size((arrs - nodeB)*30 + 30, 30)
          for (let i = targetNum + 1; i < this.coaxial.length; i++) {
                if(target.position().x + target.size().width > this.coaxial[i].position().x){
                  target.position(startx,starty)
                  target.size(startw,starth)
                }
              }
              for(let i = targetNum - 1; i >= 0; i --){
                if(target.position().x < this.coaxial[i].position().x + this.coaxial[i].size().width){
                  target.position(startx,starty)
                  target.size(startw,starth)
                }
              }
        }
        //排期拖回备战
        // if(startx != target.position().x || starty != target.position().y ){
          // if(starty <= this.javaPeope.length*30){
          //拖回待分配第一种情况人员数小于19 此时待分配区域的y是固定的
          if(this.javaPeope.length<=19){
          if(starty < 570 && target.position().y >= 570){
          this.nodeData.id = target.id
          // this.nodeData.planBeginTime = this.date.eveArr[target.position().x / 30] + ' ' + '00:00:00'
          // this.nodeData.planEndTime = this.date.eveArr[(target.position().x + target.size().width)/30 - 1 ] + ' ' + '00:00:00'
          this.plannerData.forEach(item =>{
            if(target.id == item.id){
              this.nodeData.planDays = item.planDays
              this.nodeData.taskNo = item.preTaskId
            }
          })
          //拖拽回备选之后节点缩小2
          this.list = []
          this.list.push(this.nodeData)
          this.amendNode()
          if(target.size().width / 30 >=7 && target.size().width / 30 <= 12){
            target.size(target.size().width - 60, starth)
          }
          this.nodeAwait.push(target)
        }
          }
          //第二种情况人员数大于19
          if(this.javaPeope.length > 19){
            if(starty < this.javaPeope.length * 30 && target.position().y > this.javaPeope.length * 30){
              this.nodeData.id = target.id
          // this.nodeData.planBeginTime = this.date.eveArr[target.position().x / 30] + ' ' + '00:00:00'
          // this.nodeData.planEndTime = this.date.eveArr[(target.position().x + target.size().width)/30 - 1 ] + ' ' + '00:00:00'
          this.plannerData.forEach(item =>{
            if(target.id == item.id){
              this.nodeData.planDays = item.planDays
              this.nodeData.taskNo = item.preTaskId
              // console.log( this.ownerId )
            }
          })
          //拖拽回备选之后节点缩小2
          this.list = []
          this.list.push(this.nodeData)
          this.amendNode()
          if(target.size().width / 30 >=7 && target.size().width / 30 <= 12){
            target.size(target.size().width - 60, starth)
          }
            }
            this.nodeAwait.push(target)
          }
          this.arrDate.forEach(item => {
            if (item.position().y == starty) {
              this.endy.push(item)
            }
          })
          //后续节点不允许拖拽到前置节点(后续节点只认第一个)
        //   for (let y = 1; y < this.ceshi.length; y++) {
        //     if (target.id == this.ceshi[y].id) {
        //       if (this.ceshi[y].position().x < this.ceshi[y - 1].position().x + this.ceshi[y - 1].size().width) {
        //         this.ceshi[y].position(startx, starty)
        //       }
        //       console.log(this.ceshi[y].position().x)
        //       console.log(this.ceshi[y - 1].position().x + this.ceshi[y - 1].size().width)
        //     }
        //   }
        //   if(starty < 570){
        //   for (let i = 0; i < this.ceshi.length; i++) {
        //     if (target.id == this.ceshi[i].id) {
        //       this.xx = i
        //     }
        //   }
        //   for (let i = this.xx; i < this.ceshi.length - 1; i++) {
        //     if (this.ceshi.length != 1) {
        //       if (this.ceshi[i].position().x + this.ceshi[i].size().width > this.ceshi[i + 1].position().x) {
        //         this.ceshi[i + 1].position(this.ceshi[i].position().x + this.ceshi[i].size().width, this.ceshi[i + 1].position().y)
        //         // this.lengthen(this.ceshi[i + 1], starth)
        //         // if(this.ceshi[i + 1].position)
        //       }
        //     }
        //   }
        //   for (let i = 0; i < this.arrDate.length; i++) {
        //     if (target.position().y == this.arrDate[i].position().y & this.arrDate[i].id != target.id) {
        //       if (target.position().x <= this.arrDate[i].position().x && target.position().x + target.size().width >= this.arrDate[i].position().x + this.arrDate[i].size().width) {
        //         this.arrDate[i].position(target.position().x + target.size().width, target.position().y)
        //         if (target.size().width > startw) {
        //           this.arrDate[i].size(this.arrDate[i].size().width - 60, 30)
        //         }
        //       }
        //     }

        //   }
        // }
        // if(startx != target.position().x || starty != target.position().y ){
        //   if(target.position().y <= (this.webPeople.length + this.javaPeope.length + 2)*30){
        //   // this.lengthen(target,starth,startx,starty)
        //   if(target.position().y <= (((this.javaPeope.length + this.webPeople.length)+2)*30)){
        //   this.nodeData.id = target.id
        //   if(target.position().y / 30 >= this.webPeople.length + 2 ){
        //     let num = target.position().y - ((this.webPeople.length + 2) * 30)
        //     this.nodeData.ownerId = this.javaPeope[num/30].ownerId
        //     console.log('后端',this.javaPeope[num/30].ownerId)
        //   }else{
        //     let numA = (target.position().y - 30)/30
        //     this.nodeData.ownerId = this.webPeople[numA].ownerId
        //     console.log('前端',this.webPeople[numA].ownerName)
        //   }

        
          //拖到节点修改位置
          //获取任务id
          if(target.position().y <= this.javaPeope.length * 30){
          this.nodeData.id = target.id
          this.PM.forEach(item =>{
            if(item.ownerName == this.javaPeope[target.position().y / 30]){
              this.nodeData.ownerId = item.ownerId
            }
          })
          this.nodeData.planBeginTime = this.date.eveArr[target.position().x / 30] + ' ' + '00:00:00'
          this.nodeData.planEndTime = this.date.eveArr[(target.position().x + target.size().width)/30 - 1 ] + ' ' + '00:00:00'
          if(this.nodeData.planBeginTime == this.nodeData.planEndTime){
            this.nodeData.planDays = 1
          }
          this.plannerData.forEach(item =>{
            if(target.id == item.id){
              this.nodeData.planDays = item.planDays
              this.nodeData.taskNo = item.preTaskId
            }
          })
          this.list.push(this.nodeData)
          if(this.nodeData.planDays != ''){
            this.amendNode()
          }
          
        }
        // }
        // this.id = e.node.id
        // this.getProjectDetail()
        // this.getProjectDetail()
        //将已分配的任务从待分配中删除
// arr = arr.filter(item => item != element)
        // console.log('删除前',this.nodeAwait)
        



        //将待分配的节点拖拽到已分配的区域后删除待分配数组中对应的元素
        if(target.position().y <= this.javaPeope.length * 30){
        for (var i = 0; i < this.nodeAwait.length; i++) {
            if (this.nodeAwait[i].id == target.id) {
              this.nodeAwait.splice(i, 1);
            }
        }
        // console.log('删除后',this.nodeAwait)
      // }
        }
      }
      })
      })
      //鼠标双击
      graph.on('node:dblclick', (e) => {
        this.id = target.id
        if(this.id.slice(-1) != 'x'){
        this.getProjectDetail()
        this.dialogVisible = true
        }
        
      })
      //移入
      graph.on('node:mouseenter',async (e) => {
        //待分配不允许提高层级
        if(e.cell.id != '123'){
          e.cell.toFront()
        } 
        if(this.startx != '' && this.targetId == e.node.id){
          if(this.startx != e.node.position().x || this.starty != e.node.position().y){
             let timer = document.getElementById(`${e.node.id}`);
            timer.title=`
            任务名：${this.form.name}
负责人：${this.form.resource}
开始时间：${this.form.date1.split(' ')[0]}
结束时间：${this.form.date2.split(' ')[0]}
            `
          }
        }
        
//         // timer.date-title=`
//         // 任务人：${this.form.name}
//         // 负责人:${this.form.resource}
//         // `  
//         // this.ooo.forEach(item =>{
//         //   if(e.node.id == item.id){
//         //     e.cell.toFront()
//         //   }
//         // })
      })
      // this.arryList = []
      this.nodey = []
      
    },
    //计算所有周末的坐标
    watermark(img, options) {
      const width = img.width
      const height = img.height
      const canvas = document.createElement('canvas')
      canvas.width = width * 3
      canvas.height = height * 3
      const ctx = canvas.getContext('2d')
      const angle = options.angle != null ? -options.angle : -20
      const radians = Angle.toRad(angle)
      const stepX = canvas.width / 4
      const stepY = canvas.height / 4
      for (let i = 0; i < 4; i += 1) {
        for (let j = 0; j < 4; j += 1) {
          if ((i + j) % 2 > 0) {
            ctx.setTransform(1, 0, 0, 1, (2 * i - 1) * stepX, (2 * j - 1) * stepY)
            ctx.rotate(radians)
            ctx.drawImage(img, -width / 2, -height / 2, width, height)
          }
        }
      }
      return canvas
    },
    open2() {
      this.$message({
        message: '保存成功',
        type: 'success'
      });
    },
    abc(target) {
      return target.position()
    },
    // lengthen(target,starth,startx,starty){
    //       if(target.size().width / 30 >= 7 && starty >= 570 && target.position().y <= (this.webPeople.length + this.javaPeope.length + 2)*30){
    //             return target.size(target.size().width + 60, starth)
    //             console.log('比爱')
    //       }
    //   this.datecoo.forEach(item => {
    //       //如果该节点比较长
    getDate() {
      let a = {
        six: '',
        seven: ''
      }
      this.date.newArrN.forEach((item, index) => {
        //先判断第一天是否是七，再判断结尾是否是六 排除这两种情况
        if (item == '六') {
          a.six = index * 30
          a.seven = a.six + 30
          this.datecoo.push(a)
          a = {}
        }

      })
    },
    //id查人名
    queryID(id){
      for(let i = 0; i < this.webPeople.length; i++){
        if(id == this.webPeople[i].ownerId){
          return this.webPeople[i].ownerName
        }
      }
      for(let i = 0; i < this.javaPeope.length; i++){
        if(id == this.javaPeope[i].ownerId){
          return this.javaPeope[i].ownerName
        }
      }
      for(let i = 0; i < this.PM.length; i++){
        if(id == this.PM[i].ownerId){
          return this.PM[i].ownerName
        }
      }
      for(let i = 0; i < this.PMM.length; i++){
        if(id == this.PMM[i].ownerId){
          return this.PMM[i].ownerName
        }
      }
    },
    //向上
    getY(target){
      for(let i = 0; i < this.plannerData.length; i++){ //遍历所有节点
        if(target.id == this.plannerData[i].id){    //找到所点的所在位置
          this.ceshi.push(target)
          for(let y = 0; y < this.plannerData.length; y++ ){ //再次遍历所有
            if(this.plannerData[i].preTaskId == this.plannerData[y].taskNo){
              this.arrDate.forEach(item =>{
                if(item.id == this.plannerData[y].id){
                  this.getY(item)
                }
              })
            }
          }
        }
      }
    },
    //向下
    getYtwo(target){
      for(let i = 0; i < this.plannerData.length; i++ ){
        if(target.id == this.plannerData[i].id){
          this.ceshi.push(target)
          for(let y = 0; y < this.plannerData.length; y++ ){
            if(this.plannerData[i].taskNo == this.plannerData[y].preTaskId){  
              this.arrDate.forEach(item =>{
                if(item.id == this.plannerData[y].id){
                  this.getYtwo(item)
                }
              })
            }
          }
        }
      }
    },
    //去重
    deweight(arr){
          return this.ceshi =  Array.from(new Set(arr));
    },
     //开始日期和结束日期算天数
     DateDiff(date1, date2){     
    var  startDate = Date.parse(date1);
    var  endDate = Date.parse(date2);
    if (startDate>endDate){
        return 0;
    }
    if (startDate==endDate){
        return 1;
    }
    var days=(endDate - startDate)/(1*24*60*60*1000);
    return  days;
    },
    //封装获取索引方法
    search(arr, dst) {
      var i = arr.length;
      while (i -= 1) {
        if (arr[i] == dst) {
          return i;
        }
      }
      return false;
    },
    open() {
      this.$alert('这是一段内容', '标题名称', {
        confirmButtonText: '确定',
        callback: action => {
          this.$message({
            type: 'info',
            message: `action: ${action}`
          });
        }
      });
    },
    addLine(graph, line) {
      const fromnode = this.map_data[line.source]
      const tonode = this.map_data[line.target]
      let marker1 = 'classic'
      let marker2 = 'circle'
      if (line.type == '变更订阅') {
        marker1 = 'classic'
        marker2 = 'diamond'
      } else if (line.type == '消息队列订阅') {
        marker1 = 'classic'
        marker2 = 'circlePlus'
      }
      graph.addEdge(new Shape.Edge(
        {
          source: fromnode,
          target: tonode,
          router: 'manhattan',
          connector: {
            name: 'rounded',
            args: {
              radius: 20,
            },
          },
          attrs: {
            line: {
              targetMarker: {
                size: 10,
                name: marker1,
              },
              sourceMarker: {
                size: 4,
                name: marker2,
              },
              stroke: '#46AD4d',
              strokeWidth: line.weight / 3 + 1,
            },
          },
        }))
    }
  },
  beforeRouteLeave(to, form, next) {
    this.$store.dispatch('SetHide', false)
    next()
  }
};
</script>
<style lang="scss" scoped>
  .el-header,
  .el-footer {
    background-color: #B3C0D1;
    color: #333;
    text-align: center;
    line-height: 60px;
  }
  .avue-main ::v-deep #avue-view{
    height: 90% !important;
  }
  .el-aside {
    background-color: #D3DCE6;
    color: #333;
    text-align: center;
    line-height: 200px;
  }
  .week{
    /* class="topDate" style="display:flex; width:`{{bb}}px`; margin-bottom: 5px;"  */
    display: flex;
    margin-bottom: 5px;
  }
  .el-main {
    background-color: #E9EEF3;
    color: #333;
    text-align: center;
    line-height: 160px;
  }
  /* .date div.list{
    border-right: 1px solid red;
  } */
  body>.el-container {
    margin-bottom: 40px;
  }
  .isHoliday{
    /* style="background:#d1cece;width: 30px; height: 1200px; float: left;opacity:0.3; */
    background-color: #d1cece;
    width: 30px;
    float: left;
    opacity: 0.3;
  }
  .el-container:nth-child(5) .el-aside,
  .el-container:nth-child(6) .el-aside {
    line-height: 260px;
  }
  
  .el-container:nth-child(7) .el-aside {
    line-height: 320px;
  }
  
  .prope {
    display: flex;
    flex-direction: column;
    position: absolute;
    line-height: 30px;
    top: 93px;
  }
  // style="position:absolute;left:101px;height:27px;width:100%;background-color: red;"
  .people-Title{
    position:absolute;
    left: 101px;
    height: 27px;
    background-color: #fffbe6;
  }
  .x6-graph-svg-stage rect {
    background-color: brown;
    opacity: 1
  }
  .pageFullScreen {
    height: 100%;
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    overflow: auto;
  }
  // .avue-main >>> .hheight{
  //   height: 90% !important;
  // }
  .today{
    /* style="background-color: #000; width: 6px;position: absolute; height: 1200px; float: left;opacity:0.3;" */
    background-color: #000;
    width: 6px;
    position: absolute;
    float: left;
    opacity: 0.3;
  }
  .week .headTitle:before{
    content: '';
    position: absolute;
    left: -8px;
    top:-27px;
    right: auto;
    height: 45px;
    width: 0.5px;
    background-color: #cbcbcb;
  }
  .dateTitle{
    position: absolute;
    top: -26px;
    left:50px;
    width:100px;
  }
  </style>
