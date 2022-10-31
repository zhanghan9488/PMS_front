<template>
  <div style="display:flex; background-color: white;" >
    <div>


      <el-row style="margin-top:10px;background-color: white;"> 

        <el-button type="primary"  @click="projectTaskMaintain()" style="width:105px" :plain="true">项目计划</el-button>
      </el-row>

      <el-tag type="warning"
        style="width:120px;text-align: center;margin-top: 5px;font-size: 14px;height: 31px;background-color: #ffffff;font-weight: 600;padding-left: 23px; margin-left: -10px;color:#2183d8">前 端
      </el-tag>
      <div style="display:flex;flex-direction:column;" class="date">
        <div v-for="index in webPeople" style="text-align:center;height: 29px;border-bottom: 1px solid #cbcbcb; font-size: 14px; line-height: 29px; background-color: #f8f8f8;"> {{index.ownerName}}</div>
      </div>
      
      <el-tag type="warning"
        style="width:120px;text-align: center;margin-top: -1px;font-size: 14px;height: 31px;background-color: #ffffff;font-weight: 600;padding-left: 23px; margin-left: -10px;color:#2183d8">后 端
      </el-tag>
      <div style="display:flex;flex-direction:column;" class="date">
        <div v-for="index in javaPeope" style="text-align:center;height: 29px;border-bottom: 1px solid #cbcbcb; font-size: 14px; line-height: 29px; background-color: #f8f8f8;"> {{index.ownerName}}</div>
      </div>
    </div>

    <el-main style="line-height:14px;width: 1500px; background-color: white;">
      <div style="height: 55px; background-color:white;">

      
      <div style="display:flex; width: 2000px;">
        <div v-for="(item,index) in date.dateArr" style="width:209.3px; text-align: center; margin-bottom: -8px;border-right: 1px solid #cbcbcb;line-height: 32px;">
          <!--  -->
          <span>{{item}}</span>
        </div>
      </div>

      <div style="display:flex; width: 2000px; margin-bottom: 5px;">
        <div v-for="(item,index) in date.newArrN" style="width:29px; height: 22px; text-align: center;line-height: 22px; border-top: 0.5px solid #cbcbcb;border-left: 0.5px solid #cbcbcb;border-bottom: 0.5px solid #cbcbcb; margin-top: 7.5px;">
          <!-- {{item.dayOfWeek}} -->
          <!-- v-if="item.dayOfWeek == 6" {{六}} -->
          <span v-if="item.dayOfWeek == 6"> 六</span>
          <span v-if="item.dayOfWeek == 1"> 一</span>
          <span v-if="item.dayOfWeek == 2"> 二</span>
          <span v-if="item.dayOfWeek == 3"> 三</span>
          <span v-if="item.dayOfWeek == 4"> 四</span>
          <span v-if="item.dayOfWeek == 5"> 五</span>
          <span v-if="item.dayOfWeek == 7"> 七</span>
        </div>
      </div>

    </div>

      <div style="display:flex;position:relative; top: 0; float: left;">
        <div v-for="(n,index) in date.newArrN" :key="index">
          <div  v-if="n.isHoliday == 1"  style="background:#d1cece;width: 30px; height: 650px; float: left;opacity:0.3;"></div>
          <div  v-if="n.isHoliday == 0"  style="width: 30px; height: 650px; float: left;opacity:0.3;"></div>
        </div>
      </div>

      <div id="my_map">
      </div>
    </el-main>
    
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
      nodebegin:'',
      nodeEnddate:'',
      nodeEndday:'',
      days:'',
      readonly:true,
      dialogVisible: false,
      ownerId:'',//负责人id
      id:'',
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
        name: '', //xiangmuMingzi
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
      //   nodes:[
      //     {
      //       id:'01',
      //       name:'日历'
      //     },
      //     {
      //       id:'02',
      //       name:'学生'
      //     },
      //     {
      //       id:'03',
      //       name:'老师'
      //     }
      //   ],
      //   lines:[
      //     {
      //       source:'0001',
      //       target:'0002',
      //       type:'接口关系',
      //       weight:1
      //     }
      //   ],
      // },
      webPeople: [],
      javaPeope:[],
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
    this.date = this.getWeek('2022-10-03', '2022-10-31', 1)
    this.getDate()
    console.log('x',this.plannerStart)
    // this.getPlannerDate()
    
  },
  computed: {
    ...mapGetters(['projectId']),
    $route: function () {
      this.$store.dispatch('SetHide', true)
    }
  },
  watch: {
  projectId(val) {
    // console.log('val',val)
    this.query.projectId = val
    this.getPlannerList()
    this.getPeopleList()
    },
    '$route'() {
      console.log('route')
    }
  },
  methods: {
    //日期
    getPlannerDate(){
      getPlannerDate(this.plannerStart,this.plannerEnd).then(res=>{
       
        this.date.newArrN = res.data.data
         console.log('日期res',this.date.newArrN)
      })
    },
    //计算日期
    // async  getEndDate () {
    //     const dat  = await getEndDate(this.nodebegin,this.days).then(res =>{
    //     return res
    //     })
    //     console.log('>>',dat.data)
    //     return this.nodeEnddate =  dat.data.data
    // },
    async  getEndDate () {
      await getEndDate(this.nodebegin,this.days).then(res =>{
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
        console.log('保存',res)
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
        console.log('11', res.data.data.ownerId)
      })
    },
    //获取节点
    getPlannerList() {
    getPlannerList(this.query.projectId).then(res => {
       this.plannerData = res.data.data.dispatchTasks
       this.noDispatchTask = res.data.data.noDispatchTask
       this.noPlans = res.data.data.noPlans
       this.plannerStart = res.data.data.start
       this.plannerEnd = res.data.data.end
       this.initmap(this.plannerData,this.noDispatchTask,this.noPlans)
      //  console.log('开始',this.plannerEnd)
      this.getPlannerDate()
    })
    },
    //获取人员
    getPeopleList(){
      getPeopleList(this.query.projectId).then(res =>{
        this.webPeople = res.data.data.前端工程师
        this.javaPeope = res.data.data.Java工程师
        console.log(this.javaPeope)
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
      if (newArr[0] > 1) {
        let n = (newArr[0] - 1) * 24 * 60 * 60 * 1000
        let h = this.msToDate(stoday.getTime() - n).withoutTime
        dateArr.unshift(h)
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
    initmap(app_data,noDispatchTask,noPlans) {
      this.initposition(app_data.length)
      let graph = new Graph({
        container: document.getElementById('my_map'),
        width: 2000,
        height: 800,
        grid: this.grid,
        zIndex:-11,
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
        highlighting: {
          embedding: {
            name: 'stroke',
            args: {
              padding: -1,
              attrs: {
                stroke: '#10d070',
              },
            },
          },
        },
      })
      // graph.drawBackground({
      //     color: '#ffffff',
      //   })
      // 定义背景，但是只有一张
      graph.drawBackground({
        zIndex:100,
        image : 'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fitem%2F202003%2F26%2F20200326170754_EeH5y.jpeg&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1668221267&t=753d71f3d90b485df188f0226957a716',
        position: {
          x: 0,
          y: 570,
        },
        size: {
          height: 230,
          width: 1800,
        }
      },
      )

      this.arrDate = []
      for (let i = 0; i < app_data.length; i++) {  
        this.arrDate.push(this.addNode(graph, app_data[i], 1, this.getposx(app_data[i]), this.getposy(app_data[i])))
      }
      for (let i = 0; i < noDispatchTask.length; i++) {  
        // this.arrDate.push(this.addNode(graph, app_data[i], 1, this.getposx(app_data[i]), this.getposy(app_data[i]))) //存储所有的target
        this.arrDate.push(this.addNodeC(graph,noDispatchTask[i], 1, this.getposxC(i,noDispatchTask[i].planDays),this.getposyC(i,noDispatchTask[i].planDays)))
      }
      // console.log('target', this.arrDate)
      this.addddd(graph)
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
      console.log(this.webPeople)

      for(let i = 0; i< this.webPeople.length; i ++ ){
        if(app_data.ownerName == this.webPeople[i].ownerName){
          let y= 30 + i * 30
          return y 
        }
      }
      for(let i = 0; i< this.javaPeope.length; i ++ ){
        if(app_data.ownerName == this.javaPeope[i].ownerName){
          let y= this.webPeople.length * 30 + 60 + i * 30
          return y 
        }
      }
    },
    getposxC(i,planDays) {
      if(i <= 10){
        return 30 + i * 150
        }
        if(i <= 20){
          return 30 + (i-11) * 150
        }
        if(i <= 30){
          return 30 + (i-21) * 150
        }
        if(i <= 45){
          return 30 + (i-31) * 150
        }
    },
    getposyC(i) {
        if(i <= 10){
          return   570
        }
        if(i <= 20){
          return 630
        }
        if(i <= 30){
          return 690
        }
        if(i <= 45){
          return 750
        }
      // }
    },
    //生成target

    addNode(graph, node, type, x, y) {

      // console.log('graph',graph)
      //第一种写法
      console.log('node', node)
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
      let name = node.taskName.slice(0,4)
      
      let width = node.planDays * 30 
      if(node.planDays >= 6){
        width = node.planDays * 30 + 60
      }
      const target = graph.addNode({
        shape: 'html',
        id:node.id,
        x: x,
        y: y,
        zIndex: 10,
        width: width,       //控制按钮的长宽
        height: 30,
        //第二种写法
        html() {
          const wrap = document.createElement('div')
          wrap.style.fontSize = '12px'
          wrap.style.width = '100%'
          wrap.style.height = '92%'
          wrap.style.display = 'flex'
          wrap.style.color ='#fff'
          wrap.style.alignItems = 'center'
          wrap.style.justifyContent = 'center'
          wrap.style.textAlign = 'center'
          wrap.style.borderRadius = '1px'
          wrap.style.margin = '0 auto'
          wrap.style.zIndex='11'
          wrap.innerHTML = `<div href="#" class="my-btn" data-title="${node.taskName}">${name}</div>`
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
            // wrap.style.border = '1px solid #fff'

          }
          else if (node.taskType == 4) {
            wrap.style.background = '#db7e52'//橙
            // wrap.style.border = '1px solid #fff'

          }
          else if (node.taskType == 5) {
            wrap.style.background = '#1bd55d'  //绿
            // wrap.style.border = '1px solid #fff'
          }
          else if (node.taskType == 6) {
            wrap.style.background = 'pink'  //绿
            // wrap.style.border = '1px solid #fff'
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
          margin-left: 4px;
          position: relative;
        }
        .my-btn:hover::after{
          content: attr(data-title);
          display: block;
          position: absolute;
          left: -50px;
          top:-25px; 
          background-color:red;
          width: 150px;
          height: 20px;
          z-index:10;
        }
      `)
      return target
    },
    addNodeB(graph, node, type, x, y) {
      let name = node.taskName.slice(0,4)
      let width = node.planDays * 30 
      const target = graph.addNode({
        shape: 'html',
        id:node.id,
        x: x,
        y: y,
        zIndex: 10,
        width: width,       //控制按钮的长宽
        height: 30,
        //第二种写法
        html() {
          const wrap = document.createElement('div')
          wrap.style.fontSize = '12px'
          wrap.style.width = '100%'
          wrap.style.height = '100%'
          wrap.style.display = 'flex'
          wrap.style.color ='#fff'
          wrap.style.alignItems = 'center'
          wrap.style.justifyContent = 'center'
          wrap.style.textAlign = 'center'
          wrap.style.borderRadius = '1px'
          wrap.style.margin = '0 auto'
          wrap.style.zIndex='11'
          wrap.innerHTML = `<div href="#" class="my-btn" data-title="${node.taskName}">${name}</div>`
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
            // wrap.style.border = '1px solid #fff'

          }
          else if (node.taskType == 4) {
            wrap.style.background = '#db7e52'//橙
            // wrap.style.border = '1px solid #fff'

          }
          else if (node.taskType == 5) {
            wrap.style.background = '#1bd55d'  //绿
            // wrap.style.border = '1px solid #fff'
          }
          else if (node.taskType == 6) {
            wrap.style.background = 'pink'  //绿
            // wrap.style.border = '1px solid #fff'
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
          margin-left: 4px;
          position: relative;
        }
        .my-btn:hover::after{
          content: attr(data-title);
          display: block;
          position: absolute;
          left: -50px;
          top:-25px; 
          background-color:red;
          width: 150px;
          height: 20px;
          z-index:10;
        }
      `)
      // const parent = graph.addNode({
      //   x: 200,
      //   y: 0,
      //   width: 240,
      //   height: 130.4,
      //   zIndex: 1,
      //   // label: 'Parent',
      //   attrs: {
      //     body: {
      //       fill: '#fffbe6',
      //       stroke: '#ffe7ba',
      //     },
      //     label: {
      //       fontSize: 12,
      //     },
      //   },
      //   data: {
      //     parent: true,
      //   },
      // })
      // parent.addChild(target)
      return target
      // this.alineaw(target)

    },
    addNodeC(graph, node, type, x, y) {
      let name = node.taskName.slice(0,4)
      let width = node.planDays * 30 
      const target = graph.addNode({
        shape: 'html',
        id:node.id,
        x: x,
        y: y,
        zIndex: 10,
        width: width,       //控制按钮的长宽
        height: 30,
        //第二种写法
        html() {
          const wrap = document.createElement('div')
          wrap.style.fontSize = '12px'
          wrap.style.width = '100%'
          wrap.style.height = '100%'
          wrap.style.display = 'flex'
          wrap.style.color ='#fff'
          wrap.style.alignItems = 'center'
          wrap.style.justifyContent = 'center'
          wrap.style.textAlign = 'center'
          wrap.style.borderRadius = '1px'
          wrap.style.margin = '0 auto'
          wrap.style.zIndex='11'
          wrap.innerHTML = `<div href="#" class="my-btn" data-title="${node.taskName}">${name}</div>`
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
            // wrap.style.border = '1px solid #fff'

          }
          else if (node.taskType == 4) {
            wrap.style.background = '#db7e52'//橙
            // wrap.style.border = '1px solid #fff'

          }
          else if (node.taskType == 5) {
            wrap.style.background = '#1bd55d'  //绿
            // wrap.style.border = '1px solid #fff'
          }
          else if (node.taskType == 6) {
            wrap.style.background = 'pink'  //绿
            // wrap.style.border = '1px solid #fff'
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
          margin-left: 4px;
          position: relative;
        }
        .my-btn:hover::after{
          content: attr(data-title);
          display: block;
          position: absolute;
          left: -50px;
          top:-25px; 
          background-color:red;
          width: 150px;
          height: 20px;
          z-index:10;
        }
      `)
      // const parent = graph.addNode({
      //   x: 200,
      //   y: 0,
      //   width: 240,
      //   height: 130.4,
      //   zIndex: 1,
      //   // label: 'Parent',
      //   attrs: {
      //     body: {
      //       fill: '#fffbe6',
      //       stroke: '#ffe7ba',
      //     },
      //     label: {
      //       fontSize: 12,
      //     },
      //   },
      //   data: {
      //     parent: true,
      //   },
      // })
      // parent.addChild(target)
      return target
      // this.alineaw(target)

    },
    //点击了
    addd(graph,e){
      graph.on('cell:click', (e) => { })
    },
     addddd(graph) {
      console.log('1', this.arrDate)
      // this.arryList = []
      let target = ''    //事件对象
      let starty = ''   //点击之前的y坐标
      let startx = ''   //点击之前的x的坐标
      let endx = ''     //结束x
      let endy = ''     //结束y
      let distance = '' //距离
      let startw = ''     //点击之前的宽度
      let starth = ''    //点击之前的高度
      // let arrx = [] //x坐标集合
      let nodexid ={
        
      }
      //双击
      
      // console.log('再之前',this.arryList)
      graph.on('node:mousedown', (e) => {  //鼠标按下
        // this.wrap.style.background = 'red'
        
        this.arryList = []
        this.ceshi = []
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
        //获取所点击节点同轴的所有
        this.arrDate.forEach(item => {
          if (item.position().y == starty) {
            this.arryList.push(item)
          }
          // nodexid.nodeid = item.id
          // nodexid.nodex = item.position().x
          // nodexid.nodew = item.position().x + item.size().width
          // this.arrx.push(nodexid)
          // nodexid = {}
        })
        this.getY(target)
        // this.getYtwo(target)
        //同轴排序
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
        //第一种情况所点击的节点为第一个
        // if (this.arryList[0].id == target.id) {
        //   // 获取第一个节点距离第二个节点的距离
        //   distance = this.arryList[1].position().x - target.position().x
        // }
        console.log('?',starty)
        //获取同组节点点击之前的坐标
        this.ceshi.forEach(item => {
          nodexid.nodeid = item.id
          nodexid.nodex = item.position().x
          nodexid.nodew = item.position().x + item.size().width
          this.arrx.push(nodexid)
          nodexid = {}
        })

        // console.log('renwu',this.plannerData)
        this.plannerData.forEach(item =>{
          if(target.id == item.id){
            this.days = item.planDays
          }
        })
      })
      
      //鼠标抬起
     graph.on('node:mouseup', async (e) => {
            let y = 1;
            let n = 0
            if(this.date.newArrN[(target.position().x + target.size().width)/30 -1].isHoliday == 1){
              for(let i = (target.position().x + target.size().width)/30 -1 ; i > target.position().x / 30; i--){
              // console.log('922',i)
              if(this.date.newArrN[i].isHoliday == 1){
                  n ++
                }
              if(this.date.newArrN[i].isHoliday == 0){
                console.log('nnnnnnnnnnnn',n)
                target.position(target.position().x - n * 30 , target.position().y)
                break
              }
            }
            }
            // console.log(target.position().x)
            // console.log((target.position().x + target.size().width)/30)
            if(this.date.newArrN[target.position().x/30].isHoliday==1 && this.date.newArrN[(target.position().x + target.size().width)/30 -1].isHoliday == 1){
              for(let i = target.position().x / 30; i < (target.position().x + target.size().width)/30; i++){
              // console.log('i',i)
              let a =  i -1
              // console.log(this.date.newArrN[i])
              if(this.date.newArrN[i].isHoliday == 1){
                a ++
                console.log('i',i)
                console.log('i',a)
              }
              if(a == i){
                target.position(startx,starty)
              }
            }
            }

           
            if(this.date.newArrN[target.position().x/30].isHoliday == 1){

           
            for(let i = target.position().x / 30 + 1; i< (target.position().x + target.size().width)/30; i++){
                if(this.date.newArrN[i].isHoliday == 1){
                  y ++
                }
                if(this.date.newArrN[i].isHoliday == 0){
                  console.log('xx111',i,y)
                target.position(target.position().x + y * 30 , target.position().y)
                break
              }
            }
            }
            // console.log('爱你哟',this.date.newArrN[(target.position().x + target.size().width)/30 -1])
            //尾部
           
            
           
       //尾部在周天
        // if(this.date.newArrN[(target.position().x + target.size().width)/30 - 1].isHoliday == 1){
        //       target.position(target.position().x - 30,target.position().y)
        // }
        // //头部在周天
        // if(this.date.newArrN[target.position().x / 30].isHoliday == 1){
        //      target.position(target.position().x + 30,target.position().y)
        // }
        this.nodebegin = this.date.newArrN[target.position().x / 30].pmsDate
        // console.log('有吗',this.nodebegin)
        // this.begin = 
        // if(this.date.newArrN[(target.position().x + target.size().width)/30 -1].isHoliday == 0){
          await this.getEndDate()
        // }
        
        let arrs =''
        let nodeB = target.position().x / 30 
        console.log('开始的位置',nodeB)
        console.log('后端计算出的',this.nodeEnddate)
        console.log('后端日期所在位置',this.nodeEndday)
        console.log('this.nodeEnddate',this.date.newArrN[2].pmsDate)
        // if(this.nodeEndday != ''){
        for(let i = 1; i<this.date.newArrN.length; i ++){
          if(this.nodeEnddate == this.date.newArrN[i].pmsDate){
            arrs = i
          }
        }
          target.size((arrs - nodeB)*30 + 30, 30)
        // }
       
      //   if(startx != target.position().x){

      //     // if(startw / 30 >=9 && starty < 570){
      //     //   target.size(startw,30)
      //     // }
      //   // console.log('riqi',this.date.newArrN)
      //   if((target.position().x + target.size().width)/30 <= this.date.newArrN.length  && target.position().y < 570){
        
      //     // console.log(this.date.newArrN[i].isHoliday)
          
      //     if(target.size().width / 30 <=5){
      //       //遇到长假期
      //       // if(this.this.date.newArrN[(target.position().x + target.size().width) / 30 ])
      //     //   for( let i = target.position().x / 30 -1; i<= (target.position().x + target.size().width)/30 ; i ++){
      //     // // console.log(i)
      //     // //情况一拖拽的节点的头部和尾部都属于假期则回到初始位置
      //     // // if(this.date.newArrN[target.position().x / 30])
          
      //     // if(this.date.newArrN[i].isHoliday == 1){
      //     //   //回到初始位置
            
      //     //   arrs.push(i)
      //     //   // console.log('111',arrs)
      //     //   if(arrs.push.length == target.size().width / 30 + 2){
      //     //     
      //     //   }
            
      //     // }
      //     //   }
      //       //短节点遇到假期
      //       if(this.date.newArrN[target.position().x / 30 -1].isHoliday == 1 && this.date.newArrN[(target.position().x + target.size().width)/30 ].isHoliday == 1){
      //         target.position(startx,starty)
      //       }
      //       //头部在周天
      //       
      //       }
      //       //头部在周六
      //       if(this.date.newArrN[(target.position().x + target.size().width) / 30 -1].isHoliday == 1 && this.date.newArrN[(target.position().x + target.size().width) / 30 -2].isHoliday == 1 && this.date.newArrN[target.position().x / 30].isHoliday == 0){
      //         target.position(target.position().x - 60,target.position().y)
      //       }
      //       //情况二如果节点的长度小于等于5该节点的末尾在周7则
            
            
      //       //情况4头部在周6 后续还得判断假期3天和4天的情况
      //       if(this.date.newArrN[target.position().x /30].isHoliday == 1 && this.date.newArrN[target.position().x /30 + 1].isHoliday == 1 && this.date.newArrN[(target.position().x + target.size().width)/30].isHoliday == 0){
      //         target.position(target.position().x + 60,target.position().y)
      //       }
      //       //情况3头部在周天
      //       if(this.date.newArrN[target.position().x / 30].isHoliday == 1){
      //         target.position(target.position().x + 30,target.position().y)
      //       }
      //       //占据周末且长度大于3
      //       if(target.size().width / 30 >= 4){
      //         if(this.date.newArrN[target.position().x / 30].isHoliday == 0 && this.date.newArrN[(target.position().x + target.size().width)/ 30].isHoliday == 0){
      //           // console.log('放心')
      //           for(let i = target.position().x / 30 + 1; i<(target.position().x + target.size().width)/ 30 -1; i ++){
      //             if(this.date.newArrN[i].isHoliday == 1){
      //               target.size(target.size().width + 30,30)
      //             }
      //           }
      //         }
      //       }
      //       // for(let i = target.position().x / 30 -1; i< (target.position().x + target.size().width)/30 + 1; i++){
      //       //   if(this.date.newArrN[i].is == 1){
      //       //     target.position(startx,starty)
      //       //   }
              
      //       // }
      //     }

      //     if(target.size().width / 30 > 5 && target.size().width /30 <7){
      //       //长节点假期情况
      //       let y = 1;
      //       for(let i = target.position().x / 30 + 1; i< (target.position().x + target.size().width)/30; i++){
      //           if(this.date.newArrN[i].isHoliday == 1){
      //             y ++
      //           }
      //           if(this.date.newArrN[i].isHoliday == 0){
      //             console.log('xx111',i,y)
      //           target.position(target.position().x + y * 30 , target.position().y)
      //           break
      //         }

              
              
      //         // if(this.date.newArrN[i].is == 1){
      //         //   target.position(startx,starty)
      //         // }
              
      //       }
      //       //尾部在周6和7之间
      //       if(this.date.newArrN[(target.position().x + target.size().width)/30 - 1].isHoliday == 1 && this.date.newArrN[target.position().x / 30].isHoliday == 0 ){
      //         // if(target.size().width/30 <9){
      //         // target.size(target.size().width + 30 , 30)
      //         // }
      //         target.position(target.position().x - 30,target.position().y)
      //       // }
      //       }
      //       //头部在周6
      //       if(this.date.newArrN[target.position().x /30].isHoliday == 1 && this.date.newArrN[target.position().x /30 + 1].isHoliday == 1){
      //         if(target.size().width/30 <9){
      //         target.size(target.size().width + 60 , 30)
      //         }
      //         target.position(target.position().x + 60,target.position().y)
              
      //       }
      //       //头部在67之间
      //       if(this.date.newArrN[target.position().x / 30].isHoliday == 1 && this.date.newArrN[target.position().x / 30 + 1].isHoliday == 0){
      //         target.position(target.position().x + 30,target.position().y)
      //         if(target.size().width/30 <9){
      //         target.size(target.size().width + 60 , 30)
      //         }
      //       }
      //       //把67覆盖了
      //       if(target.size().width/30 <9){

            
      //       if(this.date.newArrN[target.position().x / 30].isHoliday == 0 && this.date.newArrN[(target.position().x + target.size().width)/ 30].isHoliday == 0){
      //           // console.log('放心')
      //           for(let i = target.position().x / 30 + 1; i<(target.position().x + target.size().width)/ 30 -1; i ++){
      //             if(this.date.newArrN[i].isHoliday == 1){
      //               target.size(target.size().width + 30,30)
      //               // target.position(target.position().x + 30 , target.position().y)
      //             }
      //           }
      //       }
      //     }
      //     }

      //     if(target.size().width / 30 >= 7){
      //       let z = 0
      //       let y = 1;
      //       for(let i = target.position().x / 30 + 1; i< (target.position().x + target.size().width)/30; i++){
      //           if(this.date.newArrN[i].isHoliday == 1){
      //             y ++
      //           }
      //           if(this.date.newArrN[i].isHoliday == 0){
      //             console.log('xx111',i,y)
      //           target.position(target.position().x + y * 30 , target.position().y)
      //           break
      //         }

              
              
      //         // if(this.date.newArrN[i].is == 1){
      //         //   target.position(startx,starty)
      //         // }
              
      //       }
      //       if(starty >= 570){
      //         for(let i = target.position().x / 30 + 1; i< (target.position().x + target.size().width)/30; i++){
      //           if(this.date.newArrN[i].isHoliday == 1){
      //             z ++
      //             // if(this.date.newArrN[i].isHoliday == 1){
      //             // console.log('xx111',i,y)
      //             // console.log('yyyyyyyyyyyyyyyy')

                  
      //             //   if(this.date.newArrN[i + 1].isHoliday == 0){
      //             //     // break
      //             //   }
      //           // }
      //          }
      //          if(z != 0 && this.date.newArrN[i].isHoliday == 0){
      //           target.size(target.size().width + z * 30 , 30)
      //           console.log(target.position().x)
      //           break
      //          }
               
      //       }
           
      //       }
      //       else {
      //         let y = 0
      //         if(this.date.newArrN[(target.position().x + target.size().width)/30 ].isHoliday == 1){
      //         // if(target.size().width/30 <9){
      //         // target.size(target.size().width + 30 , 30)
      //         // }
      //         // console.log('111111111111111111111')
      //         target.position(target.position().x - 30,target.position().y)
      //       // }
      //         }
      //         if(this.date.newArrN[target.position().x / 30].isHoliday == 1 && this.date.newArrN[target.position().x / 30 + 1].isHoliday == 0){
      //         target.position(target.position().x + 30,target.position().y)
      //         if(target.size().width/30 <9){
      //         target.size(target.size().width + 60 , 30)
      //         }
      //         }
      //         //头部在67甚至更多之前
      //         for(let i = target.position().x / 30 ; i< (target.position().x + target.size().width)/30; i++){
      //           if(this.date.newArrN[i].isHoliday == 1){
      //             y ++
      //           }
      //           if(this.date.newArrN[i].isHoliday == 0){
      //             console.log('xx111',i,y)
      //           target.position(target.position().x + y * 30 , target.position().y)
      //           break
      //         }
      //         }
      //         //尾部更多
      //         for(let i = (target.position().x + target.size().width)/30 -1;  i<target.position().x; i--){
      //           if(this.date.newArrN[i].isHoliday == 1){
      //             y ++
      //           }
      //           if(this.date.newArrN[i].isHoliday == 0){
      //             console.log('xx111',i,y)
      //           target.position(target.position().x - y * 30 , target.position().y)
      //           break
      //         }
      //         }
      //     }
      //     }
      //   }
      // }

      //   if(target.position().x < 0 || target.position().x + target.size().width > (this.date.eveArr.length) * 30){
      //     target.position(startx,starty)
      //   }
      //   // console.log('日期',target.size().watch)
      //   if(target.position().y == 0 || target.position().y == (this.webPeople.length + 1) * 30){
      //     target.position(startx,starty)
      //   }
      //   if(target.position().y > (this.webPeople.length + this.javaPeope.length + 1)*30 && target.position().y < 570){
      //     target.position(startx,starty)
      //   }
      //   if(starty > 570 && target.position().y < (this.webPeople.length + this.javaPeope.length + 1)*30){
      //     this.datecoo.forEach(item => {
      //       if(target.position().x < item.six && target.position().x + target.size().width > item.seven + 30){
      //       // return target.size(target.size().width + 60, starth)
      //       }
      //       if(item.seven + 30 == target.position().x + target.size().width && target.position().x <= item.seven - 60){
      //       //  return target.size(target.size().width - 60, starth)
      //       return target.position(target.position().x - 60 ,target.position().y)
      //       }
      //       //第三种情况头部在星期6
      //       if(item.six == target.position().x){
      //         // return target.size(target.size().width + 60, starth)
      //         return target.position(target.position().x + 60 ,target.position().y)
      //       }
      //     })
      //   }
      //   if(starty >= 570){
      //     this.noDispatchTask.forEach(item =>{
      //       if(target.id == item.id){
      //         this.plannerData.push(item)
      //       }
      //     })
      //     // this.plannerData.push(target)
      //     }
      // //   //备战席拖拽到排期
       


      //   //排期拖回备战
        if(startx != target.position().x || starty != target.position().y ){
          if(starty <= (((this.javaPeope.length + this.webPeople.length)+2)*30) && target.position().y > 570){
          this.nodeData.id = target.id
          // if(target.position().y / 30 >= this.webPeople.length + 2 ){
          //   let num = target.position().y - ((this.webPeople.length + 2) * 30)
          //   this.nodeData.ownerId = this.javaPeope[num/30].ownerId
          //   console.log('后端',this.javaPeope[num/30].ownerId)
          // }else{
          //   let numA = (target.position().y - 30)/30
          //   this.nodeData.ownerId = this.webPeople[numA].ownerId
          //   console.log('前端',this.webPeople[numA].ownerName)
          // }
          // console.log('target.id',this.plannerData)
          this.nodeData.planBeginTime = this.date.eveArr[target.position().x / 30] + ' ' + '00:00:00'
          this.nodeData.planEndTime = this.date.eveArr[(target.position().x + target.size().width)/30 - 1 ] + ' ' + '00:00:00'
          this.plannerData.forEach(item =>{
            // console.log('item',item.id)
            // console.log('item',target.id)
            // console.log()
            if(target.id == item.id){
              // console.log('item',item.planDays)
              this.nodeData.planDays = item.planDays
              this.nodeData.taskNo = item.preTaskId
              console.log( this.ownerId )
            }
          })
          //拖拽回备选之后节点缩小2
          this.list.push(this.nodeData)
          if(target.size().width / 30 >=7 && target.size().width / 30 <= 12){
            target.size(target.size().width - 60, starth)
          }
          this.amendNode()
        }
        }
      //   //
        if (startx != target.position().x) {
          
          this.arrDate.forEach(item => {
            if (item.position().y == starty) {
              this.endy.push(item)
            }
          })
          //后续节点不允许拖拽到前置节点(后续节点只认第一个)
          for (let y = 1; y < this.ceshi.length; y++) {
            if (target.id == this.ceshi[y].id) {
              if (this.ceshi[y].position().x < this.ceshi[y - 1].position().x + this.ceshi[y - 1].size().width) {
                this.ceshi[y].position(startx, starty)
              }
              console.log(this.ceshi[y].position().x)
              console.log(this.ceshi[y - 1].position().x + this.ceshi[y - 1].size().width)
            }
          }
          if(starty < 570){
          //拖拽移动到周末节点延长
          // if (target.position().x != startx) {
          //   if(target.size().width / 30 < 8){
          //   // this.lengthen(target, starth, startx)
          //   }
          //   console.log('11',target.size().width)
          //   if(target.size().width / 30 >= 8){
          //     this.datecoo.forEach(item => {
          //       if(target.position().x == item.seven){  
          //         // return target.size(target.size().width + 30, starth)
          //         return target.position(target.position().x + 30 ,target.position().y)
          //       }
          //       if(item.six == target.position().x){
          //         // return target.size(target.size().width + 60, starth)
          //         return target.position(target.position().x + 60 ,target.position().y)
          //       }
          //     })
          //   }
          // }
          //节点缩小
          // for (let i = 0; i < this.arrx.length; i++) {
          //   for (let y = 0; y < this.datecoo.length; y++) {
          //     if (this.arrx[i].nodex <= this.datecoo[y].six && this.arrx[i].nodew >= this.datecoo[y].seven && this.arrx[i].nodeid != target.id) {
          //       this.ceshi.forEach(item => {
          //         if (this.arrx[i].nodeid == item.id) {
          //           if (item.position().x <= this.datecoo[y].seven && item.position().x + item.size().width <= this.datecoo[y + 1].six) {
          //             item.size(item.size().width - 60, 30)
          //           }
          //         }
          //       })
          //     }
          //   }
          // }
        }
          // if (target.position().x != startx || target.position().y != starty) {
          //   if(target.size().width / 30 < 8){
          //   if(starty < 570){
          //   for (let i = 0; i < this.datecoo.length; i++) {
          //     if (this.datecoo[i].seven == startx) {  //第一种情况 有个bug
          //       target.size(target.size().width - 30, 30)
          //     }
          //     if (this.datecoo[i].six == startx) {
          //       target.size(target.size().width - 60, 30)
          //     }
          //     if (startx < this.datecoo[i].six && this.datecoo[i].seven < startx + startw) {
          //       target.size(target.size().width - 60, 30)
          //     }
          //   }
          // }
          // }
          // }
          for (let i = 0; i < this.ceshi.length; i++) {
            if (target.id == this.ceshi[i].id) {
              this.xx = i
            }
          }
          for (let i = this.xx; i < this.ceshi.length - 1; i++) {
            if (this.ceshi.length != 1) {
              // if(target.position().x + target.size().width > this.ceshi[i].position().x){
              //   this.ceshi[i].position(target.position().x + target.size().width,this.ceshi[i].position().y)
              // }
              if (this.ceshi[i].position().x + this.ceshi[i].size().width > this.ceshi[i + 1].position().x) {
                this.ceshi[i + 1].position(this.ceshi[i].position().x + this.ceshi[i].size().width, this.ceshi[i + 1].position().y)
                // this.lengthen(this.ceshi[i + 1], starth)
                // if(this.ceshi[i + 1].position)
              }
            }
          }
          //同轴
          // console.log(this.arryList)
          // for(let i = 0; i < this.arryList.length; i++){
          //   for(let y = 0; y < this.arryList.length; y++){
          //     if(this.arryList[i].position().x < this.arryList[y].position().x + this.arryList[y].width && this.arryList[i].position().x > this.arryList[y].position().x){
          //       this.arryList[i].position(this.arryList[y].position().x + this.arryList[y].width,this.arryList[i].position().y)
          //     }
          //   }
          // }
          for (let i = 0; i < this.arrDate.length; i++) {
            if (target.position().y == this.arrDate[i].position().y & this.arrDate[i].id != target.id) {
              //第一种情况当前所选节点被另外一个节点覆盖
              if (target.position().x <= this.arrDate[i].position().x && target.position().x + target.size().width >= this.arrDate[i].position().x + this.arrDate[i].size().width) {
                this.arrDate[i].position(target.position().x + target.size().width, target.position().y)
                // this.lengthen( this.arrDate[i],starth)
                // this.lengthen(this.arrDate[i], starth)
                // console.log(this.arrDate[i])
                // if(target.size().width){
                // }
                if (target.size().width > startw) {
                  this.arrDate[i].size(this.arrDate[i].size().width - 60, 30)
                }
              }
              // if( target.position().x >= this.arrDate[i].position().x && target.position().x < this.arrDate[i].position().x + this.arrDate[i].size().width){
              // this.arrDate[i].position(target.position().x + target.size().width,target.position().y)
              // }
              // if( target.position().x )
            }

          }
        }
      //   //备战席拖拽到上面
        if(startx != target.position().x || starty != target.position().y ){
          if(target.position().y <= (this.webPeople.length + this.javaPeope.length + 2)*30){
          // this.lengthen(target,starth,startx,starty)
          if(target.position().y <= (((this.javaPeope.length + this.webPeople.length)+2)*30)){
          this.nodeData.id = target.id
          if(target.position().y / 30 >= this.webPeople.length + 2 ){
            let num = target.position().y - ((this.webPeople.length + 2) * 30)
            this.nodeData.ownerId = this.javaPeope[num/30].ownerId
            console.log('后端',this.javaPeope[num/30].ownerId)
          }else{
            let numA = (target.position().y - 30)/30
            this.nodeData.ownerId = this.webPeople[numA].ownerId
            console.log('前端',this.webPeople[numA].ownerName)
          }
          console.log('target.id',this.date.eveArr[target.position().x / 30])
          this.nodeData.planBeginTime = this.date.eveArr[target.position().x / 30] + ' ' + '00:00:00'
          this.nodeData.planEndTime = this.date.eveArr[(target.position().x + target.size().width)/30 - 1 ] + ' ' + '00:00:00'
          if(this.nodeData.planBeginTime == this.nodeData.planEndTime){
            this.nodeData.planDays = 1
          }
          this.plannerData.forEach(item =>{
            // console.log('item',item.id)
            // console.log('item',target.id)
            // console.log()
            if(target.id == item.id){
              // console.log('item',item.planDays)
              this.nodeData.planDays = item.planDays
              this.nodeData.taskNo = item.preTaskId
              console.log( this.ownerId )
            }
          })
          this.list.push(this.nodeData)
          this.amendNode()
        }
        }
      }
        // }
      })
      //鼠标双击
      graph.on('node:dblclick', (e) => {
        this.id = target.id
        // this.form.resource = this.queryID(target.id)
        // console.log('..',this.queryID(target.id))
        this.getProjectDetail()
        this.dialogVisible = true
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
      // console.log('封装',target.position())
      return target.position()
    },
    // lengthen(target,starth,startx,starty){
    //       if(target.size().width / 30 >= 7 && starty >= 570 && target.position().y <= (this.webPeople.length + this.javaPeope.length + 2)*30){
    //             return target.size(target.size().width + 60, starth)
    //             console.log('比爱')
    //       }
    //   this.datecoo.forEach(item => {
    //       //如果该节点比较长
          
    //       //第一种情况末尾在6和7之间
    //       if(item.seven == target.position().x + target.size().width){
    //       //  return target.size(target.size().width + 60, starth)
    //       return target.position(target.position().x - 30 ,target.position().y)
    //       }
    //       //第二种情况尾部在星期7
    //       if(item.seven + 30 == target.position().x + target.size().width && target.position().x <= item.seven - 60){
    //       //  return target.size(target.size().width - 60, starth)
    //       return target.position(target.position().x - 60 ,target.position().y)
    //       }
    //       //第三种情况头部在星期6
    //       if(item.six == target.position().x){
    //         // return target.size(target.size().width + 60, starth)
    //         return target.position(target.position().x + 60 ,target.position().y)
    //       }
    //       //第四种情况头部在67之间
    //       if(target.position().x == item.seven){  
    //         // return target.size(target.size().width + 30, starth)
    //         return target.position(target.position().x + 30 ,target.position().y)
    //       }
    //       //第五种情况节点把周末覆盖了
    //       if(target.position().x < item.six && target.position().x + target.size().width > item.seven + 30 && target.size().width /30 < 7){
    //         return target.size(target.size().width + 60, starth)
    //       }
    //       //第6种情况 节点在周7拖到周6  存疑
    //       if(startx == item.seven){
    //         if(target.position().x == item.six && target.position().x + 60 == item.seven){
    //           return target.size(target.size().width + 30, starth)
    //         }
    //       }
    //       //第7种情况

    //     })
    // },
    // calculate(){
    //   // return console.log(this.ceshi)
    //   for(let i = 0; i < this.arrx.length; i++ ){
    //     for(let y = 0; y < this.datecoo.length; y ++){
    //       if(this.arrx[i].nodex == this.datecoo[y].six){
    //         for(let x = 0; x < this.ceshi.length; x ++){
    //           if(this.arrx[i].id == this.ceshi[x].id){
    //             this.ceshi[x].
    //           }
    //         }
    //       }
    //     }
    //   }
    // },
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
    },
    //向上
    getY(target){
      for(let i = 0; i < this.plannerData.length; i++){ //遍历所有节点
        if(target.id == this.plannerData[i].id){    //找到所点的所在位置
          this.ceshi.push(target)
          for(let y = 0; y < this.plannerData.length; y++ ){ //再次遍历所有
           
            if(this.plannerData[i].preTaskId == this.plannerData[y].taskNo){
              console.log('i',this.plannerData[i].preTaskId)
              console.log('y',this.plannerData[y].preTaskId)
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
      //console.log('add line ' + line.source + ' ' + line.target)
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
  
<style>
  .el-header,
  .el-footer {
    background-color: #B3C0D1;
    color: #333;
    text-align: center;
    line-height: 60px;
  }
  
  .el-aside {
    background-color: #D3DCE6;
    color: #333;
    text-align: center;
    line-height: 200px;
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
  
  .x6-graph-svg-stage rect {
    background-color: brown;
    opacity: 1
  }
  </style>
