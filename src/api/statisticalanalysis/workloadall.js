import request from '@/router/axios'

/* 全员--列表*/
export const getWorkLoadList = (current, size, params) => {
  return request({
    url: '/api/blade-taskWorkload/taskWorkload/queryUserWorkloadAllMan',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 全员--导出*/
export const getWorkLoadExport = (params) => {
  return request({
    url: '/api/blade-taskWorkload/taskWorkload/exportUserWorkloadAllMan',
    method: 'get',
    params: {
      ...params
    }
  })
}
