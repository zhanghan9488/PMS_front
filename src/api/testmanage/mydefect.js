import request from '@/router/axios'
/* 列表*/
export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/myDefect',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 处理*/
export const update = (row) => {
  return request({
    url: '/api/blade-projectDefect/projectDefect/dealDefect',
    method: 'post',
    data: row
  })
}
