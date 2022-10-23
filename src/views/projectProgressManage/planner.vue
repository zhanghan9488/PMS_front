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
          style="width:120px;text-align: center;margin-top: 5px;font-size: 14px; margin-left: -10px;color:chocolate">前 端
        </el-tag>
        <div style="display:flex;flex-direction:column; border-top: 1px solid red; margin-top: 5.7px;">
          <div v-for="index in prope" style="border-bottom:1px solid red;text-align:center;height: 29px;"> {{index}}</div>
        </div>
        <el-tag type="warning"
          style="width:120px;text-align: center;margin-top: 5px;font-size: 14px; margin-left: -10px;color:chocolate">后 端
        </el-tag>
        <div style="display:flex;flex-direction:column; border-top: 1px solid red; margin-top: 5.7px;">
          <div v-for="index in prope" style="border-bottom:1px solid red;text-align:center;height: 29px;"> {{index}}</div>
        </div>
  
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
  
  
  <!-- <template> -->
    <!-- <div> -->
      <!-- <el-aside width="100px" style="border-top:0.5px solid red">
          <div class="prope" v-for="(item) in prope">   
            {{item}}
          </div>
        </el-aside> -->
      <!-- <el-container> -->
  
  
        <!-- <el-main> -->
          <!-- <div> -->
  
  
            <!-- <span>111</span> -->
            <!-- <div style="display:flex;width:2000px">
            <div v-for="(item,index) in date.dateArr" style="width:212.8px; text-align: center;">
              {{item}}
            </div>
          </div> -->
            <!-- <div style="display:flex;">
            <div v-for="(item,index) in date.newArrN" style="width:30.4px; text-align: center;">
              {{item}}
            </div>
          </div> -->
            <!-- <div id="my_map"> -->
              <!-- <div class="ceshi" style="background-color:red">123</div> -->
            <!-- </div> -->
          <!-- </div> -->
        <!-- </el-main> -->
        <!-- <el-footer style="height:200px">Footer</el-footer> -->
      <!-- </el-container> -->
  
    <!-- </div> -->
  <!-- </template> -->
  
    
  <script>
  import "@antv/x6-vue-shape";
  import { Graph, Cell, Node, Color, Dom } from '@antv/x6';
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
        value1: '',
        //   app_data:{
        datecoo: [],
        date: [],
        arrY: [],
        dialogFormVisible: false,
        arryList: [],
        arrDate: [],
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
        prope: ['小红', '小青', '小白', '贝克汉姆', '莫德里奇', '小红', '小青', '小白'],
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
      this.date = this.getWeek('2022-08-15', '2022-10-07', 1)
      console.log('date', this.date)
      console.log('this', this)
      this.getRelation()
      // console.log('日期',this.getAll('2019-12-01', '2019-12-04'))
      this.getDate()
    },
    methods: {
  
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
          newArr.push(new Date(needJudgeDate).getDay())
          //  console.log(needJudgeDate,new Date(needJudgeDate).getDay(),newArr);
  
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
        return { newArrN, dateArr };
      },
  
      // getDateStr(startDate, endDate, dayLength) {
      //   var str = startDate;
      //   for (var i = 0; ; i++) {
      //     var getDate = this.getTargetDate(startDate, dayLength);
      //     startDate = getDate;
      //     if (getDate <= endDate) {
      //       str += ',' + getDate;
      //     } else {
      //       break;
      //     }
      //   }
      //   console.log(str);
      // },
      // getTargetDate(date, dayLength) {
      //   dayLength = dayLength + 1;
      //   var tempDate = new Date(date);
      //   tempDate.setDate(tempDate.getDate() + dayLength);
      //   var year = tempDate.getFullYear();
      //   var month = tempDate.getMonth() + 1 < 10 ? "0" + (tempDate.getMonth() + 1) : tempDate.getMonth() + 1;
      //   var day = tempDate.getDate() < 10 ? "0" + tempDate.getDate() : tempDate.getDate();
      //   return year + "-" + month + "-" + day;
      // },
      //模拟数据
      getRelation() {
        let data = {
          nodes: [
            {
              state: 1,
              id: '00001022',
              name: '公共服务',
              width: 395.2
            },
            {
              state: 1,
              id: "00002001",
              name: "服务后台",
              width: 152
            },
          ],
          lines: [
            {
              source: '00002001',
              target: '00001022',
              type: '接口关系',
              weight: 1
            },
            {
              source: '00001047',
              target: '00001022',
              type: '接口关系',
              weight: 1
            }
          ]
        }
        this.initmap(data)
      },
  
  
      initposition(sum) {
      },
      initmap(app_data) {
        // console.log('日期',this.getAll('2019-12-01', '2019-12-04'))
        console.log('nodes', app_data.nodes)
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
        this.arrDate = []
        this.arryList = []
        // this.addNode(graph, app_data.nodes[2], 0, 650, 300)
        for (let i = 0; i < app_data.nodes.length; i++) {
          // this.arrDate = []
          // console.log('111',app_data.nodes.length)
          // this.addNode(graph, app_data.nodes[i], 1, this.getposx(app_data.nodes.length - 1, i - 1), this.getposy(app_data.nodes.length - 1, i - 1)) //原版
          // this.addNode(graph, app_data.nodes[i], 1, this.getposx(app_data.nodes.length - 1, i - 1), this.getposy(1, 1)) //动态生成target
          // 
          this.arrDate.push(this.addNode(graph, app_data.nodes[i], 1, this.getposx(app_data.nodes.length - 1, i - 1), this.getposy(1, 1))) //存储所有的target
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
      getposx(sum, num) {
        const lines = parseInt(num / 1)
        return lines * 150 + 419     //正确坐标
      },
      //计算y坐标
      getposy(sum, num) {
        //console.log('sum:' + sum + ' num:' + num)
        const lines = parseInt(num / 2)
        const pos = num % 8
        //console.log('lines:' + lines + ' pos:' + pos)
        if (lines == parseInt(sum / 2)) {
          const allpos = sum % 8
          //console.log('allpos:' + allpos + ' return:' + (pos+1) * 720 / allpos)
          return (pos + 1) * 120 / (allpos + 1)
        } else {
          return (pos + 1) * 90
        }
      },
      //生成target
  
      addNode(graph, node, type, x, y) {
        // console.log('graph',graph)
        let a = 40
  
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
        let ab = 111
        const target = graph.addNode({
  
          shape: 'html',
          x: x,
          y: y,
          zIndex: 1,
          // label:node.name,
          width: 58,       //控制按钮的长宽
          height: 55,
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
            wrap.innerHTML = `<div href="#" class="my-btn" data-title="${ab}">${node.name}</div>`
            if (node.state == 1) {
              wrap.style.background = 'yellow'
              wrap.style.border = '2px solid #ffa940'
  
            } else {
              wrap.style.background = '#f64040'
              wrap.style.border = '2px solid #ffa940'
  
            }
            return wrap
          },
  
          // let ab = 11111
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
          // if (type == 1) {
          //   wrap.style.background = 'yellow'
          //   wrap.style.border = '2px solid #ffa940'
  
          // } else {
          //   wrap.style.background = '#f64040'
          //   wrap.style.border = '2px solid #ffa940'
  
          // }
          // wrap.innerHTML = `
          //     <a href="#" class="my-btn" data-title="${ab}">
          //       ${node.name}
          //     </a>`
          // return wrap
  
          // attrs: {
          //   body: {
          //     fill: '#2ECC71', // 背景颜色
          //     stroke: '#000',  // 边框颜色
          //   },
          // }
        })
        insertCss(`
          .my-btn{
            margin-left: 4px;
            position: relative;
          }
          .my-btn:hover::after{
          content: attr(data-title);
            display: inline-block;
          padding: 10px 14px;
          border: 1px solid #ddd;
          border-radius: 5px;
          color: #333;
          background-color: #EEE;
          position: fixed;   (如果位置不对用absolute)
          width: 250px;
          line-height:18px;
          white-space: pre-wrap;
  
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
  
        // this.arryList= []
        // console.log('按下之前',this.arryList)
        // graph.on('node:mousedown', (e) => {  
        //   // console.log('eeeeeee',e);                   //按下
        //   // target.position()
        //   // this.arryList = [] //收集同y坐标的节点      
        //   //获取所有的节点
        //   // console.log('position',this.alineaw().push(target.position()))
        //   // console.log('date', this.arrDate)
        //   // if(e.node.html.innerText == node.name){
        //   if (e.node.html.innerText == node.name) {
        //     console.log('this1',this.arryList)
        //     // console.log('>', target.position())
        //     // if(this.arrDate.length != 1){
        //       this.arrDate.forEach(item => {
        //       // console.log('item',item.position())
        //       if (target.position().y == item.position().y) {
        //         this.arryList.push(item)       //这事存
        //       }
        //       // console.log('item',item)  
        //     })
        //     // console.log('441',target.position())
        //     // this.arryList  节点按x坐标大小进行排序
        //     for (var i = 0; i < this.arryList.length - 1; i++) {
        //       for (var j = 0; j < this.arryList.length - 1 - i; j++) {
        //         if (this.arryList[j].position().x > this.arryList[j + 1].position().x) {
        //           var temp = this.arryList[j];
        //           this.arryList[j] = this.arryList[j + 1];
        //           this.arryList[j + 1] = temp;
        //         }
        //       }
        //     }
  
        //     if(this.search(this.arryList,target) == false){
        //       // console.log('1',target.position().x)
        //       // console.log('2',this.arryList)
        //       // console.log('1',this.arryList[1].position().x)
        //       if(this.arryList.length != 1){
        //         distance = this.arryList[1].position().x - target.position().x
        //       }
        //       // distance = this.arryList[1].position().x - target.position().x
        //     // }
        //     console.log('distance',distance)
        //     }
  
        //     //获取所点击节点在数组中的索引
        //     //1.获取同轴数组的最大索引
        //     //2.所点索引为0，则算出索引为1的距离
        //     //3.再转到鼠标松开事件，如果移动后的距离大于距离索引为1的距离，则索引为1的往后挪动索引0移动后的距离减去0到1之间的距离
        //     //4.如果索引1挪动的距离，大于和索引2之间的距离 则索引2移动索引1减去1和2之间的距离  依次类推
        //     //5.若索引不为0且不为最后一位，则不能超过前一个元素的x轴
        //     //6.
        //     // console.log(this.search(this.arryList,target))   
        //     // console.log('this.arryList',this.arryList)
        //     // for(let i = 0; i<this.arryList.length; i++){
        //     //     if(target.position().x < this.arryList[i].position().x){
  
        //     //     }
        //     // }
        //     // target.position().
        //     // debugger
        //     console.log('按下', this.arryList) 
        //     // console.log('按下', target.position()) 
        //     // let arr = []
        //     // console.log('target.position()',target.position())
        //     // console.log(' this.arrDate', this.arrDate)
        //     // this.arrDate.forEach(item =>{
        //     // console.log('item',item)
        //     // if(item.y == target.position().y){
        //     //   this.arrY.push(item)
        //     //   // this.arrY = []
        //     // }
        //     // })
        //     starty = target.position().y                //获取移动之前的y坐标
        //     startx = target.position().x                //移动之前的x坐标
        //     // console.log('target', target.position())
        //   }
        //   // console.log('我是arr', this.arrY)
        //   // this.arrDate.forEach(item =>{
        //   //   console.log('item',item)
        //   // })
  
  
        //   //   // console.log('eawdad',target.position())
        //   // }
        // })
        // console.log('抬起之前',this.arryList)
        // graph.on('node:mouseup', (e) => {         
        //                    //鼠标抬起
        //   // console.log('iiii',e);
        //   // if (e.node.html.innerText == node.name) {
        //   console.log('1111',target)
        //   console.log('按下',this.arryList)
        //   endy = target.position().y
        //   // }
        //   // if(this.arryList[0].id == target.id){
        //   //   console.log('你好')
        //   // }
        //   // endx = target.position().x
        //   //获取鼠标移动之后x坐标
        //   //获取移动之后的x坐标
        //   // thisalineaw
        //   // let stx = 400
        //   // let arr = []  //获取所有坐标
        //   // arr.push(target.position().push(e))
        //   // console.log('arr',this.alineaw().push(target.position()))
        //   //获取到所选节点
        //   // this.arryList = []
        //   // console.log('之前',this.arrDate)    
        //   // if (e.node.html.innerText == node.name) {
  
        //   //   // console.log(target)
        //   //   console.log(this.arryList)
        //   //   // if(this.arryList[0].id == target.id){
        //   //   //   console.log('抬起')  //看我演示
        //   //   // }
  
        //   //   // if(endx - startx > distance){
        //   //   //   console.log('成')
        //   //   }
        //     // if(this.search(this.arryList,target) == false  && this.arryList.length != 1){
        //     //   if(endx - startx > distance){
        //     //     console.log('?',this.arryList[1])
        //     //   }
        //     // }
  
  
  
  
        //     // if (target.html.innerText == '支撑服务') {
        //     //   if (target.position().x < 426) {
        //     //     target.position(424, starty)
        //     //   }
        //     // }
  
        //     // if(target.html.innerText == '服务后台'){
        //     //   if(target.position().x < 243.2){
        //     //     target.position(273, starty)
        //     //   }
        //     //   if(target.position().x > 486.4){
        //     //     this.arrDate[2].position(730,122)
        //     //   }
        //     // }
  
  
  
        //     // if(target.position().x < 395){
        //     //   target.position(424,starty)
        //     // }
        //     // target.position(100,100)
        //     // if(target.position())
        //     // console.log('ee',target.position())
        //     // if (e.x < 30.4 * 7 && 30.4 * 5 < e.x) {
        //     //   target.resize(29 * 3, 55)
        //     //   // 
        //     // } else {
        //     //   target.resize(29, 55)
        //     //   // target.position(startx,starty)
        //     // }
        //   // }
        //   // if()
        //   //         target.translate(30, 30, { 
        //   //   restrict: target.getParent().getBBox(), 
        //   // })
        //   // target.restrict(100,100,100,100) 
        //   // target.translate(30)  //一起移动
        //   // node.forEach(item =>{
        //   //   if(item.name == e.node.html.innerText){
        //   //     target.resize(800, 40)
        //   //   }
        //   // })
        //   // e.y = 334.4
        //   // console.log('node', node)
        //   // console.log('graph', graph)
        //   this.arryList = []
        // })
        //60.8 30.4x5+60.8    0-1185 
        // graph.on('node:mouseup', (e) => {   
        //   // e.node.html.offsetWidth = 200
        // // a =
        // // graph.getNodes().forEach((node) => {
        // //   node.prop("resizable", 200);
        // // });
        // // console.log('e',e.e.target)
        // // e.e.target.resize(800, 40)
        // // e.resize (800,400)
        // // target.resize(800, 40) //改变大小
        //   // a = 100
        //   // if(30.4 * 5 <e.x < 30.4*7){
        //   //   graph.getNodes()[0].store.data.size.width = 200
        //   // }
        // })
  
        // target.translate(0,0, {
        //   console.log
        // })
        // target.translate({
        //   restrict: {
        //     x:100,
        //     y:200,
        //     width:400,
        //     height:400,
        //   },
        // })
        // target.scale(2,1) //改变节点大小
  
        // const parent = graph.addNode({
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
        // })
  
        // this.graph.on('node:target', ()=>{console.log(1)})
        // parent.addChild(target)
        // this.map_data[node.id] = target
  
        //！！！！！！！！！！！！！！！！！！！！！！！！！！！！！！！！！！
        //控制删除 鼠标移入
        // graph.on('node:mouseenter', ({ node }) => {
        //   if (node === target) {
        //     node.addTools({
        //       name: 'button-remove',
        //       args: {
        //         x: 0,
        //         y: 0,
        //         offset: { x: 10, y: 10 },
        //       },
        //     })
        //   }
        // })
        // //控制删除 鼠标移出
        // graph.on('node:mouseleave', ({ node }) => {
        //   if (node === target) {
        //     node.removeTools()
        //   }
        // })
        // console.log('11')
  
        return target
        // this.alineaw(target)
  
      },
      //点击了
      addddd(graph) {
  
        this.arryList = []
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
          // console.log('e', target)
          this.arryList = []
          //遍历所有节点获取所点击的那个
          this.arrDate.forEach(item => {
            if (item.id == e.cell.id) {
              target = item
              startw = target.size().width  //获取点击之前的宽度
              starth = target.size().height //获取点击之前的高度
              // console.log('target111111111111',target) 
            }
            // console.log('再之前',this.arryList)
          })
          starty = target.position().y
          startx = target.position().x
          console.log('starty', starty)
          //获取所点击节点同轴的所有
          this.arrDate.forEach(item => {
            if (item.position().y == starty) {
              this.arryList.push(item)
            }
  
          })
          console.log('之后', this.arryList)
          //排序
          for (var i = 0; i < this.arryList.length - 1; i++) {
            for (var j = 0; j < this.arryList.length - 1 - i; j++) {
              if (this.arryList[j].position().x > this.arryList[j + 1].position().x) {
                var temp = this.arryList[j];
                this.arryList[j] = this.arryList[j + 1];
                this.arryList[j + 1] = temp;
              }
            }
          }
          //第一种情况所点击的节点为第一个
          if (this.arryList[0].id == target.id) {
            // 获取第一个节点距离第二个节点的距离
            distance = this.arryList[1].position().x - target.position().x
            // console.log('di',distance)
          }
  
        })
        // graph.on('node:click',(e)=>{
        //   e.cell.attrs.body.stroke = '#00FFFF'
        //   console.log('双击',e)
        // })
  
        graph.on('node:mouseup', (e) => {
          // let x = this.abc(target).x
          console.log('x',target.position())
          //后续节点拖拽到第一个节点之前强制返回最初的位置(完成)
          for (let y = 1; y < this.arryList.length; y++) {
            if (e.cell.id == this.arryList[y].id) {
              if (this.arryList[y].position().x < this.arryList[0].position().x + this.arryList[0].size().width) {
                this.arryList[y].position(startx, starty)
              }
            }
          }
          //由假期移动缩小 每一个节点的默认高度就是55（完成）
          for (let i = 0; i < this.datecoo.length; i++) {
            if (this.datecoo[i].seven == startx) {  //第一种情况
              target.size(target.size().width - 30, 55)
            }
            if (this.datecoo[i].six == startx) {
              target.size(target.size().width - 60, 55)
            }
            if (startx < this.datecoo[i].six && this.datecoo[i].seven < startx + startw + 2) {
              target.size(target.size().width - 60, 55)
            }
          }
  
          //拖拽到占据周7后续节点移动的情况
          // console.log('starty', target.position().x)
          this.datecoo.forEach(item => {
            //如果移动后的x坐标等于某日期中的周7
            if (item.seven == target.position().x) {
              target.size(target.size().width + 30, starth)
              // for (let i = 0; i < this.arryList.length - 1; i++) {
              //   if (this.arryList[i].id == target.id) {
              //     if (this.arryList[i].position().x + this.arryList[i].size().width + 2 > this.arryList[i + 1].position().x) {
              //       this.arryList[i + 1].position(this.arryList[i + 1].position().x + (target.position().x + target.size().width + 2 - this.arryList[i + 1].position().x), starty)
              //     }
              //   }
              // }
              // if (this.arryList[0].id == target.id) {
              //   //前置节点拖拽到周7后续节点移动的情况
              //   if (target.position().x + target.size().width + 2 > this.arryList[1].position().x) {
              //     // console.log('就很哇塞',starty)
              //     // console.log('就很哇塞',this.arryList[0].position)
              //     //判断是否是同轴
              //     if(starty == this.arryList[0].position().y){
              //     this.arryList[1].position(this.arryList[1].position().x + (target.position().x + target.size().width + 2 - this.arryList[1].position().x), starty)
              //     }
              //   }
              // }
            }
            //判断拖拽到占据周67后续节点移动的情况
            if (item.six <= target.position().x + 30 && target.position().x + 30 <= item.seven) {
              target.size(target.size().width + 60, starth)
              // for (let i = 0; i < this.arryList.length - 1; i++) {
              //   if (this.arryList[i].id == target.id) {
              //     if (this.arryList[i].position().x + this.arryList[i].size().width + 2 > this.arryList[i + 1].position().x) {
              //       this.arryList[i + 1].position(this.arryList[i + 1].position().x + (target.position().x + target.size().width + 2 - this.arryList[i + 1].position().x), starty)
              //     }
              //   }
              // }
              // if (this.arryList[0].id == target.id) {
              //   if (target.position().x + target.size().width + 2 > this.arryList[1].position().x) {
              //     // console.log('就很哇塞')
              //     //判断是否同轴
              //     if(starty == this.arryList[0].position().y){
              //     this.arryList[1].position(this.arryList[1].position().x + (target.position().x + target.size().width + 2 - this.arryList[1].position().x), starty)
              //     }
              //   }
              // }
            }
            //只占用周天一天的情况
  
            // if(item.six <= target.position().x + 30 && target.position().x  <=item.seven){
            //   target.size(startw,55)
            // }
          })
  
          //先拿到按下时候的位置
          //可以用位置加上长度就是头和尾部的坐标  2是头部坐标介于67之间 3是穿过67 尾部介于67之间不存在，默认延长到7以外
          //如果是头部介于67之间则，头部和其中一个周7的坐标相等
          //如果是穿过67则头部小于6且尾部大于7
          //target.resize(800, 40) 改变字体大小
          //获取所点节点长度 不含边框 不够精确
          console.log('708', target.size()) //获取所选节点大小
          //前置节点和后续节点重合以及在后续节点之后
          if (this.arryList[0].id == target.id) {
            console.log('982', this.arryList)
            console.log('1077', target.position().x + target.size().width + 2)
            for (let i = 1; i < this.arryList.length; i++) {
              console.log('this.arryList[i]',this.arryList[i].position().x)
              console.log('this.arryList[i]',target.position().x + target.size().width + 2)
              if (this.arryList[i].position().x <= target.position().x + target.size().width + 2) {
                console.log('nnmmllxxss')
                
                // if (i == 1) {
                  // let xx = this.arryList[i].size().width 
                  console.log('前1', this.arryList[i].position())
                  if(i == 1 ){
  
                  
                  this.arryList[i].position(target.position().x + target.size().width + 2, target.position().y)
                  }
                  
                  console.log('前2', this.arryList[i].position())
                  //判断后续节点所在的日期是否包含节假日 不可能存在后续任务单独处在周日的情况
                  // this.datecoo.forEach(item => {
                  //   if (item.six <= this.arryList[i].position().x + 30 && this.arryList[i].position().x + 30 <= item.seven && this.arryList[i].position().x != item.six){
                  //     this.arryList[i].size(this.arryList[i].size().width + 60, starth)
                  //     // this.arryList[i].size(10, starth)
                  //     console.log('后w')
                  //   }
                  //   else{
                  //     // this.arryList[i].size(60,starth)
                  //   }
                  //   // if(item.six == )
                  // //   if (item.seven == this.arryList[i].position().x) {
                  // //     target.size(target.size().width + 30, starth)
                  // //   }
                  // })
                  // console.log('1',this.datecoo[6])
  
                  //这里的判断有问题
                  for(let x = 0; x <= this.datecoo.length - 2; x ++){
                    if(this.datecoo[x].seven + 30 <= this.arryList[i].position().x && this.arryList[i].position().x + this.arryList[i].size().width <= this.datecoo[x + 1].six){
                      this.arryList[i].size(60,starth)
                      if(this.arryList[i].position().x + this.arryList[i].size().width > this.arryList[i + 1].position().x){
                        this.arryList[i + 1].position(this.arryList[i].position().x + this.arryList[i].size().width,target.position().y)
                      }
                      // console.log('this.datecoo[x].six1',this.arryList[i].position().x + this.arryList[i].size().width)
                      // console.log('this.datecoo[x].six2',this.arryList[i].position().x + this.arryList[i].size().width <= this.datecoo[x + 1].six)
                      // console.log('this.datecoo[x].six3',this.datecoo[x + 1].six + 30)
                    }
                    // else{
                    //   this.arryList[i].size(this.arryList[i].size().width + 60, starth)
                    // }
                    if( this.datecoo[x].six < this.arryList[i].position().x + this.arryList[i].size().width  && this.arryList[i].position().x + this.arryList[i].size().width  <= this.datecoo[x].seven + 30){
                      // console.log('mm',this.arryList[i].position().x + this.arryList[i].size().width)
                      // console.log('this.datecoo[x].six',this.datecoo[x].six)
                      // console.log('this.datecoo[x].seven',this.datecoo[x].seven + 30)
                      this.arryList[i].size(this.arryList[i].size().width + 60, starth)
                      if(this.arryList[i].position().x + this.arryList[i].size().width > this.arryList[i + 1].position().x){
                        this.arryList[i + 1].position(this.arryList[i].position().x + this.arryList[i].size().width,target.position().y)
                      }
                    }
                  // }
                }
                // else {
                //   if(this.arryList[i - 1].position().x + this.arryList[i - 1].size().width + 2 > this.arryList[i].position().x){
                //     console.log('else',this.arryList[i - 1].position().x + this.arryList[i - 1].size().width + 2)
                //     this.arryList[i].position(this.arryList[i - 1].position().x + this.arryList[i - 1].size().width + 2, target.position().y)
                //   }
                //   // this.datecoo.forEach(item => {         
                //   // //   //判断拖拽到占据周67后续节点移动的情况
                //   //   if (item.six <= this.arryList[i].position().x + 30 && this.arryList[i].position().x + 30 <= item.seven) {
                //   //     console.log('好害怕啊')
                //   //     this.arryList[i].size(this.arryList[i].size().width + 60, starth)
                //   //   }
                //   // })
                //   // console.log('111asxa')
                // }
              }
            }
            // if (target.position().x - startx > distance) {
            //   console.log('this.arryList[1].position(1)', this.arryList[1].position())
            //   let s = this.arryList[1].position().x
            //   let n = target.position().x - startx - distance + 60
            //   // console.log('708', this.arryList[1].position())
            //   this.arryList[1].position(s + n, starty)
            //   console.log('this.arryList[1].position()', this.arryList[1].position())
            //   //   this.datecoo.forEach(item => {
            //   // //判断拖拽到占据周7后续节点移动的情况
            //   // if (item.seven == target.position().x) {
            //   //   target.size(target.size().width + 30, starth)
            //   //   if(this.arryList[0].id == target.id){
            //   //     if(target.position().x + target.size().width+2 > this.arryList[1].position().x){
            //   //       // console.log('就很哇塞')
            //   //       this.arryList[1].position(this.arryList[1].position().x + (target.position().x + target.size().width+2 - this.arryList[1].position().x ),starty)
            //   //     }
            //   //   }
            //   // }
            //   // //判断拖拽到占据周67后续节点移动的情况
            //   // if (item.six <= target.position().x + 30 && target.position().x + 30 <= item.seven) {
            //   //   target.size(target.size().width + 60, starth)
            //   //   if(this.arryList[0].id == target.id){
            //   //     if(target.position().x + target.size().width+2 > this.arryList[1].position().x){
            //   //       // console.log('就很哇塞')
            //   //       this.arryList[1].position(this.arryList[1].position().x + (target.position().x + target.size().width+2 - this.arryList[1].position().x ),starty)
            //   //     }
            //   //   }
            //   // }
            //   // //只占用周天一天的情况
  
            //   // // if(item.six <= target.position().x + 30 && target.position().x  <=item.seven){
            //   // //   target.size(startw,55)
            //   // // }
            //   //   })
            // }
            // for (let i = 2; i < this.arryList.length; i++) {
            //   this.arryList[i].position().x < target.position().x ? this.arryList[i].position(target.position().x + 60 * i, starty) : ''
            // }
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
          // //后续任务x`
          // for (let i = 1; i < this.arryList.length; i++) {
          //   if (this.arryList[i].id == target.id) {
          //     // console.log('1', this.arryList[i - 1].position().x)
          //     if (target.position().x <= this.arryList[i - 1].position().x + 60) {
          //       target.position(this.arryList[i - 1].position().x + 60, starty)
          //     }
          //   }
          // }
          // }
        })
        this.arryList = []
  
      },
      // alineaw() {
      // console.log('alineaw',target.position())
      // let arr = []
      // return arr
      // graph.on('node:mousedown',(e)=>{
      //   console.log('position',e)
      //   // if(e.node.html.innerText == node.name){
  
      //     // starty  = target.position().y
  
      //     // console.log('eawdad',target.position())
      //   // }
      // })
      // },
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
  
      // initX6() {
  
      //   this.graph = new Graph({
      //     container: document.getElementById("container"), //这是画布需要挂载得ID名字
      //     width: 1500,  //画布宽度
      //     height: 600, //画布高度
      //     grid: this.grid, //画布样式， 在modou层自己定义用this调用
      //     autoResize: true, //跟随窗口自动变化大小
      //     mousewheel: {
      //       enabled: true,
      //       zoomAtMousePosition: true,
      //       modifiers: 'ctrl',
      //       minScale: 0.5,
      //       maxScale: 3,
      //     },
      //     connecting: {
      //       router: {
      //         name: 'manhattan',
      //         args: {
      //           padding: 1,
      //         },
      //       },
      //       connector: {
      //         name: 'rounded',
      //         args: {
      //           radius: 8,
      //         },
      //       },
      //       anchor: 'center',
      //       connectionPoint: 'anchor',
      //       allowBlank: false,
      //       snap: {
      //         radius: 20,
      //       },
      //       createEdge() {
      //         return new Shape.Edge({
      //           attrs: {
      //             line: {
      //               stroke: '#A2B1C3',
      //               strokeWidth: 2,
      //               targetMarker: {
      //                 name: 'block',
      //                 width: 12,
      //                 height: 8,
      //               },
      //             },
      //           },
      //           zIndex: 0,
      //         })
      //       },
      //       validateConnection({ targetMagnet }) {
      //         return !!targetMagnet
      //       },
      //     },
      //     highlighting: {
      //       magnetAdsorbed: {
      //         name: 'stroke',
      //         args: {
      //           attrs: {
      //             fill: '#5F95FF',
      //             stroke: '#5F95FF',
      //           },
      //         },
      //       },
      //     },
      //     resizing: true,
      //     rotating: true,
      //     selecting: {
      //       enabled: true,
      //       rubberband: true,
      //       showNodeSelectionBox: true,
      //     },
      //     snapline: true,
      //     keyboard: true,
      //     clipboard: true,
      //   })
      //   // this.garph.on('node:click',()=>{
      //   //    console.log('111')     //这是点击节点事件
      //   // })
      //   console.log('this', this)
      //   this.graph.addNode({
      //     x: 40,
      //     y: 40,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //   })
      //   this.graph.addNode({
      //     x: 200,
      //     y: 40,
      //     width: 120,
      //     height: 40,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         fill: '#efdbff',
      //         stroke: '#9254de',
      //       },
      //     },
      //   })
      //   this.graph.addNode({
      //     x: 360,
      //     y: 40,
      //     width: 120,
      //     height: 40,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#237804',
      //         fill: '#73d13d',
      //         rx: 10,
      //         ry: 10,
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 520,
      //     y: 40,
      //     width: 60,
      //     height: 30.4,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#ffa940',
      //         fill: '#ffd591',
      //         rx: 10,
      //         ry: 10,
      //       },
      //     },
      //   })
  
      //   // row 2
      //   // -----
  
      //   this.graph.addNode({
      //     x: 40,
      //     y: 140,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       label: {
      //         refX: 8,
      //         refY: 8,
      //         textAnchor: 'start',
      //         textVerticalAnchor: 'top',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 200,
      //     y: 140,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         fill: '#efdbff',
      //         stroke: '#9254de',
      //       },
      //       label: {
      //         refX: 8,
      //         refY: 0.5,
      //         textAnchor: 'start',
      //         textVerticalAnchor: 'middle',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 360,
      //     y: 140,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#237804',
      //         fill: '#73d13d',
      //         rx: 10,
      //         ry: 10,
      //       },
      //       label: {
      //         refX: 8,
      //         refY: '100%',
      //         refY2: -8,
      //         textAnchor: 'start',
      //         textVerticalAnchor: 'bottom',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 520,
      //     y: 140,
      //     width: 60,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#ffa940',
      //         fill: '#ffd591',
      //         rx: 10,
      //         ry: 10,
      //       },
      //       label: {
      //         refX: 0.5,
      //         refY: -4,
      //         textAnchor: 'middle',
      //         textVerticalAnchor: 'bottom',
      //       },
      //     },
      //   })
  
      //   // row 3
      //   // -----
  
      //   this.graph.addNode({
      //     x: 40,
      //     y: 240,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       label: {
      //         refX: 0.5,
      //         refY: 8,
      //         textAnchor: 'middle',
      //         textVerticalAnchor: 'top',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 200,
      //     y: 240,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         fill: '#efdbff',
      //         stroke: '#9254de',
      //       },
      //       label: {
      //         refX: 0.5,
      //         refY: 0.5,
      //         textAnchor: 'middle',
      //         textVerticalAnchor: 'middle',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 360,
      //     y: 240,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#237804',
      //         fill: '#73d13d',
      //         rx: 10,
      //         ry: 10,
      //       },
      //       label: {
      //         refX: 0.5,
      //         refY: '100%',
      //         refY2: -8,
      //         textAnchor: 'middle',
      //         textVerticalAnchor: 'bottom',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 520,
      //     y: 240,
      //     width: 60,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#ffa940',
      //         fill: '#ffd591',
      //         rx: 10,
      //         ry: 10,
      //       },
      //       label: {
      //         refX: '100%',
      //         refX2: 4,
      //         refY: 0.5,
      //         textAnchor: 'start',
      //         textVerticalAnchor: 'middle',
      //       },
      //     },
      //   })
  
      //   // row 4
      //   // -----
  
      //   this.graph.addNode({
      //     x: 40,
      //     y: 340,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       label: {
      //         refX: '100%',
      //         refX2: -8,
      //         refY: 8,
      //         textAnchor: 'end',
      //         textVerticalAnchor: 'top',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 200,
      //     y: 340,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         fill: '#efdbff',
      //         stroke: '#9254de',
      //       },
      //       label: {
      //         refX: '100%',
      //         refX2: -8,
      //         refY: 0.5,
      //         textAnchor: 'end',
      //         textVerticalAnchor: 'middle',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 360,
      //     y: 340,
      //     width: 120,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#237804',
      //         fill: '#73d13d',
      //         rx: 10,
      //         ry: 10,
      //       },
      //       label: {
      //         refX: '100%',
      //         refX2: -8,
      //         refY: '100%',
      //         refY2: -8,
      //         textAnchor: 'end',
      //         textVerticalAnchor: 'bottom',
      //       },
      //     },
      //   })
  
      //   this.graph.addNode({
      //     x: 520,
      //     y: 340,
      //     width: 60,
      //     height: 60,
      //     label: 'rect',
      //     attrs: {
      //       body: {
      //         stroke: '#ffa940',
      //         fill: '#ffd591',
      //         rx: 10,
      //         ry: 10,
      //       },
      //       label: {
      //         refX: 0.5,
      //         refY: '100%',
      //         refY2: 4,
      //         textAnchor: 'middle',
      //         textVerticalAnchor: 'top',
      //       },
      //     },
      //   })
      // },
      // getRelation(appid,level) {
      //   getappRelation({'app_id': appid,'level':level}).then(response => {
      //     //console.log(response.data)
      //     this.initmap(response.data)		  
      //   })      
      // },
  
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
  