import request from '@/router/axios'

/* 我的任务--树形列表*/
export const getTreeList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/getTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
