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
        //   app_data:{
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
          height: 60,
          //第二种写法
          html() {
            const wrap = document.createElement('div')
            wrap.style.fontSize = '12px'
            wrap.style.width = '100%'
            wrap.style.height = '50%'
            wrap.style.display = 'flex'
            wrap.style.alignItems = 'center'
            wrap.style.justifyContent = 'center'
            wrap.style.textAlign = 'center'
            wrap.style.borderRadius = '1px'
            wrap.style.margin = '0 auto'
            wrap.innerHTML = `<div href="#" class="my-btn" data-title="${node.taskName}">${name}</div>`
            if (node.taskState == 3) {
              wrap.style.background = 'yellow'
              // wrap.style.border = '2px solid #ffa940'
  
            } else {
              wrap.style.background = '#f64040'
              // wrap.style.border = '2px solid #ffa940'
  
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
        // console.log('再之前',this.arryList)
        graph.on('node:mousedown', (e) => {  //鼠标按下
          // this.wrap.style.background = 'red'
          console.log('e', this.arrDate)
          console.log('e2', e)
          this.arryList = []
          this.nodey = []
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
          })
          console.log('this.arryList',this.arryList)
          

          //判断所点击节点是否是前置任务，将所有任务存入同一个数组
          for(let i = 0; i < this.plannerData.length; i++){
            if(this.plannerData[i].id == target.id && this.plannerData[i].preTaskId == 0){      
                this.nodey.push(target)
                this.plannerData.forEach(item =>{
                  if(this.plannerData[i].taskNo == item.preTaskId ){
                    this.arrDate.forEach(itemm =>{
                      if(itemm.id == item.id){
                        this.nodey.push(itemm)
                      }
                    })
                  } 
                })
            }
            if(this.plannerData[i].id == target.id && this.plannerData[i].preTaskId != 0){
              this.nodey.push(target)
              this.plannerData.forEach(item =>{
                  if(this.plannerData[i].taskNo == item.preTaskId ){
                    this.arrDate.forEach(itemm =>{
                      if(itemm.id == item.id){
                        this.nodey.push(itemm)
                      }
                    })
                  } 
                })
            }
          }
          
          console.log('nodey',this.nodey)
          //排序
          // for (var i = 0; i < this.arryList.length - 1; i++) {
          //   for (var j = 0; j < this.arryList.length - 1 - i; j++) {
          //     if (this.arryList[j].position().x > this.arryList[j + 1].position().x) {
          //       var temp = this.arryList[j];
          //       this.arryList[j] = this.arryList[j + 1];
          //       this.arryList[j + 1] = temp;
          //     }
          //   }
          // }
          //第一种情况所点击的节点为第一个
          // if (this.arryList[0].id == target.id) {
          //   // 获取第一个节点距离第二个节点的距离
          //   distance = this.arryList[1].position().x - target.position().x
          // }
  
        })
        graph.on('node:mouseup', (e) => {
        //   // let x = this.abc(target).x
        //   console.log('x',target.position())
        //   //后续节点拖拽到第一个节点之前强制返回最初的位置(完成)
          for (let y = 1; y < this.nodey.length; y++) {
            if (e.cell.id == this.nodey[y].id) {
              if (this.nodey[y].position().x < this.nodey[0].position().x + this.nodey[0].size().width) {
                this.nodey[y].position(startx, starty)
              }
            }
          }
          //由假期移动缩小 每一个节点的默认高度就是55（完成）
          for (let i = 0; i < this.datecoo.length; i++) {
            if (this.datecoo[i].seven == startx) {  //第一种情况
              target.size(target.size().width - 30, 60)
            }
            if (this.datecoo[i].six == startx) {
              target.size(target.size().width - 60, 60)
            }
            if (startx < this.datecoo[i].six && this.datecoo[i].seven < startx + startw ) {
              target.size(target.size().width - 60, 60)
            }
          }
  
          //拖拽到占据周7后续节点移动的情况
          // console.log('starty', target.position().x)
          this.datecoo.forEach(item => {
            //如果移动后的x坐标等于某日期中的周7
            if (item.seven == target.position().x) {
              target.size(target.size().width + 30, starth)
            }
            //判断拖拽到占据周67后续节点移动的情况
            if (item.six <= target.position().x + 30 && target.position().x + 30 <= item.seven) {
              target.size(target.size().width + 60, starth)
            }
            //只占用周天一天的情况
  
            // if(item.six <= target.position().x + 30 && target.position().x  <=item.seven){
            //   target.size(startw,55)
            // }
          })
          console.log('708', target.size()) //获取所选节点大小
          //前置节点和后续节点重合以及在后续节点之后
          if (this.arryList[0].id == target.id) {
            console.log('982', this.arryList)
            console.log('1077', target.position().x + target.size().width )
            for (let i = 1; i < this.arryList.length; i++) {
              console.log('this.arryList[i]',this.arryList[i].position().x)
              console.log('this.arryList[i]',target.position().x + target.size().width )
              if (this.arryList[i].position().x <= target.position().x + target.size().width ) {
                console.log('nnmmllxxss')
                
                // if (i == 1) {
                  // let xx = this.arryList[i].size().width 
                  console.log('前1', this.arryList[i].position())
                  if(i == 1 ){
  
                  
                  this.arryList[i].position(target.position().x + target.size().width , target.position().y)
                  }
                  
                  console.log('前2', this.arryList[i].position())
                  for(let x = 0; x <= this.datecoo.length - 2; x ++){
                    if(this.datecoo[x].seven + 30 <= this.arryList[i].position().x && this.arryList[i].position().x + this.arryList[i].size().width <= this.datecoo[x + 1].six){
                      this.arryList[i].size(60,starth)
                      if(this.arryList[i].position().x + this.arryList[i].size().width > this.arryList[i + 1].position().x){
                        this.arryList[i + 1].position(this.arryList[i].position().x + this.arryList[i].size().width,target.position().y)
                      }
                    }
                    // else{
                    //   this.arryList[i].size(this.arryList[i].size().width + 60, starth)
                    // }
                    if( this.datecoo[x].six < this.arryList[i].position().x + this.arryList[i].size().width  && this.arryList[i].position().x + this.arryList[i].size().width  <= this.datecoo[x].seven + 30){
                      this.arryList[i].size(this.arryList[i].size().width + 60, starth)
                      if(this.arryList[i].position().x + this.arryList[i].size().width > this.arryList[i + 1].position().x){
                        this.arryList[i + 1].position(this.arryList[i].position().x + this.arryList[i].size().width,target.position().y)
                      }
                    }
                  // }
                }
              }
            }
          }
          else{
            // for(let i = 1; i < this.arryList.length -2 )
            // console.log('arry',this.arryList)
            for(let i = 2; i< this.arryList.length ; i ++){
              if(this.arryList[i-1].position().x + this.arryList[i-1].size().width + 2 > this.arryList[i].position().x){
                this.arryList[i].position(this.arryList[i-1].position().x + this.arryList[i-1].size().width + 2,target.position().y)
              }
            }
          }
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
  