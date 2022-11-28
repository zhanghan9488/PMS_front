import request from '@/router/axios'
/* 列表*/
export const getList = (current, size, params) => {
  return request({
    url: '/api',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
