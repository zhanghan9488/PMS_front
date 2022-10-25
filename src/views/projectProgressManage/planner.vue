<template>
    <div style="display:flex;">
      <div>
  
  
        <el-row>
  
          <el-button type="info" size="small" @click="dialogFormVisible = true">新增任务</el-button>
          <el-dialog title="新增任务" :visible.sync="dialogFormVisible" :append-to-body="true"
            style="width:1500px;margin:auto">
            <el-form :model="form">
              <el-form-item label="任务名称" :label-width="formLabelWidth">
                <el-input v-model="form.name" autocomplete="off"></el-input>
              </el-form-item>
              <el-form-item label="人员" :label-width="formLabelWidth">
                <el-select v-model="form.region" placeholder="请选择人员" style="width:100%">
                  <el-option label="区域一" value="shanghai"></el-option>
                  <el-option label="区域二" value="beijing"></el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-button @click="dialogFormVisible = false">取 消</el-button>
              <el-button type="primary" @click="dialogFormVisible = false">确 定</el-button>
            </div>
          </el-dialog>
  
        </el-row>
  
        <el-tag type="warning"
          style="width:120px;text-align: center;margin-top: 5px;font-size: 14px;height: 31px; margin-left: -10px;color:chocolate">前 端
        </el-tag>
        <div style="display:flex;flex-direction:column; border-top: 1px solid red;">
          <div v-for="index in prope" style="border-bottom:1px solid red;text-align:center;height: 29px;"> {{index}}</div>
        </div>
        <!-- <el-tag type="warning"
          style="width:120px;text-align: center;margin-top: 5px;font-size: 14px; margin-left: -10px;color:chocolate">后 端
        </el-tag>
        <div style="display:flex;flex-direction:column; border-top: 1px solid red; margin-top: 5.7px;">
          <div v-for="index in prope" style="border-bottom:1px solid red;text-align:center;height: 29px;"> {{index}}</div>
        </div> -->
  
        <!-- <div v-for="o in 8" :key="o" class="text item">
          <p style="background:red;width: 590px; height: 100px;position:absolute;top: 73px;left: 120px;margin-right: 20px;margin-top: 10px; float: left;"></p>
        </div> -->
        <!-- <div v-for="(n,index) in date.dateArr" :key="index" :data-length-n="date.dateArr.length">1</div> -->
  
      </div>
  
      <!-- <div style="display:flex;">
        <div v-for="(item,index) in date.dateArr" style="width:212.8px; text-align: center;">
          {{item}}
        </div>
      </div> -->
      <!-- <div style="display:flex;">
        <div v-for="(item,index) in date.newArrN" style="width:30.4px; text-align: center;">
          {{item}}
        </div>
      </div> -->
  
      <el-main style="line-height:14px;width: 1500px;">
        <div style="display:flex; width: 2000px;margin-bottom: 5px;">
          <div v-for="(item,index) in date.dateArr" style="width:212.8px; text-align: center;">
            {{item}}
          </div>
        </div>
  
        <div style="display:flex; width: 2000px; margin-bottom: 5px;">
          <div v-for="(item,index) in date.newArrN" style="width:30px; text-align: center;">
            {{item}}
          </div>
        </div>
  
        <div style="display:flex;position:relative; top: 0; float: left;">
          <div v-for="(n,index) in date.dateArr" :key="index" style="background:darkturquoise;width: 60px; height: 720px; margin-left: 150px; float: left;"></div>
        </div>
  
        <div id="my_map">
        </div>
      </el-main>
  
    </div>
  </template>
  <script>
  import "@antv/x6-vue-shape";
  import { Graph, Cell, Node, Color, Dom } from '@antv/x6';
  import {getPlannerList,getPeopleList} from '@/api/projectInforManage/planner';
  import insertCss from 'insert-css'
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
        plannerData:[],
        value1: '',
        xx:'',
        
        endy:[], //获取点击之后的同轴
        //   app_data:{
        ceshi:[],
        datecoo: [],
        date: [],
        arrY: [],
        dialogFormVisible: false,
        arryList: [],
        arrDate: [],
        nodey:[],
        form: {
          name: '',
          region: '',
          date1: '',
          date2: '',
          delivery: false,
          type: [],
          resource: '',
          desc: ''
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
        prope: ['李康', '周童'],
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
      this.getPlannerList()
      this.getPeopleList()
      this.date = this.getWeek('2022-10-03', '2022-11-13', 1)
      console.log('date', this.date)
      console.log('this', this)
      // console.log('日期',this.getAll('2019-12-01', '2019-12-04'))
      this.getDate()
      
    },
    methods: {
      //获取节点
      getPlannerList() {
      let projectId = 0 
      getPlannerList(projectId).then(res => {
         this.plannerData = res.data.data.dispatchTasks
         this.initmap(this.plannerData)
      })
      },
      //获取人员
      getPeopleList(){
        let projectId = '1583261147616178177'
        getPeopleList(projectId).then(res =>{
          console.log('EDG',res)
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
        var dateArr = new Array();
        let newArr = new Array();  // 时间段的每天时间
        let eveArr = new Array();
        var stimeArr = begin.split("-");//=>["2018", "01", "01"]
        var etimeArr = end.split("-");//=>["2018", "01", "30"]
        // console.log(stimeArr,etimeArr);
  
        var stoday = new Date();
        stoday.setUTCFullYear(stimeArr[0], stimeArr[1] - 1, stimeArr[2]);
        var etoday = new Date();
        etoday.setUTCFullYear(etimeArr[0], etimeArr[1] - 1, etimeArr[2]);
  
        var unixDb = stoday.getTime();//开始时间的毫秒数
        var unixDe = etoday.getTime();//结束时间的毫秒数
  
        for (var k = unixDb; k <= unixDe;) {
          let needJudgeDate = this.msToDate(parseInt(k)).withoutTime;
          eveArr.push(needJudgeDate)
          newArr.push(new Date(needJudgeDate).getDay())
          //  console.log(needJudgeDate,new Date(needJudgeDate).getDay(),newArr);
          // eveArr.push(new Date(needJudgeDate).getDay())
          //不加这个if判断直接push的话就是已知时间段内的所有日期
          if (new Date(needJudgeDate).getDay() === weekNum) {
            dateArr.push(needJudgeDate);
          }
          k = k + 24 * 60 * 60 * 1000;
        }
        if (newArr[0] > 1) {
          let n = (newArr[0] - 1) * 24 * 60 * 60 * 1000
          let h = this.msToDate(stoday.getTime() - n).withoutTime
          // console.log(msToDate(stoday.getTime()-n).withoutTime);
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
      initmap(app_data) {
        console.log('app_____',app_data)
        this.initposition(app_data.length)
        var graph = new Graph({
          container: document.getElementById('my_map'),
          width: 2000,
          height: 840,
          grid: this.grid,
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
        //定义背景，但是只有一张
        // graph.drawBackground({
        //   image : 'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fitem%2F202003%2F26%2F20200326170754_EeH5y.jpeg&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1668221267&t=753d71f3d90b485df188f0226957a716',
        //   color: '#000',
        //   position: {
        //     x: 100,
        //   },
        //   size: {
        //     height: 100,
        //     width: 1500
        //   }
        // },
        // )
        //Graph.registerBackground('https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fitem%2F202003%2F26%2F20200326170754_EeH5y.jpeg&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1668221267&t=753d71f3d90b485df188f0226957a716', watermark)
        // graph.addNode({
        //   x: 40,
        //   y: 40,
        //   width: 240,
        //   height: 160,
        //   zIndex: 1,
        //   label: 'Parent\n(try to move me)',
        //   attrs: {
        //     label: {
        //       refY: 120,
        //       fontSize: 12,
        //     },
        //     body: {
        //       fill: '#fffbe6',
        //       stroke: '#ffe7ba',
        //     },
        //   },
        // }),
        graph.addNode({
          x: 2,
          y: 652,
          width: 1840,
          height: 187,
          zIndex: 1,
          label: '任务区域',
          // disableMove : false,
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
  
        // graph.on('node:change:parent', ({ node }) => {
        //   node.attr({
        //     label: {
        //       text: 'Child\n(embed)',
        //     },
        //   })
        // })
        console.log('app_data',app_data) 
        this.arrDate = []
        // this.arryList = []
        // this.addNode(graph, app_data.nodes[2], 0, 650, 300)
        for (let i = 0; i < app_data.length; i++) {
          // this.arrDate = []
          // console.log('111',app_data.nodes.length)
          // this.addNode(graph, app_data.nodes[i], 1, this.getposx(app_data.nodes.length - 1, i - 1), this.getposy(app_data.nodes.length - 1, i - 1)) //原版
          // this.addNode(graph, app_data.nodes[i], 1, this.getposx(app_data.nodes.length - 1, i - 1), this.getposy(1, 1)) //动态生成target
          //
          
          this.arrDate.push(this.addNode(graph, app_data[i], 1, this.getposx(app_data[i]), this.getposy(app_data[i]))) //存储所有的target
        }
        // console.log('target', this.arrDate)
        this.addddd(graph)
        // console.log(this.a)
        // app_data.nodes.forEach((item,index) =>{
        //   // console.log('item',item)
        //   this.addNode(graph,item,1,this.getposx(index - 1, index - 1), this.getposy(index - 1, index - 1))
        // })
        // for (let i = 0; i < app_data.lines.length; i++) {
        //   this.addLine(graph, app_data.lines[i])
        // }
        // console.log('graph',graph.on(target){
        // graph.on('node:target', () => { console.log(1) })
        // })
        // parent.addChild(target)
        // console.log('target',target)
      },
  
      //计算x坐标
      getposx(app_data) {
        // console.log('切割',app_data)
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
        for(let i = 0; i<=this.prope.length; i ++ ){
          if(app_data.ownerName == this.prope[i]){
            return 30 + i* 30
          }
        }
      },
      //生成target
  
      addNode(graph, node, type, x, y) {
        // console.log('graph',graph)
        //第一种写法
        // console.log('node', node)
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
        const target = graph.addNode({
          shape: 'html',
          id:node.id,
          x: x,
          y: y,
          zIndex: 1,
          width: width,       //控制按钮的长宽
          height: 30,
          //第二种写法
          html() {
            const wrap = document.createElement('div')
            wrap.style.fontSize = '12px'
            wrap.style.width = '100%'
            wrap.style.height = '100%'
            wrap.style.display = 'flex'
            wrap.style.alignItems = 'center'
            wrap.style.justifyContent = 'center'
            wrap.style.textAlign = 'center'
            wrap.style.borderRadius = '1px'
            wrap.style.margin = '0 auto'
            wrap.innerHTML = `<div href="#" class="my-btn" data-title="${node.taskName}">${name}</div>`
            if (node.taskState == 3) {
              wrap.style.background = 'yellow'
              // wrap.style.border = '1px solid #fff'
  
            } else {
              wrap.style.background = '#f64040'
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
            width: 150px;
            height: 20px;
            z-index:100;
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
        // this.arryList = []
        let target = ''    //事件对象
        let starty = ''   //点击之前的y坐标
        let startx = ''   //点击之前的x的坐标
        let endx = ''     //结束x
        let endy = ''     //结束y
        let distance = '' //距离
        let startw = ''     //点击之前的宽度
        let starth = ''    //点击之前的高度
        let arrx = [] //x坐标集合
        let nodexid ={
          
        }
        // console.log('再之前',this.arryList)
        graph.on('node:mousedown', (e) => {  //鼠标按下
          // this.wrap.style.background = 'red'
          console.log('e', this.arrDate)
          console.log('e2', e)
          this.arryList = []
          this.ceshi = []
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
            nodexid.nodeid = item.id
            nodexid.nodex = item.position().x
            nodexid.nodew = item.position().x + item.size().width
            arrx.push(nodexid)
            nodexid = {}
          })

          //拿到所有节点移动以前的坐标

          console.log('arrx',arrx)  //同轴
          console.log('this.plannerData',this.plannerData)  //后端
          console.log('this.arrDate',this.arrDate) //antvx6
          //判断所点击节点是否是前置任务，将所有任务存入同一个数组
          //循环所有的后端数据
          // for(let i = 0; i < this.plannerData.length; i++){
          //   //判断所点击的节点是否是前置任务
          //   if(this.plannerData[i].id == target.id && this.plannerData[i].preTaskId == 0){      
          //       this.nodey.push(target)
          //       //遍历后端数据，找到和所点击前置任务相同的preTaskId的后续任务
          //       this.plannerData.forEach(item =>{
          //         if(this.plannerData[i].taskNo == item.preTaskId ){
          //           //找到后续任务后在target中找到该任务并存在nodey
          //           // this.getY(item)
          //           this.arrDate.forEach(itemm =>{
          //             if(itemm.id == item.id){
          //               this.nodey.push(itemm)
          //             }
          //           })
          //           // this.getY()
          //         } 
          //         // if(item.taskNo == item.preTaskId){
          //         //   this.arrDate.forEach(itemm =>{
          //         //     if(itemm.id == item.id){
          //         //       this.nodey.push(itemm)
          //         //     }
          //         //   })
          //         // } 
          //       })
          //   }
          //   if(this.plannerData[i].id == target.id && this.plannerData[i].preTaskId != 0){
          //     this.nodey.push(target)
          //     this.plannerData.forEach(item =>{
          //         // if(this.plannerData[i].taskNo == item.preTaskId ){
          //         //   this.arrDate.forEach(itemm =>{
          //         //     if(itemm.id == item.id){
          //         //       this.nodey.push(itemm)
          //         //     }
          //         //   })
          //         // } 
          //         console.log('item',item)
          //       })
          //   }
          // }
          

          //同组任务
          

          this.getY(target)
          this.getYtwo(target)
          
          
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
          console.log('ceshi',this.ceshi)
          //第一种情况所点击的节点为第一个
          // if (this.arryList[0].id == target.id) {
          //   // 获取第一个节点距离第二个节点的距离
          //   distance = this.arryList[1].position().x - target.position().x
          // }
  
        })

        //鼠标抬起
        graph.on('node:mouseup', (e) => {
          // this.endy = []
          this.arrDate.forEach(item => {
            if (item.position().y == starty) {
              this.endy.push(item)
            }
          })
          console.log('点击之后的同轴',this.arryList)
          //后续节点不允许拖拽到前置节点(完成)
          for (let y = 1; y < this.ceshi.length; y++) {
            if (e.cell.id == this.ceshi[y].id) {
              if (this.ceshi[y].position().x < this.ceshi[0].position().x + this.ceshi[0].size().width) {
                this.ceshi[y].position(startx, starty)
              }
            }
          }
          //拖拽移动到周末节点延长
          this.lengthen(target,starth)
          //由假期移动缩小 每一个节点的默认高度就是55（完成）
          console.log('123444',arrx)
          //节点缩小
          // for(let i = 0; i < arrx.length; i++){
          //   for (let y = 0; y < this.datecoo.length; y++) {
          //     if(arrx[i].nodex == this.datecoo[y].seven){
          //       this.arrDate.forEach(item =>{
          //         if(arrx[i].nodeid == item.id){
          //           item.size(item.size().width - 30 , )
          //         }
          //       })
          //     }
          //   }
          // }
          
          for (let i = 0; i < this.datecoo.length; i++) {
            // if(startx == this.datecoo[i].seven){
            //   // if(target.position().x == this.datecoo[i].six){
            //   //   target.size(target.size().widt + 30 , 30)
            //   // }
            //   console.log('fang',startx)
            //   console.log('fang',target.position().x)
            //   console.log('pp',this.datecoo[i].seven)
            // }
            if (this.datecoo[i].seven == startx) {  //第一种情况
              target.size(target.size().width - 30, 30)
            }
            if (this.datecoo[i].six == startx) {
              target.size(target.size().width - 60, 30)
            }
            if (startx < this.datecoo[i].six && this.datecoo[i].seven < startx + startw ) {
              target.size(target.size().width - 60, 30)
            }
          }
          // //拖拽到占据周7后续节点移动的情况(完成)
          // console.log('target.position().x + target.size().width', target.position().x + target.size().width)
          // this.datecoo.forEach(item => {
          //   //如果移动后的x坐标等于某日期中的周7
          //   if (item.seven == target.position().x + target.size().width) {
          //     target.size(target.size().width + 30, starth)
          //   }
          //同组处理
          // this.ceshi.forEach((item,index) =>{
          //   console.log('王',item,index)
          // })
          for(let i = 0; i < this.ceshi.length; i ++){
            if(target.id == this.ceshi[i].id){
              this.xx = i
            }
          }
          for(let i = this.xx; i < this.ceshi.length - 1; i ++){
            console.log('xx',this.xx)
            if(this.ceshi.length != 1){
              // if(target.position().x + target.size().width > this.ceshi[i].position().x){
              //   this.ceshi[i].position(target.position().x + target.size().width,this.ceshi[i].position().y)
              // }
              if(this.ceshi[i].position().x + this.ceshi[i].size().width > this.ceshi[i + 1].position().x){
                this.ceshi[i + 1].position(this.ceshi[i].position().x + this.ceshi[i].size().width,this.ceshi[i + 1].position().y)
                this.lengthen(this.ceshi[i + 1],starth)
                // if(this.ceshi[i + 1].position)
              }
            }
          }
          //   //判断拖拽到占据周67后续节点移动的情况(完成)
          //   if (item.six < target.position().x + target.size().width && target.position().x + target.size().width <= item.seven) {
          //     target.size(target.size().width + 60, starth)
          //   }
          // })
          for(let i = 0; i < this.arrDate.length; i++){
              if(target.position().y == this.arrDate[i].position().y & this.arrDate[i].id != target.id){
                //第一种情况当前所选节点被另外一个节点覆盖
                if( target.position().x <= this.arrDate[i].position().x && target.position().x + target.size().width >= this.arrDate[i].position().x + this.arrDate[i].size().width){
                this.arrDate[i].position(target.position().x + target.size().width,target.position().y)
                // this.lengthen( this.arrDate[i],starth)
                this.lengthen(this.arrDate[i],starth)
                // console.log(this.arrDate[i])
                // if(target.size().width){

                // }
                if(target.size().width > startw){
                  this.arrDate[i].size(this.arrDate[i].size().width - 60,30)
                }
                }
                // if( target.position().x >= this.arrDate[i].position().x && target.position().x < this.arrDate[i].position().x + this.arrDate[i].size().width){
                // this.arrDate[i].position(target.position().x + target.size().width,target.position().y)
                // }
                // if( target.position().x )
              }
              // for(let y = 0; y < this.arrDate.length; y++){
              //   if(this.arrDate[i].position().y == this.arrDate[y].position().y){
              //     if( this.arrDate[i].position().x + this.arrDate[i].size().width <= this.arrDate[y].position().x + this.arrDate[y].size().width && this.arrDate[i].position().x + this.arrDate[i].size().width > this.arrDate[y].position().x){
              //     //   this.arrDate[y].position(this.arrDate[i].position().x + this.arrDate[i].size().width,this.arrDate[i].position().y)
              //     console.log('222')
              //     }
              //     console.log('11111')
              //   }
              // }
              
          }
          // this.
            // console.log(item)
            // for(let i = 0; i < this.arrDate.length; i++){
            //   if(item.position().x <= this.arrDate[i].position().x){
            //     console.log(item)
            //   }
            // }
            // console.log(target)
            // this.arrDate.forEach(itemm =>{
   
            //     // if(item.position().x + item.size().width <= itemm.position().x + itemm.size().width & item.position().x + item.size().width > itemm.position().x){
            //     //   console.log(itemm)
            //     // }
            //     if(item.position().x <=  itemm.position().x + itemm.size().width && itemm.position().x + itemm.size().width  <= item.position().x + item.size().width ){
            //       console.log('21')
            //     }
            //     // if()
            //     // console.log(item.position().x + item.size().width)
            //     // console.log(item.position().x + item.size().width <= itemm.position().x + itemm.size().width & item.position().x + item.size().width > itemm.position().x)
            //     // if(item.position().x  && itemm.position().y == 30){
            //     //   console.log(itemm.position())
            //     // }
              
            // })
          // })
                    //   // if(i + 1 != this.arryList.length){
          //     //第一种情况i节点被当前节点完全覆盖
          //     // if(this.arryList[i].id == target.id){
          //       if( this.arryList[i].position().x >= target.position().x && this.arryList[i].position().x + this.arryList[i].size().width < target.position().x + target.size().width){ 
          //         this.arryList[i].position(target.position().x + target.size().width,this.arryList[i].position().y)
          //       }
          //       //第二种情况i节点把当前节点完全覆盖
          //       if( this.arryList[i].position().x <= target.position().x && this.arryList[i].position().x + this.arryList[i].size().width >= target.position().x + target.size().width){ 
          //         this.arryList[i].position(target.position().x + target.size().width,this.arryList[i].position().y)
          //       }
          //     // }


          //**********************************************
          // this.arryList.forEach(item =>{
          //   for(let i = 1; i < this.arryList.length; i++){
          //     if(item.id != this.arryList[i].id){
          //       if(item.position(). x + item.size().width <= this.arryList[i].position().x + this.arryList[i].size().width && item.position(). x + item.size().width > this.arryList[i].position().x){
          //       // console.log('11',item.position(). x + item.size().width)
          //       // console.log('11',this.arryList[i].position().x)
          //       // cosole.log('xx')
          //       item.position(this.arryList[i].position.x + this.arryList[i].size().width,this.arryList[i].position().y)
          //       }
          //     }
              
          //   }
            
          // })
          //********************************************* */
        //   console.log('708', target.size()) //获取所选节点大小
        //   //前置节点和后续节点重合以及在后续节点之后
        //   if (this.arryList[0].id == target.id) {
        //     console.log('982', this.arryList)
        //     console.log('1077', target.position().x + target.size().width )
        //     for (let i = 1; i < this.arryList.length; i++) {
        //       console.log('this.arryList[i]',this.arryList[i].position().x)
        //       console.log('this.arryList[i]',target.position().x + target.size().width )
        //       if (this.arryList[i].position().x <= target.position().x + target.size().width ) {
        //         console.log('nnmmllxxss')
                
        //         // if (i == 1) {
        //           // let xx = this.arryList[i].size().width 
        //           console.log('前1', this.arryList[i].position())
        //           if(i == 1 ){
  
                  
        //           this.arryList[i].position(target.position().x + target.size().width , target.position().y)
        //           }
                  
        //           console.log('前2', this.arryList[i].position())
        //           for(let x = 0; x <= this.datecoo.length - 2; x ++){
        //             if(this.datecoo[x].seven + 30 <= this.arryList[i].position().x && this.arryList[i].position().x + this.arryList[i].size().width <= this.datecoo[x + 1].six){
        //               this.arryList[i].size(60,starth)
        //               if(this.arryList[i].position().x + this.arryList[i].size().width > this.arryList[i + 1].position().x){
        //                 this.arryList[i + 1].position(this.arryList[i].position().x + this.arryList[i].size().width,target.position().y)
        //               }
        //             }
        //             // else{
        //             //   this.arryList[i].size(this.arryList[i].size().width + 60, starth)
        //             // }
        //             if( this.datecoo[x].six < this.arryList[i].position().x + this.arryList[i].size().width  && this.arryList[i].position().x + this.arryList[i].size().width  <= this.datecoo[x].seven + 30){
        //               this.arryList[i].size(this.arryList[i].size().width + 60, starth)
        //               if(this.arryList[i].position().x + this.arryList[i].size().width > this.arryList[i + 1].position().x){
        //                 this.arryList[i + 1].position(this.arryList[i].position().x + this.arryList[i].size().width,target.position().y)
        //               }
        //             }
        //           // }
        //         }
        //       }
        //     }
        //   }
        //   else{
        //     // for(let i = 1; i < this.arryList.length -2 )
        //     // console.log('arry',this.arryList)
        //     for(let i = 2; i< this.arryList.length ; i ++){
        //       if(this.arryList[i-1].position().x + this.arryList[i-1].size().width + 2 > this.arryList[i].position().x){
        //         this.arryList[i].position(this.arryList[i-1].position().x + this.arryList[i-1].size().width + 2,target.position().y)
        //       }
        //     }
        //   }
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
      abc(target) {
        // console.log('封装',target.position())
        return target.position()
      },
      lengthen(target,starth){
        this.datecoo.forEach(item => {
            //第一种情况末尾在6和7之间
            if(item.seven == target.position().x + target.size().width){
             return target.size(target.size().width + 60, starth)
            }
            //第二种情况尾部在星期7
            if(item.seven + 30 == target.position().x + target.size().width){
             return target.size(target.size().width + 30, starth)
            }
            //第三种情况头部在星期6
            if(item.six == target.position().x){
              return target.size(target.size().width + 60, starth)
            }
            //第四种情况头部在67之间
            if(target.position().x == item.seven){
              return target.size(target.size().width + 30, starth)
            }
            //第五种情况节点把周末覆盖了
            if(target.position().x < item.six && target.position().x + target.size().width > item.seven + 30){
              return target.size(target.size().width + 60, starth)
            }
            //第6种情况 节点在周7拖到周6
          })
      },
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
        console.log('this.datecoo', this.datecoo)
      },
      //向上
      getY(target){
        // let arrId = []
        // num1.taskNo == 后续任务的preTaskId
        //先判断该节点是否有前置任务
        //拿到节点id去后端数据中找到对应的，然后获取到该对应的taskNo 再去找有没有和taskNo相等的preTaskId，如果有就继续找有没有和该节点相等的preTaskId
        for(let i = 0; i < this.plannerData.length; i++ ){
          if(target.id == this.plannerData[i].id){
            this.ceshi.push(target)
            for(let y = 0; y < this.plannerData.length; y++ ){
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
  