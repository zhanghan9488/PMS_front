import request from '@/router/axios'
/* 列表*/
export const getList = (current, size, params,scanTime,gitProjectName) => {
  return request({
    url: '/api/sonar/scanWholeRecord/page',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}

export const getDetail = (id) => {
    return request({
      url: '/api/sonar/scanWholeRecord/detailById',
      method: 'get',
      params: {
        id
      }
    })
  }
//统计表格
  export const getStatistics = (current,size,sonarScanId) => {
    return request({
      url: '/api/sonar/scanWholeRecord/personStatistics',
      method: 'get',
      params: {
        current,
        size,
        sonarScanId
      }
    })
  }

  export const getDetailsList = (current,size,sonarScanId) => {
    return request({
      url: '/api/sonar/scanDetailRecord/page',
      method: 'get',
      params: {
        current,
        size,
        sonarScanId
      }
    })
  }
