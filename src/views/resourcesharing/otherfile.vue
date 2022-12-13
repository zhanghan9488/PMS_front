<template>
  <basic-container>
    <avue-crud
      ref="crud"
      v-model="form"
      :option="option"
      :data="data"
      :table-loading="loading"
      :page.sync="page"
      :search.sync="query"
      :cell-style="cellStyle"
      @cell-click="cellClick"
      @search-change="searchChange"
      @search-reset="searchReset"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot-scope="{row}" slot="menu">
        <el-button type="text" size="mini" icon="el-icon-download" @click="rowDownLoad(row)">下载</el-button>
      </template>
    </avue-crud>

    <!--在线播放-->
    <el-dialog
      v-dialogDrag
      :visible.sync="showVideo"
      append-to-body
      :fullscree="true"
      @opened="openDialog"
      @close="closeDialog"
    >
      <div style="height: 500px">
        <show-video ref="video" :src="videoSrc"/>
      </div>
    </el-dialog>

  </basic-container>
</template>

<script>
  import { getOtherFileList } from "../../api/resourcesharing/resourcefile"
  import { downloadFileBase64 } from "../../util/util"
  import ShowVideo from "../../components/showvideo";

  export default {
    name: "OtherFile",
    components: {ShowVideo},
    data() {
      return {
        msg: '其他资料',
        loading: false,
        page: {
          pageSize: 10,
          currentPage: 1
        },
        query: {

        },
        form: {},
        data: [],
        option: {
          height: 'calc(65vh - 20px)',
          tip: false,
          border: true,
          index: true,
          indexLabel: '序号',
          indexWidth: '80',
          defaultExpandAll: true,
          searchBtnText: '查询',
          searchBtnIcon: 'el-icon-search',
          emptyBtnText: '重置',
          emptyBtnIcon: 'el-icon-refresh-left',
          searchSize: 'mini',
          searchShow: true,
          searchMenuSpan: 4,
          addBtn: false,
          editBtn: false,
          delBtn: false,
          menu: true,
          menuWidth: 120,
          column: [
            {
              label: '资料名称',
              prop: 'fileName',
              overHidden: true,
              minWidth: 120,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入资料名称'
            },
            {
              label: '资料类型',
              prop: 'fileType',
              type: 'select',
              dicUrl: '/api/blade-system/dict/dictionary?code=other_file_type',
              props: {
                label: 'dictValue',
                value: 'dictKey'
              },
              dataType: 'number',
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请选择资料类型'
            },
            {
              label: '附件信息',
              prop: 'originalFileName',
              overHidden: true,
              minWidth: 400,
            },
            {
              label: '上传时间',
              prop: 'createTime',
              type: 'date',
              format: 'yyyy-MM-dd',
              valueFormat: 'yyyy-MM-dd HH:mm:ss',
              minWidth: 100,
            },
            {
              label: '上传人',
              prop: 'createUserName',
              minWidth: 100,
              search: true,
              searchSpan: 5,
              searchLabel: '',
              searchLabelWidth: 1,
              searchPlaceholder: '请输入上传人'
            },
          ]

        },
        showVideo: false,
        videoSrc: '',
      }
    },
    methods: {
      searchReset() {
        this.query = {}
        this.onLoad(this.page)
      },
      searchChange(params, done) {
        this.query = params
        this.page.currentPage = 1
        this.onLoad(this.page, params)
        done()
      },
      currentChange(currentPage) {
        this.page.currentPage = currentPage
      },
      sizeChange(pageSize) {
        this.page.pageSize = pageSize
      },
      refreshChange() {
        this.onLoad(this.page, this.query)
      },
      // 获取数据
      onLoad(page, params = {}) {
        this.loading = true
        getOtherFileList(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
          const data = res.data.data
          this.page.total = data.total
          this.data = data.records
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      },
      rowDownLoad(row) {
        downloadFileBase64(row.attachUrl, row.originalFileName)
      },
      // 行样式 备注
      cellStyle({ column, columnIndex }) {
        if (columnIndex === 3) {
          return {
            color: '#409EFF'
            // cursor: 'pointer'
          }
        }
      },
      // 任务查看
      cellClick(row, column) {
        if (column.property === 'originalFileName') {
          // 匹配 视频
          if(row.originalFileName.indexOf('mp4') !== -1) {
            this.showVideo = true
            this.videoSrc = row.attachUrl
          }
        }
      },
      openDialog() {
        this.$refs.video.onPlayerPlay()
      },
      closeDialog() {
        this.$refs.video.onPlayerPause()
        this.showVideo = false
      }
    }
  }
</script>

<style scoped>

</style>
