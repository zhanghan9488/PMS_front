import request from '@/router/axios'

/* 列表*/
export const getList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/allUserTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 任务详情查看*/
export const getProjectDetail = (id) => {
  return request({
    url: '/api/projectTask/projectTask/queryTask',
    method: 'get',
    params: {
      id
    }
  })
}




